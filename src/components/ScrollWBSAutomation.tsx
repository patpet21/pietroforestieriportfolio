import {useEffect,useState} from 'react';
import {ArrowRight,CheckCircle2,Clock3,Database,Mail,CalendarDays,FileBarChart2,ShieldCheck,Sparkles,Workflow,Zap,Play,RotateCcw,ClipboardList,MessageCircleMore} from 'lucide-react';
import {Link} from 'react-router-dom';
import './AutomationExperience.css';

const examples=[
 {id:'inbox',name:'Email & follow-ups',request:'Every morning: find important emails, prepare replies and remind me what needs attention.',problem:'Switching between email, tasks and calendar means missed requests and repeated copying.',input:'12 sample emails',result:'3 priority requests · 2 draft replies · 1 follow-up',tasks:[['Read and prioritize','Inbox',25,5],['Extract requests','Rules / AI',20,4],['Check details and drafts','Human review',15,8],['Log follow-ups','Tasks & calendar',15,3]],tools:['Inbox','Rules / AI','Review','Task list']},
 {id:'retail',name:'Retail & stores',request:'Every evening, reconcile sales, update the daily sheet and prepare a manager summary.',problem:'Sales exports and spreadsheets need manual updates; discrepancies are easy to miss.',input:'Sample POS export · 24 transactions',result:'Daily sheet updated · 2 exceptions flagged · summary drafted',tasks:[['Collect store sales','POS export',35,5],['Reconcile transactions','Spreadsheet',45,10],['Review discrepancies','Human review',30,8],['Prepare manager summary','Email',20,4]],tools:['POS export','Spreadsheet','Review','Report']},
 {id:'office',name:'Client requests',request:'When a client sends a request, capture it, assign an owner and schedule a follow-up.',problem:'Requests disappear into inboxes and chats; nobody knows who owns the next step.',input:'Sample client inquiry',result:'Client record · assigned task · follow-up date',tasks:[['Capture the inquiry','Inbox',20,3],['Extract client details','CRM',15,3],['Validate assignment','Human review',15,6],['Create task and reminder','Calendar',15,3]],tools:['Inbox','CRM','Review','Calendar']},
 {id:'assistant',name:'Personal assistant',request:'Plan a meeting with Alex, draft a confirmation and remind me to follow up.',problem:'Even a simple request means jumping between multiple applications.',input:'Sample meeting request',result:'Meeting proposal · email draft · reminder',tasks:[['Understand the request','Natural language',5,1],['Check sample availability','Calendar',10,2],['Confirm proposed actions','Human review',5,3],['Prepare approved actions','Email / tasks',10,2]],tools:['Request','Calendar','Review','Email / tasks']}
] as const;
const icons=[Mail,Database,ShieldCheck,ClipboardList];
export default function ScrollWBSAutomation(){
 const [industry,setIndustry]=useState<(typeof examples)[number]['id']>('inbox');
 const [stage,setStage]=useState(0);
 const [running,setRunning]=useState(false);
 const example=examples.find(x=>x.id===industry)!;
 const manual=example.tasks.reduce((n,t)=>n+t[2],0);
 const assisted=example.tasks.reduce((n,t)=>n+t[3],0);
 const finished=stage===4, awaiting=stage===2&&!running;
 const reset=()=>{setRunning(false);setStage(0);};
 useEffect(()=>{
  if(!running)return;
  if(stage===2||stage===4){setRunning(false);return;}
  const timer=window.setTimeout(()=>setStage(s=>s+1),650);
  return()=>window.clearTimeout(timer);
 },[running,stage]);
 const run=()=>{if(finished){reset();return;}if(awaiting){setStage(3);setRunning(true);return;}setRunning(true);};
 return <section className="axe-section" id="personal-ai-assistant" aria-labelledby="axe-title">
  <div className="axe-container">
   <div className="axe-heading"><div><span className="axe-eyebrow"><Sparkles size={15}/> EVERYDAY AUTOMATION</span>
    <h2 id="axe-title">Less admin.<br/><em>More real work.</em></h2></div>
    <p>I connect the tools you already use, automate repetitive steps and keep decisions with you. Explore a real-world example of how I could help your business.</p></div>
   <div className="axe-shell">
    <div className="axe-top"><div className="axe-status"><span className="axe-pulse"/><span>WORKFLOW EXPERIENCE</span><small>INTERACTIVE SIMULATION</small></div><button className="axe-reset" onClick={reset} aria-label="Reset workflow"><RotateCcw size={17}/> Reset</button></div>
    <div className="axe-tabs" role="group" aria-label="Choose an everyday process">
     {examples.map(x=><button key={x.id} type="button" aria-pressed={industry===x.id} className={industry===x.id?'is-active':''} onClick={()=>{setIndustry(x.id);reset()}}>{x.name}</button>)}
    </div>
    <div className="axe-content">
     <div className="axe-left">
      <div className="axe-request"><span><MessageCircleMore size={16}/> THE EVERYDAY PROBLEM</span><blockquote>“{example.request}”</blockquote><p>{example.problem}</p></div>
      <div className="axe-network" aria-label="Simulated automation flow">
       <div className="axe-hub"><Zap size={30}/><strong>WORKFLOW ENGINE</strong><small>{example.input}</small></div>
       <div className="axe-stem"/>
       <div className="axe-tools">
        {example.tasks.map((t,i)=>{const Icon=icons[i];const done=i<stage;return <div className={'axe-tool'+(done?' is-done':'')+(i===stage&&(running||awaiting)?' is-current':'')} key={t[0]}><Icon size={27}/><strong>{example.tools[i]}</strong><span>{t[0]}</span><small>{done?'Complete':i===stage&&awaiting?'Review required':i===stage&&running?'Processing':'Pending'}</small></div>})}
       </div>
       <div className="axe-stream" aria-hidden="true"><i style={{width:(stage/4*100)+'%'}}/></div>
      </div>
      <div className="axe-review"><ShieldCheck size={19}/><span>Connected tools only with permission. No real account, email or calendar is accessed here.</span></div>
     </div>
     <div className="axe-right" aria-live="polite">
      <span className="axe-side-label">{finished?'SIMULATED RESULT':awaiting?'HUMAN CHECKPOINT':running?'PROCESSING EXAMPLE':'YOUR CURRENT WORKLOAD'}</span>
      <h3>{finished?'Ready for your day.':awaiting?'Review before proceeding.':'See the difference.'}</h3>
      <p>{finished?example.result:awaiting?'Sample details and proposed actions are ready. Approve this demo to continue.':'Run the example to see work move through connected tools.'}</p>
      <div className="axe-tasks">{example.tasks.map((t,i)=><div className="axe-task" key={t[0]}><div><span>{t[1]}</span><strong>{t[0]}</strong></div><div className="axe-task-time"><span>{i<stage?t[3]:t[2]} min</span><div className="axe-track"><i style={{width:((i<stage?t[3]:t[2])/Math.max(...example.tasks.map(x=>x[2]))*100)+'%'}}/></div></div></div>)}</div>
      <div className="axe-metrics"><div><span>MANUAL / ASSISTED</span><strong>{manual} → {assisted}<small> min</small></strong></div><div><span>POTENTIAL TIME BACK / RUN</span><strong>{manual-assisted}<small> min</small></strong></div></div>
      <button className="axe-activate" type="button" disabled={running} onClick={run}>{finished?<RotateCcw size={18}/>:awaiting?<ShieldCheck size={18}/>:<Play size={18}/>} {finished?'Try again':awaiting?'Approve sample actions':running?'Simulating…':'Run sample workflow'}<ArrowRight size={18}/></button>
     </div>
    </div>
    <div className="axe-bottom"><span><Clock3 size={15}/> Illustrative time estimates, not guaranteed results.</span><Link to="/book">Discuss your workflow <ArrowRight size={17}/></Link></div>
   </div>
  </div>
 </section>;
}