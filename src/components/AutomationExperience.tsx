import {useState} from 'react';
import {ArrowRight,CheckCircle2,Clock3,Database,Mail,CalendarDays,FileBarChart2,ShieldCheck,Sparkles,Workflow,Zap} from 'lucide-react';
import {Link} from 'react-router-dom';
import './AutomationExperience.css';

/**
 * An illustrative, interactive before/after demo — not a claim about client outcomes.
 * Nothing connects to a visitor's apps or processes personal data.
 */
const examples=[
 {id:'retail',name:'Retail & stores',request:'Every evening, reconcile sales, update the daily sheet and share a summary.',tasks:[
  ['Collect store sales','POS export',35,5],['Reconcile transactions','Spreadsheet',45,10],['Update daily reporting','Dashboard',30,4],['Prepare manager summary','Email',20,4]]},
 {id:'office',name:'Office operations',request:'Organize the incoming requests, keep our tracking sheet up to date and prepare follow-ups.',tasks:[
  ['Sort incoming requests','Inbox',40,8],['Update customer records','CRM',35,6],['Schedule follow-ups','Calendar',25,4],['Prepare status summary','Report',40,8]]},
 {id:'projects',name:'Project teams',request:'Collect project updates, highlight risks and prepare a clear status report.',tasks:[
  ['Collect stakeholder updates','Inbox',40,10],['Update action tracker','Project board',35,7],['Check dates and risks','Calendar',30,8],['Draft weekly status report','Report',40,9]]}
] as const;
export default function AutomationExperience(){
 const [industry,setIndustry]=useState<(typeof examples)[number]['id']>('retail');
 const [enabled,setEnabled]=useState(false);
 const example=examples.find(x=>x.id===industry)!;
 const manual=example.tasks.reduce((n,t)=>n+t[2],0);
 const assisted=example.tasks.reduce((n,t)=>n+t[3],0);
 return <section className="axe-section" id="automation-lab" aria-labelledby="axe-title">
  <div className="axe-container">
   <div className="axe-heading"><div><span className="axe-eyebrow"><Sparkles size={15}/> BUSINESS AUTOMATION / INTERACTIVE LAB</span>
    <h2 id="axe-title">Your workday.<br/><em>Without the repetitive work.</em></h2></div>
    <p>See what happens when your everyday tools work together. Pick a business, then activate a sample workflow. No technical knowledge needed.</p></div>
   <div className="axe-shell">
    <div className="axe-top"><div className="axe-status"><span className="axe-pulse"/><span>WORKFLOW SIMULATOR</span><small>DEMO MODE · NO LIVE CONNECTIONS</small></div><span className="axe-index">01 / 03 · DISCOVER THE DIFFERENCE</span></div>
    <div className="axe-tabs" role="group" aria-label="Choose an example business">
     {examples.map(x=><button key={x.id} type="button" aria-pressed={industry===x.id} className={industry===x.id?'is-active':''} onClick={()=>{setIndustry(x.id);setEnabled(false)}}>{x.name}</button>)}
    </div>
    <div className="axe-content">
     <div className="axe-left">
      <div className="axe-request"><span><Workflow size={16}/> THE EVERYDAY REQUEST</span><blockquote>“{example.request}”</blockquote></div>
      <div className={'axe-network'+(enabled?' is-active':'')} aria-label={enabled?'Illustrative connected workflow':'Illustrative manual workflow'}>
       <div className="axe-hub"><Zap size={25}/><strong>{enabled?'INTELLIGENT WORKFLOW':'MANUAL HANDOFFS'}</strong><small>{enabled?'Connected tools · Human review':'Copy · Paste · Repeat'}</small></div>
       <div className="axe-connectors" aria-hidden="true"><span/><span/><span/><span/></div>
       <div className="axe-tools">
        {[Mail,Database,CalendarDays,FileBarChart2].map((Icon,i)=><div className="axe-tool" key={i}><Icon size={23}/><span>{['Inbox','Business data','Calendar','Reports'][i]}</span><CheckCircle2 className="axe-tick" size={15}/></div>)}
       </div>
      </div>
      <div className="axe-review"><ShieldCheck size={17}/><span>Review and approval remain with people. This demo changes no real information.</span></div>
     </div>
     <div className="axe-right">
      <span className="axe-side-label">{enabled?'WITH A FOCUSED AUTOMATION':'BEFORE AUTOMATION'}</span>
      <h3>{enabled?'One connected flow.':'Four repetitive tasks.'}</h3>
      <p>{enabled?'Information moves between approved tools, while exceptions remain visible for human review.':'Routine updates depend on manual collection, copying, checking and follow-up.'}</p>
      <div className="axe-tasks">{example.tasks.map((t,i)=><div className="axe-task" key={t[0]}><div><span>0{i+1} / {t[1]}</span><strong>{t[0]}</strong></div><div className="axe-task-time"><span>{enabled?t[3]:t[2]} min</span><div className="axe-track"><i style={{width:((enabled?t[3]:t[2])/45*100)+'%'}}/></div></div></div>)}</div>
      <div className="axe-metrics"><div><span>ILLUSTRATIVE DAILY WORKLOAD</span><strong>{enabled?assisted:manual}<small> min</small></strong></div><div><span>POTENTIAL WEEKLY TIME BACK</span><strong>{enabled?((manual-assisted)*5/60).toFixed(1):'0.0'}<small> hrs</small></strong></div></div>
      <button className="axe-activate" type="button" onClick={()=>setEnabled(value=>!value)}><Zap size={18}/>{enabled?'Reset the simulation':'Activate automation'}<ArrowRight size={18}/></button>
     </div>
    </div>
    <div className="axe-bottom"><span><Clock3 size={15}/> Example estimates only — not measured savings or guaranteed results.</span><Link to="/book">Discuss your own workflow <ArrowRight size={17}/></Link></div>
   </div>
  </div>
 </section>;
}
