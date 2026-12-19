import {trackAcquisition} from '../utils/acquisitionAnalytics';
import {useEffect,useMemo,useState} from 'react';
import {Link,useLocation} from 'react-router-dom';
import {ArrowLeft,ArrowRight,ArrowUpRight,CalendarCheck,CalendarDays,Check,CheckCircle2,ChevronDown,Clock3,Globe2,Link2,LoaderCircle,RefreshCcw,ShieldCheck,Video} from 'lucide-react';
import './BookingCalendar.css';

type Slot={date:string;start:string;end:string;available:boolean;reserved?:boolean};
type Reply={configured:boolean;week:string;days:string[];slots:Slot[];timezone:string;duration:number;startHour:number;endHour:number;message?:string;error?:string};
type Status='loading'|'ready'|'pending'|'error';
const calendarZone='America/New_York';
// Public Cloudflare Worker endpoint; Google credentials are NEVER sent to the browser.
const bookingAPI='https://booking.propertydex.xyz';
// Production Worker currently allows the live domains, but not Netlify deploy-preview origins.
// Never bypass its CORS policy or use a fake availability grid during a preview.
const isDeployPreview=typeof window!=='undefined'&&/^deploy-preview-\d+--pietroforestieri\.netlify\.app$/.test(window.location.hostname);
const alternateBookingUrl='https://pietroforestieri.netlify.app/book';
const bookingContact='trigosatconsulting@gmail.com';
const zones=[{id:'America/New_York',label:'New York'},{id:'America/Los_Angeles',label:'Los Angeles'},{id:'Europe/London',label:'London'},{id:'Europe/Rome',label:'Rome'}];
const dayKey=(date:Date)=>{
 const pp=new Intl.DateTimeFormat('en-US',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:calendarZone}).formatToParts(date);
 const f=(name:string)=>pp.find(p=>p.type===name)?.value||'';
 return f('year')+'-'+f('month')+'-'+f('day');
};
const isoDate=(key:string)=>new Date(key+'T12:00:00Z');
const moveDays=(key:string,delta:number)=>{
 const date=isoDate(key);date.setUTCDate(date.getUTCDate()+delta);
 return date.toISOString().slice(0,10);
};
const monday=(key:string)=>{
 const day=isoDate(key),offset=(day.getUTCDay()+6)%7;
 return moveDays(key,-offset);
};
const initialWeek=()=>{const now=dayKey(new Date()),start=monday(now);return now>moveDays(start,4)?moveDays(start,7):start;};
const timeLabel=(iso:string,tz:string)=>new Intl.DateTimeFormat('en-US',{timeZone:tz,hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(iso));
const dateTitle=(day:string)=>new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',timeZone:'UTC'}).format(isoDate(day));
const weekday=(day:string)=>new Intl.DateTimeFormat('en-US',{weekday:'short',timeZone:'UTC'}).format(isoDate(day));
const readable=(iso:string,zone:string)=>new Intl.DateTimeFormat('en-US',{timeZone:zone,weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit',timeZoneName:'short'}).format(new Date(iso));
const zoneLabel=(tz:string)=>{
 const part=new Intl.DateTimeFormat('en-US',{timeZone:tz,timeZoneName:'shortOffset'}).formatToParts(new Date()).find(v=>v.type==='timeZoneName')?.value||'';
 return (zones.find(x=>x.id===tz)?.label||tz)+' ('+part+')';
};
const hourRows=(a:number,b:number)=>Array.from({length:Math.max(0,(b-a)*2)},(_,i)=>a*60+i*30);
const clock=(mins:number)=>String(Math.floor(mins/60)).padStart(2,'0')+':'+String(mins%60).padStart(2,'0');

export default function BookingCalendar(){
 const {search}=useLocation();
 const topic=new URLSearchParams(search).get('topic')||'';
 const contextualTopics:Record<string,string>={retail:'Retail daily operations and reporting',process:'Manual processes and repetitive work',projects:'Project and vendor coordination',digital:'Disconnected tools and workflow automation',office:'Office workflows and customer requests',automation:'AI and workflow automation'};
 const prefilledTopic=contextualTopics[topic]||'';
 const duration=30;
 const [zone,setZone]=useState<string>(calendarZone);
 const [week,setWeek]=useState(initialWeek);
 const [mobileDayIndex,setMobileDayIndex]=useState(0);
 const [data,setData]=useState<Reply|null>(null);
 const [status,setStatus]=useState<Status>('loading');
 const [selected,setSelected]=useState<Slot|null>(null);
 const [sending,setSending]=useState(false);
 const [feedback,setFeedback]=useState('');
 const [confirmed,setConfirmed]=useState<Slot|null>(null);
 const [confirmedMeet,setConfirmedMeet]=useState('');
 const [notificationsQueued,setNotificationsQueued]=useState(false);
 const [refresh,setRefresh]=useState(0);
 const dates=useMemo(()=>Array.from({length:5},(_,i)=>moveDays(week,i)),[week]);
 const today=dayKey(new Date());
 const mobileDay=dates[Math.min(mobileDayIndex,dates.length-1)];
 const mobileSlots=(data?.slots||[]).filter(slot=>slot.date===mobileDay);
 const mobileFree=mobileSlots.filter(slot=>slot.available).length;
 useEffect(()=>{
  if(isDeployPreview)return;
  const controller=new AbortController();
  setStatus('loading');setSelected(null);setFeedback('');setConfirmed(null);setConfirmedMeet('');setNotificationsQueued(false);
  fetch(bookingAPI+'/api/calendar/availability?week='+encodeURIComponent(week)+'&duration='+duration,{signal:controller.signal,cache:'no-store'})
   .then(async res=>{
    const json=await res.json() as Reply;
    if(!res.ok)throw Error(json.error||'Availability is temporarily unavailable.');
    setData(json);setStatus(json.configured?'ready':'pending');
   })
   .catch(err=>{if(!controller.signal.aborted){setData(null);setFeedback(err.message||'Cannot load the calendar.');setStatus('error');}});
  return()=>controller.abort();
 },[week,duration,refresh]);
 const cells=useMemo(()=>{
  const index=new Map<string,Slot>();
  for(const slot of data?.slots||[])index.set(slot.date+'|'+timeLabel(slot.start,calendarZone),slot);
  return index;
 },[data]);
 const rows=hourRows(data?.startHour||9,data?.endHour||17);
 const onConfirm=async(event:React.FormEvent<HTMLFormElement>)=>{
  event.preventDefault();
  if(!selected||sending)return;
  setSending(true);setFeedback('');
  const form=event.currentTarget;
  const values=new FormData(form);
  const body={name:String(values.get('name')||''),email:String(values.get('email')||''),company:String(values.get('company')||''),notes:String(values.get('notes')||''),website:String(values.get('website')||''),start:selected.start,end:selected.end,duration};
  try{
   const response=await fetch(bookingAPI+'/api/calendar/book',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
   const result=await response.json();
   if(!response.ok){
    setFeedback(result.error||'This time cannot be booked. Please choose another slot.');
    if(response.status===409){setSelected(null);setRefresh(v=>v+1);}
    return;
   }
   trackAcquisition('booking_confirmed',{section:'booking'});
   setConfirmed(selected);setConfirmedMeet(typeof result.meetUrl==='string'?result.meetUrl:'');
   setNotificationsQueued(result.notificationQueued===true);
   setSelected(null);form.reset();
   setFeedback(result.message||'Appointment saved to Google Calendar.');
   setRefreshAfterBooking(v=>v+1);
  }catch{setFeedback('Booking could not be confirmed. Please retry or use the contact form.');}
  finally{setSending(false);}
 };
 // Do not reset confirmation after the availability refresh.
 const [refreshAfterBooking,setRefreshAfterBooking]=useState(0);
 useEffect(()=>{
  if(isDeployPreview||!refreshAfterBooking)return;
  const controller=new AbortController();
  fetch(bookingAPI+'/api/calendar/availability?week='+encodeURIComponent(week)+'&duration='+duration,{signal:controller.signal,cache:'no-store'})
   .then(r=>r.ok?r.json():null).then(json=>{if(json?.configured)setData(json as Reply);}).catch(()=>{});
  return()=>controller.abort();
 },[refreshAfterBooking,week,duration]);
 useEffect(()=>{
  if(!selected||typeof window==='undefined'||window.innerWidth>660)return;
  const frame=window.requestAnimationFrame(()=>{
   document.getElementById('pfc-confirm-form')?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
  });
  return()=>window.cancelAnimationFrame(frame);
 },[selected]);
 const previousDisabled=week<=initialWeek();
 const nextDisabled=week>=monday(moveDays(today,45));
 if(isDeployPreview)return <section className="pfc-preview-link pfc-shell" aria-label="Preview booking access"><div><CalendarDays size={36}/><small>WEBSITE PREVIEW / LIVE BOOKING</small><h1>Book a free 30-minute consultation.</h1><p>To keep the production calendar secure, the preview does not make direct booking requests. Use the established live booking page to see genuine availability. No appointment is booked until you submit and receive confirmation.</p><a className="pfc-preview-book" href={alternateBookingUrl+(topic?'?topic='+encodeURIComponent(topic):'')} target="_blank" rel="noopener noreferrer">View live calendar <ArrowUpRight size={17}/></a><p className="pfc-preview-fallback">No suitable time? Email me your preferred day and time and we can see what works: <a href={'mailto:'+bookingContact+'?subject='+encodeURIComponent('Preferred consultation day and time')}>{bookingContact}</a>.</p></div></section>;
 return <div className="pfc-shell">
  <div className="pfc-topbar"><span className="pfc-booking-url"><Link2 size={14}/> PIETRO FORESTIERI / BOOK A CALL</span><span className="pfc-topbar-right"><ShieldCheck size={14}/> GOOGLE CALENDAR AVAILABILITY</span></div>
  <div className="pfc-layout">
   <aside className="pfc-info">
    <div className="pfc-identity"><img src="/project-media/trigosat-consulting.webp" alt="Official Trigosat Consulting logo" width={78} height={78}/><div><strong>Pietro Forestieri</strong><small>Project Management · AI · Real Estate</small><span><i/> Based in New York City</span></div></div>
    <div className="pfc-intro"><small>COMPLIMENTARY ONLINE CONSULTATION</small><h1>Your free consultation<span>.</span></h1><p>Tell me what you're building or where your business needs better systems. We'll explore practical next steps together — with no obligation.</p></div>
    <div className="pfc-config"><span className="pfc-duration-title">CALL DURATION</span><div className="pfc-duration-fixed"><Clock3 size={18}/> <strong>30 MINUTES</strong><span>COMPLIMENTARY</span></div></div>
    <div className="pfc-config"><label htmlFor="pfc-timezone">SHOW TIMES IN</label><div className="pfc-zone-select"><Globe2 size={18}/><select id="pfc-timezone" value={zone} onChange={e=>setZone(e.target.value)}>{zones.map(item=><option value={item.id} key={item.id}>{zoneLabel(item.id)}</option>)}</select><ChevronDown size={17}/></div></div>
    <div className="pfc-footnotes"><span><Video size={18}/> Video-call details provided after confirmation</span><span><Clock3 size={18}/> Online · No commitment</span><span><ShieldCheck size={18}/> Available 30-minute slots only</span></div>
    <Link className="pfc-contact-alt" to="/contact">Prefer to write a message? <ArrowRight size={16}/></Link>
   </aside>
   <section className="pfc-schedule" aria-label="Appointment availability">
    <header className="pfc-schedule-heading">
     <div><small>PRIVATE BOOKING / LIVE AVAILABILITY</small><h2><CalendarDays size={25}/> Choose a time</h2><p>Appointments display in <strong>{zoneLabel(zone)}</strong> when selected. The grid uses New York business time.</p></div>
     <div className="pfc-week-actions"><strong>{dateTitle(dates[0])} – {dateTitle(dates[4])}</strong><div><button type="button" onClick={()=>setWeek(initialWeek())}>Today</button><button type="button" disabled={previousDisabled} aria-label="Previous week" onClick={()=>setWeek(moveDays(week,-7))}><ArrowLeft size={17}/></button><button type="button" disabled={nextDisabled} aria-label="Next week" onClick={()=>setWeek(moveDays(week,7))}><ArrowRight size={17}/></button><button type="button" aria-label="Refresh availability" onClick={()=>setRefresh(v=>v+1)}><RefreshCcw size={16}/></button></div></div>
    </header>
    <div className="pfc-mobile-booking" aria-label="Mobile booking days and appointments">
      <div className="pfc-mobile-day-picker" role="group" aria-label="Choose a weekday">
       {dates.map((day,i)=><button key={day} type="button" className={mobileDayIndex===i?'is-active':''} aria-pressed={mobileDayIndex===i} onClick={()=>{setMobileDayIndex(i);setSelected(null);setFeedback('');}}>
        <span>{weekday(day)}</span><strong>{isoDate(day).getUTCDate()}</strong><small>{day<today?'PAST':day===today?'TODAY':''}</small>
       </button>)}
      </div>
      <div className="pfc-mobile-day-status"><div><CalendarDays size={16}/><strong>{weekday(mobileDay)}, {dateTitle(mobileDay)}</strong></div><span>{status==='loading'?'Checking availability':mobileFree+' OPEN SLOTS'}</span></div>
      <div className="pfc-mobile-slot-grid">
       {status==='ready'&&mobileSlots.length===0&&<div className="pfc-mobile-empty">No availability on this date. Choose another day above.</div>}
       {status==='ready'&&mobileSlots.map(slot=><button type="button" key={slot.start} disabled={!slot.available}
        className={'pfc-mobile-slot'+(slot.available?' is-free':' is-busy')+(selected?.start===slot.start?' is-selected':'')}
        onClick={()=>{trackAcquisition('booking_slot_selected',{section:'booking'});setSelected(slot);setConfirmed(null);setFeedback('');}}
        aria-label={(slot.available?'Select ':slot.reserved?'Reserved: ':'Busy: ')+readable(slot.start,zone)}
        aria-pressed={selected?.start===slot.start}>
        <Clock3 size={15}/><span>{timeLabel(slot.start,zone)}</span><small>{slot.available?'30 MIN':slot.reserved?'RESERVED':'BUSY'}</small>
       </button>)}
       {status==='loading'&&<p className="pfc-mobile-empty">Checking available appointments…</p>}
       {status==='pending'&&<p className="pfc-mobile-empty">Online booking is temporarily unavailable.</p>}
      </div>
      <p className="pfc-mobile-timezone">All times above follow your selected timezone: {zoneLabel(zone)}.</p>
    </div>
    <div className="pfc-grid-wrap"><div className="pfc-timetable">
     <div className="pfc-table-head"><div className="pfc-corner">NY TIME</div>{dates.map(day=><div className={'pfc-table-day'+(today===day?' is-today':'')} key={day}><span>{weekday(day)}</span><strong>{isoDate(day).getUTCDate()}</strong></div>)}</div>
     <div className="pfc-table-scroll"><div className="pfc-table-body">
      {rows.map(min=> <div key={min} className="pfc-time-row">
       <span className="pfc-time-axis">{min%60===0?clock(min):''}</span>
       {dates.map(day=>{
        const slot=cells.get(day+'|'+clock(min));
        const active=!!slot&&selected?.start===slot.start;
        const busy=slot&&!slot.available;
        const possible=slot?.available&&status==='ready';
        return <div className="pfc-slot-container" key={day+'-'+min}>
         <button type="button" disabled={!possible} title={possible?readable(slot.start,zone):busy?(slot.reserved?'Reserved working time':'Busy / unavailable'):'Not available'} aria-label={(possible?'Book ':'Unavailable: ')+day+' '+clock(min)} aria-pressed={active} onClick={()=>{if(slot){trackAcquisition('booking_slot_selected',{section:'booking'});setSelected(slot);setConfirmed(null);setFeedback('');}}} className={'pfc-time-slot'+(possible?' is-free':' is-unavailable')+(active?' is-selected':'')}>
          {status==='loading'?<span className="pfc-skeleton"/>:possible?<>{timeLabel(slot.start,zone)}</>:busy?<span className="pfc-busy">{slot.reserved?'Reserved':'Busy'}</span>:<span className="pfc-dash">—</span>}
         </button>
        </div>;
       })}
      </div>)}
     </div></div>
    </div></div>
    {status==='pending'&&<div className="pfc-system-note" role="status"><CalendarDays size={19}/><div><strong>Calendar is temporarily unavailable.</strong><p>Availability will appear here when the Google Calendar connection is configured in Cloudflare Workers. Please use the contact form if you cannot see available times.</p></div></div>}
    {status==='error'&&<div className="pfc-system-note is-error" role="alert"><div><strong>Calendar currently unavailable</strong><p>{feedback} <Link to="/contact">Send a message instead.</Link></p></div></div>}
    {status==='ready'&&!selected&&!confirmed&&<p className="pfc-calendar-hint"><CheckCircle2 size={16}/> Only available slots are selectable. Select a time to continue.</p>}
    {selected&&<div className="pfc-confirm-card" id="pfc-confirm-form"><div className="pfc-confirm-head"><div><small>STEP 02 / YOUR DETAILS</small><strong>{readable(selected.start,zone)} · {duration} min</strong></div><button onClick={()=>setSelected(null)} type="button" aria-label="Cancel selected time">Change time</button></div>
      <form onSubmit={onConfirm}><div className="pfc-fields"><label>YOUR NAME<input name="name" autoComplete="name" required maxLength={100}/></label><label>EMAIL ADDRESS<input name="email" type="email" autoComplete="email" required maxLength={200}/></label><label>COMPANY (OPTIONAL)<input name="company" autoComplete="organization" maxLength={120}/></label><label>TOPIC (OPTIONAL)<input key={topic} name="notes" defaultValue={prefilledTopic} placeholder="What would you like to discuss?" maxLength={800}/></label></div><div className="pfc-trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div><p className="pfc-privacy">Your details are used to arrange this call and are stored with the calendar event. Read the <Link to="/privacy">Privacy Policy</Link> and <Link to="/terms">Terms of Use</Link>.</p><button type="submit" className="pfc-book-cta" disabled={sending}>{sending?<><LoaderCircle className="pfc-spin" size={17}/> Confirming...</>:<>CONFIRM INTRO CALL <ArrowUpRight size={18}/></>}</button></form>
    </div>}
    {confirmed&&<div className="pfc-booking-success" role="status"><CalendarCheck size={29}/><div><strong>Appointment confirmed</strong><p>{readable(confirmed.start,zone)} · {duration} minutes.</p>
     {confirmedMeet?<a className="pfc-meet-link" href={confirmedMeet} rel="noopener noreferrer" target="_blank"><Video size={18}/> JOIN GOOGLE MEET <ArrowUpRight size={16}/></a>:<p>Google Meet setup is pending. Video details will be arranged separately.</p>}
     <p>{notificationsQueued?'Confirmation emails are queued for you and the organizer. A reminder is scheduled around 15 minutes before your call.':'Automated email notifications are not enabled yet. Please save your appointment details.'}</p>
    </div></div>}
    {feedback&&!confirmed&&selected&&<p className="pfc-booking-error" role="alert">{feedback}</p>}
    <div className="pfc-availability-fallback"><strong>No suitable time?</strong><p>Email me your preferred day and time and we can see what works.</p><a href={'mailto:'+bookingContact+'?subject='+encodeURIComponent('Preferred consultation day and time')}>{bookingContact} <ArrowUpRight size={15}/></a></div>
   </section>
  </div>
 </div>;
}
