import {useState} from 'react';
import {Link} from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, CalendarDays, CheckCircle2, ChevronDown,
  ClipboardCheck, Globe2, Network, Workflow, Store, Search,
  ListChecks, TrendingUp, MessageSquareText
} from 'lucide-react';
import './CommercialHome.css';

/**
 * Additive commercial content for the existing personal portfolio.
 * These modules deliberately do not change the original hero, About,
 * case studies, services, resource library, booking or site navigation.
 */
const challenges = [
  {
    id:'process', title:'Tired of repeating the same tasks?',
    description:'Copying information between emails, spreadsheets and apps can take time away from your actual work.',
    firstStep:'Map the current workflow, identify bottlenecks and rank realistic improvements.',
    output:'A simple process map and a prioritized improvement shortlist.'
  },
  {
    id:'projects', title:'Too many tasks and deadlines to follow?',
    description:'Projects become stressful when updates, suppliers and responsibilities are scattered.',
    firstStep:'Clarify the scope, dependencies, responsibilities and the next milestones.',
    output:'An action plan with owners, priorities and a practical tracking structure.'
  },
  {
    id:'digital', title:'Your tools do not work together?',
    description:'Moving the same information by hand can be a sign that your workflow needs simplifying.',
    firstStep:'Review the existing tools and requirements before choosing an integration or automation.',
    output:'A requirements brief and a small, testable improvement proposal.'
  },
  {
    id:'retail', title:'Everyone is waiting for someone else?',
    description:'Open issues, vendor responses and small operational changes can get stuck without clear ownership.',
    firstStep:'List open issues, identify the right specialists and organize the follow-up.',
    output:'An issue tracker, responsibility map and proposed next steps.'
  }
] as const;

const serviceSummaries = [
  {number:'01',title:'Operations & Process Improvement',description:'Reduce repeated work and clarify how tasks move between people.',problem:'Manual handoffs and duplicated tasks',deliverable:'Process map + improvement priorities',topic:'process',icon:ClipboardCheck,theme:'operations',image:'https://i.ibb.co/wrWFJ9YF/NYC-Retail-IT-Coordination-Dashboard.png',fallback:'/project-covers/retail-it.svg'},
  {number:'02',title:'Project & Vendor Coordination',description:'Bring responsibilities, suppliers, timelines and follow-ups into one manageable plan.',problem:'Projects delayed by unclear ownership',deliverable:'Action plan + ownership tracker',topic:'projects',icon:Network,theme:'projects',image:'https://i.ibb.co/nqvcC4J6/workflow-pmlab.png',fallback:'/project-covers/privatestone.svg'},
  {number:'03',title:'Digital Solutions & Automation',description:'Identify practical improvements before choosing software or automating a process.',problem:'Disconnected systems and repetitive entries',deliverable:'Requirements + focused pilot proposal',topic:'digital',icon:Workflow,theme:'digital',image:'/project-media/n8n-workflow-overview.webp',fallback:'/service-covers/n8n-workflow.svg'},
  {number:'04',title:'Retail & Office Operations',description:'Coordinate issues, changes and technical vendors around everyday business needs.',problem:'Store or office issues without clear follow-up',deliverable:'Issue log + coordination plan',topic:'retail',icon:Store,theme:'retail',image:'/project-covers/retail-it.svg',fallback:'/project-covers/retail-it.svg'}
];

const steps = [
  {number:'01',title:'Understand',description:'Learn about the people, goals, constraints and everyday challenges behind the request.',icon:Search},
  {number:'02',title:'Plan & Organize',description:'Turn priorities into a realistic plan, with clear next steps and the right responsibilities.',icon:ListChecks},
  {number:'03',title:'Deliver & Improve',description:'Coordinate execution, review progress and refine what is needed to make the solution useful.',icon:TrendingUp}
];

const questions = [
  {q:"What happens in the free introductory call?",a:"The online introductory consultation is 30 minutes, with no obligation. We discuss your current tools, the people involved and one business problem you would like to improve. We do not promise an assessment or solution during this call."},
  {q:"Is the workflow assessment included in the free call?",a:"No. A detailed workflow assessment is a separate paid engagement only if we agree there is a fit. Its tasks, deliverables and price are agreed before work starts."},
  {q:"How much do the assessment and implementation cost?",a:"There is no universal price. Costs depend on the number of processes, system access, coordination needs and technical complexity. Any paid scope and fee are agreed upfront."},
  {q:"What might I receive from an assessment?",a:"Depending on the agreed scope, a process map, list of bottlenecks, feasibility findings and a prioritized improvement plan. Specific deliverables are confirmed before the assessment."},
  {q:"What happens after the assessment?",a:"We review options, who needs to be involved, dependencies, realistic timing and costs. Implementation is a separate decision, not automatic or required."},
  {q:"How long does a project take?",a:"It depends on the process, available information, third-party systems and approvals. We agree on a schedule for any paid project after reviewing its scope."},
  {q:"What kinds of businesses are a good fit?",a:"I work across luxury retail and have experience and projects in real estate and construction-related operations. I especially want to help small businesses: large companies can invest in dedicated systems, while smaller teams often have to manage with limited budgets and repeated manual work. My focus is practical, affordable improvements using the tools you already have—not only retail."},
  {q:"Will I need to keep paying you to operate the system?",a:"My goal is a defined consulting engagement with documentation, practical testing and training, so your team can manage the agreed system independently. Any ongoing maintenance or support is optional and scoped separately. Independence depends on the tools, permissions and work agreed."},
  {q:"Why focus on small businesses?",a:"Larger companies often have dedicated technical teams and investment budgets. Smaller businesses may rely on copied spreadsheets, repetitive reports and disconnected tools. I want to make sensible process improvement and automation accessible without imposing complex systems or permanent consulting commitments."},
  {q:"Do I have to replace the software I already use?",a:"Not necessarily. I start by reviewing your existing tools. We evaluate what can be simplified or connected, subject to available integrations and permissions, before considering replacements."},
  {q:"Can you integrate my POS, spreadsheets or other tools?",a:"We can explore available exports, APIs and existing workflows. A live integration is never guaranteed until permissions, technical feasibility and data quality have been checked."},
  {q:"Can you coordinate with external vendors or specialists?",a:"Depending on the agreed scope, I can help organize requirements, communication, responsibilities and follow-ups. Work requiring specialist credentials stays with appropriately qualified professionals."},
  {q:"Can you work remotely or visit my location?",a:"The introductory consultation is online. Many assessment and coordination tasks can be remote; possible on-site activities in New York City depend on the project and availability."},
  {q:"How are confidential business and customer data handled?",a:"Do not share passwords, sensitive customer records or internal financial data in the introductory form. Before accessing live systems, we should agree on permissions, confidentiality, data minimization and responsibilities."},
  {q:"What if no available appointment works for me?",a:"Email trigosatconsulting@gmail.com with your preferred day and time. We can discuss alternatives, subject to availability."},
  {q:"Do I need to understand AI or write a technical brief?",a:"No. Describe the recurring problem, who is involved and the tools you already use. We decide together whether AI, a simple workflow change or another approach is appropriate."}
];

export function CommercialLead(){
  return <section className="tc-commercial tc-lead" aria-labelledby="tc-commercial-heading">
    <div className="tc-intro">
      <div className="tc-container tc-intro-grid">
        <div className="tc-intro-copy">
          <span className="tc-eyebrow"><span className="tc-eyebrow-dot"/> PRACTICAL SUPPORT · OPERATIONS · PROJECTS · AI</span>
          <h2 id="tc-commercial-heading">Make work easier.<br/><span>Keep projects moving.</span></h2>
          <p>I help independent professionals and small businesses simplify everyday work, organize projects and make digital tools or AI genuinely useful. We start with what you want to improve, then choose a practical way forward.</p>
          <div className="tc-actions">
            <Link className="tc-button tc-button-primary" to="/book"><CalendarDays size={17}/> Book a Free Intro Call <ArrowUpRight size={17}/></Link>
            <a className="tc-button tc-button-outline" href="#work-together">See How I Can Help <ArrowRight size={18}/></a>
          </div>
          <span className="tc-intro-note"><CheckCircle2 size={15}/> No technical brief needed. Tell me what is difficult in your work today.</span>
          <div className="tc-intro-offers" aria-label="Who I help"><span>Independent Professionals</span><span>Small Businesses</span><span>Retail & Offices</span><span>Project Teams</span></div>
        </div>
        <div className="tc-visual" aria-label="Example: a business issue translated into a structured action plan">
          <div className="tc-visual-shape tc-visual-shape-one"/>
          <div className="tc-visual-shape tc-visual-shape-two"/>
          <div className="tc-visual-panel">
            <div className="tc-visual-top"><span className="tc-visual-mark"><Network size={18}/></span><span>OPERATIONS / PROJECT DELIVERY</span><i/><i/><i/></div>
            <div className="tc-visual-content">
              <div className="tc-visual-headline"><small>EXAMPLE · BUSINESS IMPROVEMENT BRIEF</small><strong>See the problem.<br/>Organize the response.</strong><span className="tc-visual-status">FROM DIAGNOSIS TO ACTION</span></div>
              <div className="tc-visual-flow">
                <div><span><Search size={17}/></span><p><strong>01 — Identify the friction</strong><small>Repeated work, delays, open issues</small></p></div>
                <div><span><ListChecks size={17}/></span><p><strong>02 — Define a practical plan</strong><small>Priorities, owners, milestones</small></p></div>
                <div><span><CheckCircle2 size={17}/></span><p><strong>03 — Coordinate implementation</strong><small>Follow-ups, testing, clear next steps</small></p></div>
              </div>
              <div className="tc-visual-bottom"><div className="tc-visual-result"><small>POSSIBLE OUTPUTS</small><strong>Process map · Action tracker · Scoped pilot</strong></div><span>PEOPLE <em>×</em> PROCESS <em>×</em> TOOLS</span></div>
            </div>
          </div>
          <div className="tc-visual-floating"><ClipboardCheck size={17}/> PRACTICAL DELIVERABLES · NO BUZZWORDS</div>
        </div>
      </div>
    </div>
    <div className="tc-credentials" aria-label="Professional background and approach">
      <div className="tc-container tc-credentials-grid">
        <div><span>01 / FOUNDATION</span><strong>Civil & Environmental Engineering</strong><small>Technical analysis and structured problem-solving</small></div>
        <div><span>02 / DEVELOPMENT</span><strong>M.S. Project Management</strong><small>Currently pursuing graduate studies</small></div>
        <div><span>03 / PRACTICE</span><strong>Operations & Vendor Coordination</strong><small>Hands-on work across projects and business systems</small></div>
      </div>
    </div>
  </section>;
}

export function CommercialChallenges(){
  const [selected,setSelected]=useState(0);
  const challenge=challenges[selected];
  return <section className="tc-commercial tc-challenges-block" aria-labelledby="tc-challenges-heading">
    <div className="tc-container tc-challenges">
      <div className="tc-challenges-title">
        <span className="tc-section-kicker">START WITH A REAL BUSINESS PROBLEM</span>
        <h3 id="tc-challenges-heading">What's slowing<br/><span>your work down?</span></h3>
        <div className="tc-heading-underline"/>
        <p className="tc-challenges-help">You don't need to know which software or service you need. Choose the situation closest to yours to see a possible first step.</p>
      </div>
      <div className="tc-challenges-right">
        <div className="tc-challenges-list" role="group" aria-label="Select a business challenge">
          {challenges.map((item,index)=><button
            key={item.id} type="button"
            className={'tc-challenge tc-challenge-option'+(selected===index?' is-selected':'')}
            aria-pressed={selected===index}
            onClick={()=>setSelected(index)}>
            <CheckCircle2 size={20} aria-hidden="true"/>
            <span><strong>{item.title}</strong><span className="tc-challenge-description">{item.description}</span></span>
            <ArrowRight className="tc-challenge-arrow" size={16} aria-hidden="true"/>
          </button>)}
        </div>
        <div className="tc-challenge-response" aria-live="polite" aria-atomic="true">
          <span className="tc-challenge-response-kicker">A PRACTICAL WAY TO BEGIN</span>
          <p>{challenge.firstStep}</p>
          <div className="tc-challenge-output"><strong>POSSIBLE FIRST DELIVERABLE</strong><span>{challenge.output}</span></div>
          <div className="tc-challenge-cta-row">
            <Link to={'/book?topic='+challenge.id} className="tc-challenge-cta">Book a call about this <ArrowUpRight size={16}/></Link>
            <Link to="/services" className="tc-challenge-service-link">Explore services <ArrowRight size={14}/></Link>
          </div>
          <small>Illustrative approach; exact scope and deliverables are agreed after discussing your needs.</small>
        </div>
      </div>
    </div>
  </section>;
}


export function CommercialCollaboration(){
  return <section className="tc-commercial tc-collaboration" id="work-together" aria-labelledby="tc-collaboration-heading">
    <div className="tc-container">
      <div className="tc-section-heading">
        <span className="tc-section-kicker">TWO WAYS TO WORK TOGETHER</span>
        <h2 id="tc-collaboration-heading">Practical support, built around your work.</h2>
        <p>You do not need to know which AI tool or service to ask for. Choose the kind of help you need and we can define the next step together.</p>
      </div>
      <div className="tc-collaboration-grid">
        <article className="tc-collaboration-card">
          <div className="tc-collaboration-tag"><Globe2 size={17}/> FOR INDIVIDUALS</div>
          <h3>1:1 Work & AI Support</h3>
          <p>Get hands-on guidance to organize your day, use AI with your actual tasks and simplify repetitive work.</p>
          <ul>
            <li><CheckCircle2 size={17}/> Work through your own emails, documents or workflows</li>
            <li><CheckCircle2 size={17}/> Learn useful methods and tools step by step</li>
            <li><CheckCircle2 size={17}/> Leave with a practical process you can use</li>
          </ul>
          <span className="tc-collaboration-output">POSSIBLE STARTING POINT: A WORKFLOW REVIEW & GUIDED SESSION</span>
          <Link to="/contact?topic=individual">Discuss 1:1 Support <ArrowUpRight size={17}/></Link>
        </article>
        <article className="tc-collaboration-card tc-collaboration-card-business">
          <div className="tc-collaboration-tag"><Network size={17}/> FOR BUSINESSES</div>
          <h3>Operations & Digital Projects</h3>
          <p>Improve the way people, tasks and systems work together, from project coordination to carefully scoped automation.</p>
          <ul>
            <li><CheckCircle2 size={17}/> Clarify processes, responsibilities and bottlenecks</li>
            <li><CheckCircle2 size={17}/> Coordinate projects, vendors and follow-ups</li>
            <li><CheckCircle2 size={17}/> Plan or implement useful digital improvements</li>
          </ul>
          <span className="tc-collaboration-output">POSSIBLE STARTING POINT: A PROCESS MAP & PRIORITY PLAN</span>
          <Link to="/contact?topic=projects">Discuss a Business Project <ArrowUpRight size={17}/></Link>
        </article>
      </div>
      <p className="tc-collaboration-disclaimer">Examples of how an engagement could begin. Activities, scope, delivery and any fees are agreed individually after an introductory discussion.</p>
    </div>
  </section>;
}

export function CommercialServices(){
  return <section className="tc-commercial tc-services-block" aria-label="Services overview">
    <div className="tc-container tc-services">
      <div className="tc-section-heading"><span className="tc-section-kicker">BUSINESS PROBLEMS → CLEAR DELIVERABLES</span><h3>Where I can help with projects and operations</h3><p>Four practical areas of support for teams and businesses. Every project begins by checking the actual need and defining an achievable first deliverable.</p></div>
      <div className="tc-services-grid">{serviceSummaries.map(item=>{
        const Icon=item.icon;
        return <article className="tc-service" key={item.number}>
          <div className={'tc-service-art tc-service-art-'+item.theme} aria-hidden="true">
            <img className="tc-service-art-image" src={item.image} alt="" loading="lazy" decoding="async" onError={event=>{if(!event.currentTarget.src.endsWith(item.fallback))event.currentTarget.src=item.fallback;}}/><div className="tc-service-art-grid"/><div className="tc-service-art-ring"/><Icon size={49} strokeWidth={1.2}/><span>{item.number} / SERVICE AREA</span>
          </div>
          <div className="tc-service-body"><span className="tc-service-icon"><Icon size={20}/></span><h4>{item.title}</h4><p>{item.description}</p><div className="tc-service-value"><small>COMMON PROBLEM</small><strong>{item.problem}</strong><small>STARTING DELIVERABLE</small><strong>{item.deliverable}</strong></div><Link to={"/contact?topic="+item.topic} aria-label={"Discuss "+item.title}>Discuss This Challenge <ArrowRight size={16}/></Link></div>
        </article>;
      })}</div>
      <p className="tc-services-note">Examples describe possible starting deliverables, not guaranteed results. Every engagement begins with understanding the problem and agreeing on a realistic scope. <Link to="/services">Explore how I can help <ArrowUpRight size={14}/></Link> or review selected projects below.</p>
    </div>
  </section>;
}

export function CommercialApproach(){
  return <section className="tc-approach" aria-labelledby="tc-approach-title">
    <div className="tc-container">
      <div className="tc-section-heading"><span className="tc-section-kicker">HOW WE MOVE FORWARD</span><h2 id="tc-approach-title">My Approach</h2><p>A straightforward process that starts with the business problem, not a tool or a technology.</p></div>
      <div className="tc-approach-grid">{steps.map((step,index)=>{
        const Icon=step.icon;
        return <div className="tc-step" key={step.number}>
          <span className="tc-step-icon"><Icon size={29} strokeWidth={1.7}/></span>
          <div><small>STEP {step.number}</small><h3>{step.title}</h3><p>{step.description}</p></div>
          {index<steps.length-1&&<ArrowRight className="tc-step-arrow" size={20} aria-hidden="true"/>}
        </div>;
      })}</div>
    </div>
  </section>;
}

export function CommercialFAQ(){
  return <section className="tc-faq" aria-labelledby="tc-faq-title">
    <div className="tc-container">
      <div className="tc-section-heading"><span className="tc-section-kicker">BEFORE WE START</span><h2 id="tc-faq-title">Frequently Asked Questions</h2><p>Clear answers about the type of support available and how a project can begin.</p></div>
      <div className="tc-faq-list">{questions.map((item,index)=><details className="tc-faq-item" key={item.q} open={index===0}>
        <summary><strong>{item.q}</strong><ChevronDown size={20}/></summary>
        <p>{item.a}</p>
      </details>)}</div>
    </div>
  </section>;
}

export function CommercialCTA(){
  return <section className="tc-faq tc-cta-block" aria-label="Discuss your business needs">
    <div className="tc-container"><div className="tc-cta">
        <div className="tc-cta-text"><span>LET'S FIND A PRACTICAL NEXT STEP</span><h2>Ready to Make<br/>Work Easier?</h2><p>Tell me what you need help with: a daily task, a project, a difficult process or a digital tool. You do not need to know the solution yet.</p></div>
        <div className="tc-cta-actions">
          <Link className="tc-button tc-button-light" to="/book"><CalendarDays size={17}/> Start a Conversation <ArrowUpRight size={17}/></Link>
          <Link className="tc-cta-link" to="/contact"><MessageSquareText size={17}/> Prefer to send a message? <ArrowRight size={17}/></Link>
        </div>
      </div>
    </div>
  </section>;
}
