import {lazy,Suspense,useEffect,useState} from 'react';
import {trackAcquisition} from '../utils/acquisitionAnalytics';
import {Link} from 'react-router-dom';
import {ArrowRight,ArrowUpRight,CalendarDays,CheckCircle2,ClipboardCheck,Clock3,FileCheck2,GitBranch,Layers3,Mail,ShieldCheck,Store,Table2,Workflow,Wallet,TrendingUp,UserRound,BriefcaseBusiness,AlertCircle,Link2,FileText,ChevronRight,BookOpen} from 'lucide-react';
import {CommercialChallenges,CommercialFAQ} from './CommercialHome';
import ProjectShowcase from './ProjectShowcase';
import ServiceFolders from './ServiceFolders';
const ProjectDeliveryControlRoom=lazy(()=>import('./ProjectDeliveryControlRoom'));
const ScrollWBSAutomation=lazy(()=>import('./ScrollWBSAutomation'));
import './AcquisitionHome.css';

const evidence=[
 {title:'NYC retail technology coordination',tag:'REAL OPERATIONS SUPPORT',status:'Hands-on work · Follow-up pending',problem:'Live-store systems and external providers need clear issue ownership and follow-up.',role:'Technical investigation, documentation and coordination between store stakeholders and external providers.',approach:'Prioritize issues, clarify dependencies and track next actions without disrupting store operations.',outcome:'Operational support and clearer technical follow-up; no claim of measured cost savings.',image:'/project-covers/retail-it.svg',imageLabel:'Illustrative retail coordination artwork',to:'/projects/retail-it'},
 {title:'n8n workflow orchestration',tag:'DOCUMENTED WORKFLOW EXPERIMENT',status:'Prototype · Not a client deployment',problem:'Repetitive publishing and cleanup actions need verification before execution.',role:'Designed and tested conditional workflow branches with scheduled checks.',approach:'Map triggers, approval conditions and error-handling paths before action.',outcome:'Documented orchestration prototype; not evidence of savings for a retail client.',image:'/project-media/n8n-workflow-detail.webp',imageLabel:'Actual n8n workflow screenshot',to:'/projects/n8n-automation'},
 {title:'PrivacyGate — privacy-first AI',tag:'INDEPENDENT SOFTWARE PROJECT',status:'Desktop published · Integrations in testing',problem:'Sensitive information can be unintentionally shared with external AI services.',role:'Product exploration and practical privacy-first workflow design.',approach:'Protect sensitive values locally, review what can be shared and restore locally where supported.',outcome:'Published desktop software and separately staged integrations; no invented customer metrics.',image:'/project-media/privacygate-protect.webp',imageLabel:'PrivacyGate application image',to:'/projects/privacygate'}
];
const offers=[
 {n:'01',icon:CalendarDays,name:'Discover',price:'Free · 30 minutes',title:'Business Discovery Call',description:'Discuss your current process, systems, people and the problem that needs attention.',deliverable:'First conversation and fit check',action:'Book the free call',to:'/book'},
 {n:'02',icon:ClipboardCheck,name:'Diagnose',price:'Paid · Fixed scope agreed first',title:'Workflow Assessment',description:'Review one recurring process, map its steps, identify bottlenecks and prioritize feasible improvements.',deliverable:'Process map + actionable improvement shortlist',action:'Discuss an assessment',to:'/book?topic=process'},
 {n:'03',icon:Workflow,name:'Implement',price:'Project-based · Scope first',title:'Operational Improvement',description:'Coordinate or build an approved pilot, test with real users and document handover and responsibilities.',deliverable:'Tested solution + training and handover',action:'Explore implementation',to:'/book?topic=digital'}
];
const money=(n:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
function OperationsIllustration(){
 return <div className="acq-console" role="img" aria-label="Concept illustration: POS, spreadsheets and email connecting through a reviewed workflow into a daily report">
  <div className="acq-console-head"><span><i/> OPERATIONS / SYSTEM MAP</span><span>CONCEPT MODEL · NOT LIVE DATA</span></div>
  <div className="acq-map">
   <div className="acq-map-inputs">
    <div><Store size={20}/><strong>Point of sale</strong><small>Daily exports</small></div>
    <div><Table2 size={20}/><strong>Spreadsheets</strong><small>Manual records</small></div>
    <div><Mail size={20}/><strong>Requests</strong><small>Team updates</small></div>
   </div>
   <div className="acq-map-center"><div className="acq-map-wire"/><span className="acq-map-hub"><Workflow size={38}/><strong>CONNECT & REVIEW</strong><small>Human decisions stay in control</small></span><div className="acq-map-wire"/></div>
   <div className="acq-map-output"><FileCheck2 size={29}/><strong>Daily operations view</strong><span>Exceptions · Tasks · Reporting</span><div className="acq-map-chart"><i/><i/><i/><i/><i/></div></div>
  </div>
  <div className="acq-console-foot"><span><ShieldCheck size={15}/> PERMISSION-BASED INTEGRATIONS</span><span>INPUT → REVIEW → ACTION</span></div>
 </div>
}
function RetailLab(){
 const [connected,setConnected]=useState(false);
 const [weekly,setWeekly]=useState(5);
 const [manual,setManual]=useState(90);
 const [assisted,setAssisted]=useState(20);
 const [rate,setRate]=useState(30);
 const difference=Math.max(0,manual-assisted);
 const monthlyHours=difference*weekly*4.33/60;
 return <section id="retail-demo" className="acq-lab acq-section" aria-labelledby="acq-lab-title">
 <div className="acq-container">
  <div className="acq-section-heading"><div><span className="acq-overline">02 / INTERACTIVE RETAIL DEMO</span><h2 id="acq-lab-title">See what a connected<br/><em>workday could look like.</em></h2></div><p>Start with one recurring retail task: sales reconciliation and daily reporting. Compare a manual routine with a possible assisted process.</p></div>
  <div className="acq-lab-shell">
   <div className="acq-lab-top"><span><i/> SIMULATED STORE OPERATIONS</span><span>EXAMPLE ONLY — NO SYSTEMS CONNECTED</span></div>
   <div className="acq-lab-tabs" role="group" aria-label="Compare operational workflows">
    <button type="button" className={!connected?'active':''} aria-pressed={!connected} onClick={()=>{setConnected(false);trackAcquisition('retail_demo_view_change',{mode:'manual'});}}>01 / Manual process</button>
    <button type="button" className={connected?'active':''} aria-pressed={connected} onClick={()=>{setConnected(true);trackAcquisition('retail_demo_view_change',{mode:'connected'});}}>02 / Connected process</button>
   </div>
   <div className="acq-lab-body">
    <div className="acq-lab-steps" aria-live="polite">
     {!connected?<>
      <h3>Five handoffs. Many repeated steps.</h3>
      {[['Export POS sales','15 min'],['Check payment records','15 min'],['Update the daily sheet','20 min'],['Review discrepancies','20 min'],['Prepare a manager report','20 min']].map(([name,time],i)=><div className="acq-lab-step" key={name}><span>{String(i+1).padStart(2,'0')}</span><strong>{name}</strong><small>{time}</small></div>)}
     </>:<>
      <h3>Fewer manual handoffs. Human oversight.</h3>
      {[['Read authorized POS exports','Automated where possible'],['Match payment and sales data','Automated where possible'],['Highlight mismatches for review','15 min'],['Approve and share daily report','5 min']].map(([name,time],i)=><div className="acq-lab-step linked" key={name}><span>{String(i+1).padStart(2,'0')}</span><strong>{name}</strong><small>{time}</small></div>)}
     </>}
     <p className="acq-lab-note"><AlertCircle size={15}/> Integration requires actual API access, usable exports, testing and appropriate approvals.</p>
    </div>
    <div className="acq-lab-result">
     <span className="acq-overline">ILLUSTRATIVE DAILY EFFORT</span>
     <strong className="acq-big-number">{connected?'20':'90'}<span> MIN</span></strong>
     <p>{connected?'An example of what might become possible after implementation and review.':'Example baseline: five tasks taking a combined 90 minutes.'}</p>
     <div className="acq-lab-mini"><div><Clock3 size={16}/> Assumed time recovered</div><strong>{connected?'70 min / day':'—'}</strong></div>
     <div className="acq-lab-mini"><div><ShieldCheck size={16}/> Human review</div><strong>{connected?'Required':'Manual'}</strong></div>
     <Link to="/book?topic=retail" className="acq-button-primary">Discuss my store workflow <ArrowRight size={18}/></Link>
    </div>
   </div>
  </div>
  <div className="acq-calc">
   <div><span className="acq-overline">EXPLORE THE ASSUMPTIONS</span><h3>Estimate your administrative time.</h3><p>Change the numbers yourself. This is a planning illustration, not a promise of savings or a quote for implementation.</p></div>
   <div className="acq-calc-controls">
    <label>Processes per week <strong>{weekly}</strong><input aria-label="Processes per week" type="range" min="1" max="30" value={weekly} onChange={e=>{setWeekly(Number(e.target.value));trackAcquisition('retail_calculator_change',{field:'weekly'});}}/></label>
    <label>Manual minutes per process <strong>{manual}</strong><input aria-label="Manual minutes per process" type="range" min="15" max="180" step="5" value={manual} onChange={e=>{setManual(Number(e.target.value));trackAcquisition('retail_calculator_change',{field:'manual'});}}/></label>
    <label>Assisted minutes per process <strong>{assisted}</strong><input aria-label="Assisted minutes per process" type="range" min="5" max="120" step="5" value={assisted} onChange={e=>{setAssisted(Number(e.target.value));trackAcquisition('retail_calculator_change',{field:'assisted'});}}/></label>
    <label>Estimated labor cost / hour <strong>{money(rate)}</strong><input aria-label="Estimated labor cost per hour" type="range" min="15" max="100" step="5" value={rate} onChange={e=>{setRate(Number(e.target.value));trackAcquisition('retail_calculator_change',{field:'rate'});}}/></label>
   </div>
   <div className="acq-calc-results"><small>HYPOTHETICAL MONTHLY DIFFERENCE</small><strong>{monthlyHours.toFixed(1)} hours</strong><span>{money(monthlyHours*rate)} in equivalent labor time</span><p>Assumes 4.33 weeks/month. Excludes setup, software, maintenance, exceptions and additional reviews.</p></div>
  </div>
 </div>
 </section>
}
function CaseEvidence(){
 return <section id="proof" className="acq-proof acq-section" aria-labelledby="acq-proof-title"><div className="acq-container">
  <div className="acq-section-heading"><div><span className="acq-overline">03 / THE WORK BEHIND THE IDEAS</span><h2 id="acq-proof-title">Actual work.<br/><em>Honest project status.</em></h2></div><p>My experience crosses luxury retail operations, real estate and construction-related work, alongside independent software experiments. Each example distinguishes verified work, prototypes and planned improvements.</p></div>
  <div className="acq-evidence-grid">{evidence.map(item=><article className="acq-evidence-card" key={item.title}>
   <div className="acq-evidence-image"><img src={item.image} alt={item.imageLabel} loading="lazy"/><span>{item.imageLabel}</span></div>
   <div className="acq-evidence-copy"><span className="acq-overline">{item.tag}</span><h3>{item.title}</h3><p className="acq-evidence-status"><CheckCircle2 size={16}/>{item.status}</p>
    <dl><dt>Problem</dt><dd>{item.problem}</dd><dt>My role</dt><dd>{item.role}</dd><dt>Approach</dt><dd>{item.approach}</dd><dt>Outcome</dt><dd>{item.outcome}</dd></dl>
    <Link to={item.to}>Read the project details <ArrowUpRight size={17}/></Link>
   </div>
  </article>)}</div>
  <div className="acq-work-more"><p>Want to see prototypes, research and more technical experiments?</p><Link to="/projects">Explore the complete portfolio <ArrowRight size={17}/></Link></div>
 </div></section>
}
function Offers(){
 return <section className="acq-offers acq-section" id="how-i-work" aria-labelledby="acq-offers-title"><div className="acq-container">
  <div className="acq-section-heading"><div><span className="acq-overline">04 / HOW AN ENGAGEMENT BEGINS</span><h2 id="acq-offers-title">A useful first step.<br/><em>Not a giant IT project.</em></h2></div><p>Large companies can invest in dedicated systems. Small businesses need practical improvements that fit their budget and existing tools. Start small, solve a real problem and build towards a handover your team can manage.</p></div>
  <div className="acq-offer-grid">{offers.map(item=>{const Icon=item.icon;return <article className="acq-offer" key={item.n}><div className="acq-offer-top"><Icon size={28}/><span>{item.n} / {item.name}</span></div><h3>{item.title}</h3><p>{item.description}</p><div className="acq-offer-deliverable"><span>FIRST DELIVERABLE</span><strong>{item.deliverable}</strong></div><small>{item.price}</small><Link to={item.to}>{item.action}<ArrowRight size={17}/></Link></article>})}</div>
  <p className="acq-offers-note">No guaranteed time savings or fixed fees without a review. Project scope and any paid work are agreed separately.</p>
 </div></section>;
}
function WorkAndServices(){return <>
 <section id="selected-work" className="acq-selected-work acq-section" aria-labelledby="acq-selected-heading"><div className="acq-container"><div className="acq-section-heading"><div><span className="acq-overline">03 / SELECTED PROJECTS</span><h2 id="acq-selected-heading">See the work<br/><em>behind the ideas.</em></h2></div><p>Explore the original interactive project carousel. Each project has a different status: published, prototype, research or documented operational support.</p></div><ProjectShowcase/><div className="acq-section-cta"><Link to="/projects">Explore all projects <ArrowUpRight size={17}/></Link></div></div></section>
 <section className="acq-folders acq-section" id="capabilities" aria-labelledby="acq-folders-heading"><div className="acq-container"><div className="acq-section-heading"><div><span className="acq-overline">05 / CAPABILITIES</span><h2 id="acq-folders-heading">Explore what<br/><em>I can help with.</em></h2></div><p>These are the original interactive service folders. Click or tap a folder to open its files, examples and related services.</p></div><ServiceFolders/><div className="acq-section-cta"><Link to="/services">All services and capabilities <ArrowUpRight size={17}/></Link></div></div></section>
 </>}
function ResourcesInvite(){return <section className="acq-resources acq-section" aria-labelledby="acq-resources-heading"><div className="acq-container acq-resources-layout"><div><span className="acq-overline">07 / OPEN KNOWLEDGE</span><h2 id="acq-resources-heading">Explore free resources.<br/><em>Put ideas to work.</em></h2><p>Guides, project templates, practical prompts and workflows in English and Italian. Explore the existing library without an account or signup.</p><Link to="/resources" className="acq-button-primary"><BookOpen size={18}/> Explore free resources <ArrowUpRight size={18}/></Link></div><div className="acq-resources-graphic" aria-hidden="true"><BookOpen size={72}/><span>GUIDES / PROMPTS / TEMPLATES</span><div><span>PROCESS MAP</span><span>WORKFLOW GUIDE</span><span>PROJECT CHECKLIST</span></div></div></div></section>}
function ClientJourney(){const stages=[['01','Free intro call','A 30-minute conversation about your current workflow and what you would like to improve. No obligation.'],['02','Assessment, if useful','If there is a fit, we can agree separately on a paid, bounded workflow assessment and its price.'],['03','Scope and plan','Review feasible options, specific deliverables, decision owners, timeline and costs before work begins.'],['04','Implement the approved work','Coordinate or build only what was agreed, subject to integrations, access and feasibility. Involve staff early so they understand how the new workflow works.'],['05','Review and handover','Review outcomes with the people using the system, document the workflow, train staff and transfer day-to-day ownership. Further support is optional and agreed separately.']];return <section className="acq-journey acq-section" aria-labelledby="acq-journey-heading"><div className="acq-container"><div className="acq-section-heading"><div><span className="acq-overline">06 / HOW WE WORK TOGETHER</span><h2 id="acq-journey-heading">Clear steps.<br/><em>Real decisions.</em></h2></div><p>I work on defined projects, not to make your business dependent on a consultant. We agree on scope, build the improvement and review it with your team, aiming for independent day-to-day use.</p></div><div className="acq-journey-grid">{stages.map(([n,title,description])=><article key={n}><span>{n}</span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>}
function DemoGuide({type}:{type:'automation'|'project'}){const isPM=type==='project';return <div className="acq-demo-guide"><strong>{isPM?'What you can explore in the project control room':'What you can explore in an everyday workflow'}</strong><div><p><b>Problem:</b> {isPM?'Requests, schedules, budgets and owners may live in separate places.':'Routine emails, retail reporting and tasks are spread across different tools.'}</p><p><b>What to click:</b> {isPM?'Select a workflow node, switch Gantt / WBS / Budget and try the +5-day delay scenario.':'Select an everyday scenario, then click Run sample workflow. Approve the human-review checkpoint to continue.'}</p><p><b>Inputs:</b> {isPM?'Example project scope, tasks, owners and resource assumptions.':'Example messages, exports and task requests — no live account connection.'}</p><p><b>Outputs:</b> {isPM?'Illustrative work breakdown, dependencies, milestones, cost and risk forecasts.':'A simulated action list, reviewed draft, follow-up and time comparison.'}</p><p><b>Takeaway:</b> {isPM?'Understand how dependencies and a late decision affect delivery.':'See which steps might be automated and where a person still needs to decide.'}</p></div><small>All figures, input records and outputs in this experience are illustrative, not customer results.</small></div>}
function AboutBand(){
 return <section className="acq-about" aria-labelledby="acq-about-heading"><div className="acq-container acq-about-layout">
  <div className="acq-about-portrait"><img src="https://i.ibb.co/0gGPh6Z/Me-2.png" alt="Pietro Forestieri in New York — original photograph" loading="lazy" onError={e=>{if(!e.currentTarget.src.includes('pietro-portrait.avif'))e.currentTarget.src='/portfolio-gallery/pietro-portrait.avif';}}/><span>PIETRO FORESTIERI · NEW YORK CITY</span></div>
  <div><span className="acq-overline">05 / THE PERSON BEHIND THE WORK</span><h2 id="acq-about-heading">Engineering thinking.<br/><em>Practical business solutions.</em></h2><p>With a background in Civil & Environmental Engineering and an ongoing Master's in Project Management at Harrisburg University, I bring engineering discipline to everyday business operations. My current work spans luxury retail and digital projects, with related experience and initiatives across real estate and construction.</p><p>Large companies can often invest heavily in new systems. Smaller businesses may not have that budget or a dedicated technology team. I help close that gap: improve one practical process at a time, train the people using it, and aim for a handover they can manage without depending on me. AI is optional, not the goal.</p>
   <div className="acq-about-points"><span><CheckCircle2 size={17}/> Civil & Environmental Engineering</span><span><CheckCircle2 size={17}/> M.S. Project Management — in progress</span><span><CheckCircle2 size={17}/> New York City · Independent professional</span></div>
   <Link to="/about">More about my background <ArrowUpRight size={17}/></Link>
  </div>
 </div></section>
}
export default function AcquisitionHome(){
 const [showAutomation,setShowAutomation]=useState(false);
 const [showPM,setShowPM]=useState(false);
 useEffect(()=>{trackAcquisition('acquisition_home_view',{section:'home'});},[]);
 return <div className="acq-home" onClick={event=>{const target=event.target;if(target instanceof Element){const link=target.closest('a[href]');if(link?.getAttribute('href')?.startsWith('/book'))trackAcquisition('booking_cta_click',{section:'acquisition_home'});}}}>
  <section className="acq-hero" aria-labelledby="acq-hero-title"><div className="acq-container acq-hero-layout">
   <div className="acq-hero-copy"><span className="acq-overline"><span className="acq-dot"/> NEW YORK CITY · ENGINEERING · OPERATIONS · PRACTICAL AUTOMATION</span>
    <h1 id="acq-hero-title">Small business.<br/><em>Smarter operations.</em></h1>
    <p>I help small businesses compete with bigger companies by removing repetitive work, connecting the tools they already use and making everyday operations easier. From one workflow assessment to a practical system your team can run independently.</p>
    <div className="acq-hero-actions"><Link to="/book" className="acq-button-primary"><CalendarDays size={19}/> Book a free 30-minute call <ArrowUpRight size={19}/></Link><a href="#retail-demo" className="acq-button-outline">See a retail example <ArrowRight size={18}/></a></div>
    <div className="acq-hero-trust"><span><CheckCircle2 size={17}/> No obligation</span><span><ShieldCheck size={17}/> People approve key decisions</span><span><Clock3 size={17}/> Practical, scoped projects</span></div>
   </div>
   <OperationsIllustration/>
  </div></section>
  <div className="acq-credential-strip"><div className="acq-container"><span>CIVIL & ENVIRONMENTAL ENGINEERING</span><i/><span>MASTER'S IN PROJECT MANAGEMENT · IN PROGRESS</span><i/><span>NYC OPERATIONS & DIGITAL INTEGRATION</span></div></div>
  <CommercialChallenges/>
  <RetailLab/>
  <section className="acq-instructions"><div className="acq-container"><span className="acq-overline">HOW TO USE THE DEMONSTRATION</span><p><strong>Problem:</strong> Manually exporting store sales and matching payment records takes time. <strong>Try:</strong> switch between Manual and Connected process, then adjust the assumptions. <strong>Inputs:</strong> example POS exports, payment records and a spreadsheet. <strong>Outputs:</strong> a reconciled daily report and exceptions for human review. <strong>Learn:</strong> where an integration could help and what still needs manual approval.</p></div></section>
  <WorkAndServices/>
  <CaseEvidence/>
  <Offers/>
  <ClientJourney/>
  <ResourcesInvite/>
  <AboutBand/>
  <section className="acq-depth" aria-label="More interactive demonstrations"><div className="acq-container"><div className="acq-depth-heading"><span className="acq-overline">EXPLORE THE TECHNICAL SIDE</span><h2>Prefer to see how the systems work?</h2><p>These are optional, interactive demonstrations of automation and project delivery, not deployed customer systems.</p></div><details className="acq-details" onToggle={e=>setShowAutomation(e.currentTarget.open)}><summary><Workflow size={22}/> Everyday automation workflows <ChevronRight size={18}/></summary><DemoGuide type="automation"/>{showAutomation&&<Suspense fallback={<p className="acq-loading">Loading interactive automation...</p>}><ScrollWBSAutomation/></Suspense>}</details><details className="acq-details" onToggle={e=>setShowPM(e.currentTarget.open)}><summary><GitBranch size={22}/> Project Delivery Control Room <ChevronRight size={18}/></summary><DemoGuide type="project"/>{showPM&&<Suspense fallback={<p className="acq-loading">Loading project simulation...</p>}><ProjectDeliveryControlRoom/></Suspense>}</details></div></section>
  <CommercialFAQ/>
  <section className="acq-final" aria-labelledby="acq-final-title"><div className="acq-container acq-final-layout"><div><span className="acq-overline">YOUR NEXT STEP</span><h2 id="acq-final-title">Tell me what's slowing<br/><em>your business down.</em></h2><p>You don't need a big-company technology budget or a permanent IT department. Start with one frustrating, repetitive or disconnected task. The goal is a useful improvement your team can operate.</p></div><div className="acq-final-actions"><Link className="acq-button-primary" to="/book"><CalendarDays size={19}/> Book a Free Consultation <ArrowUpRight size={18}/></Link><Link className="acq-text-link" to="/contact">Or describe the problem in a message <ArrowRight size={17}/></Link></div></div></section>
 </div>
}