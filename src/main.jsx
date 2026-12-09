import React,{useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowRight, ArrowUpRight, ArrowLeft, BarChart3, Check, ChevronDown, CirclePlay, Code2, Copy, Download, Flame, FolderOpen, Lightbulb, Menu, Moon, PanelTop, Rocket, Sparkles, Sun, TrendingUp, User, Users, X} from 'lucide-react'
import {experts,fields,modes,depths,sections,sample,criteria,demoAnalysis,verdicts} from './domain.js'
import './style.css'

const art=(name)=>'/assets/illustrations/'+name+'.webp'
const iconMap={chart:BarChart3,rocket:Rocket,layout:PanelTop,code:Code2,trend:TrendingUp,user:User}
const storage='idearoast-workspace-v1'
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
const empty={idea:{},mode:modes[0],depth:depths[0],parent:null,version:1}
const example={...empty,id:'example',idea:sample,result:{...demoAnalysis(sample,modes[0],depths[0]),demo:true},checks:[],feedback:{}}
const descriptions=['Show me the margin, the buyer and the cost of landing one sale.','I want to know what breaks on day one and who will fix it.','What is the smallest thing that solves a real user problem?','Show me the hard dependency and the fallback when it fails.','How will the first ten customers find you, and why will they stay?','What makes this worth switching from what I already use?']
const route=()=>location.hash.slice(1)||'/'
function go(path){location.hash=path}
function Brand(){return <a className="brand" href="#/" aria-label="IdeaRoast AI home"><span className="brand-icon"><Flame size={25} fill="currentColor"/><Lightbulb size={11}/></span><span>IdeaRoast <b>AI</b></span></a>}
function Avatar({index,size=''}){return <img className={'avatar '+size} src={art('expert-'+index)} alt=""/>}
function Button({children,onClick,secondary=false,type='button',disabled=false}){return <button type={type} disabled={disabled} onClick={onClick} className={'button '+(secondary?'secondary':'primary')}>{children}</button>}
function Scene({name,preview,className=''}){
  const [shown,setShown]=useState(name)
  useEffect(()=>{
    if(preview){const image=new Image();image.src=art(preview)}
  },[preview])
  return <div className={'scene '+className}>
    {shown!==name&&<img className="scene-previous" src={art(shown)} alt=""/>}
    <img className={shown!==name?'scene-next':''} key={name} src={art(name)} alt="Illustrated founders and reviewers in the startup studio" onAnimationEnd={()=>setShown(name)} onLoad={()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)setShown(name)}}/>
  </div>
}

function Landing({start}) {
  const [active,setActive]=useState(null)
  return <>
    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow pill"><Flame size={15}/> THE STARTUP VALIDATION STUDIO</div>
          <h1>Your idea sounds great.<br/><em>Until six experts hear it.</em></h1>
          <p>Get your startup idea challenged, tested and improved by six specialized AI experts before you spend months building something nobody wants.</p>
          <div className="actions"><Button onClick={start}>Roast My Idea <ArrowRight size={19}/></Button><Button secondary onClick={()=>go('/example')}><CirclePlay size={19}/> Watch a Demo</Button></div>
          <div className="signature"><span/> Built by Ananta Bodha Tech</div>
        </div>
        <div className="hero-art">
          <Scene name="hero" preview="brainstorm"/>
          <div className="art-label"><span/> INSIDE THE ROAST ROOM</div>
          <div className="stamp"><Flame size={19} fill="currentColor"/><span>ROAST<br/>BEFORE<br/>YOU BUILD</span></div>
        </div>
      </section>
      <div className="ticker"><span>SIX EXPERTS. ONE IDEA. ZERO SUGARCOATING.</span><Sparkles/><span>GREAT IDEAS SURVIVE THE ROAST.</span><Sparkles/><span>BETTER FEEDBACK. STRONGER STARTUPS.</span></div>
      <section className="panel-section wrap" id="experts">
        <span className="eyebrow section-label"><Users size={16}/> THE PANEL</span>
        <div className="section-heading"><h2>Meet your <em>roast panel.</em></h2><p>Six perspectives on the assumptions that could make or break your startup.</p></div>
        <div className="expert-grid">{experts.map(([role,name,focus,key,color],i)=>{const Icon=iconMap[key];return <button key={role} className={'expert-card '+color+(active===i?' chosen':'')} aria-expanded={active===i} onClick={()=>setActive(active===i?null:i)}><Avatar index={i} size="large"/><Icon className="corner" size={19}/><strong>The {role}</strong><small>{focus}</small>{active===i&&<p>{name} · {descriptions[i]}</p>}</button>})}</div>
      </section>
      <section className="process" id="process"><div className="wrap"><span className="eyebrow section-label"><Flame size={16}/> HOW IT WORKS</span><h2>From pitch to <em>next steps.</em></h2><div className="process-grid">{[['Pitch the idea','Describe the problem, your solution and who will use it.'],['Face the panel','Six experts assess the pitch and challenge each other’s findings.'],['Build a better version','Get a verdict, a 29-section report and a revised pitch you can test again.']].map(([title,description],i)=><article key={title}><span>0{i+1}</span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
      <section className="wrap example-section"><Scene name="pitch"/><div><span className="eyebrow section-label">FICTIONAL EXAMPLE</span><h2>Meet <em>CaffeineCopter.</em></h2><p>Coffee delivery by drone sounded great on paper. See what the panel thought and which smaller experiment came out of the debate.</p><dl><dt>Before</dt><dd>{sample.pitch}</dd><dt>After</dt><dd>{example.result.revised.pitch}</dd></dl><Button secondary onClick={()=>go('/example')}>Open sample report <ArrowUpRight size={18}/></Button></div></section>
      <section className="wrap faq"><h2>Frequently asked <em>questions.</em></h2>{[['Is the verdict proof my startup will succeed?','The verdict is an AI assessment. Use the recommended experiments to gather independent evidence.'],['Can I use it without an API key?','Yes. Demo mode uses labeled sample responses and supports the full report workflow.'],['Who can see my idea?','Your drafts and reports are stored in this browser. If you choose to share a summary, anyone with its link can read that summary.'],['What changes between Quick and Deep?','Live Quick Roast uses one consolidated model call. Live Deep Validation evaluates each expert separately before synthesizing the debate and report.']].map(([q,a])=><details key={q}><summary>{q}<ChevronDown size={18}/></summary><p>{a}</p></details>)}</section>
      <section className="final-cta"><h2>Great ideas survive the roast.</h2><Button onClick={start}>Roast My Idea <ArrowRight size={19}/></Button></section>
    </main>
  </>
}

function Form({draft,setDraft,onRun,running,live}){
  const [step,setStep]=useState(0)
  const update=(key,value)=>setDraft({...draft,idea:{...draft.idea,[key]:value}})
  const valid=fields.filter(row=>row[3]).every(([key])=>draft.idea[key]?.trim().length>=2)
  return <main className="wrap inner">
    <button className="text-button" onClick={()=>go('/')}><ArrowLeft size={16}/> Back to home</button>
    <div className="form-layout">
      <div className="form-content">
        <span className="eyebrow section-label">THE IDEA SUBMISSION</span><h1>What are you <em>building?</em></h1>
        <p>Give the panel a clear picture of the problem and your plan.</p>
        <div className="step-tabs"><button className={step===0?'current':''} onClick={()=>setStep(0)}>1. Your idea</button><button className={step===1?'current':''} disabled={!valid} onClick={()=>setStep(1)}>2. Evaluation settings</button></div>
        <form onSubmit={e=>{e.preventDefault();if(step===0)setStep(1);else onRun(draft)}}>
          {step===0?<><div className="form-fields">{fields.slice(0,5).map(([key,label,placeholder,required])=><label key={key}>{label}{required&&' *'}{key==='name'?<input required minLength={2} maxLength={1600} value={draft.idea[key]||''} placeholder={placeholder} onChange={e=>update(key,e.target.value)}/>:<textarea rows={2} required minLength={2} maxLength={1600} value={draft.idea[key]||''} placeholder={placeholder} onChange={e=>update(key,e.target.value)}/>}</label>)}</div>
          <details className="optional"><summary>Additional context <small>Optional</small><ChevronDown size={16}/></summary><div className="form-fields">{fields.slice(5).map(([key,label,placeholder])=><label key={key}>{label}<input maxLength={1600} placeholder={placeholder} value={draft.idea[key]||''} onChange={e=>update(key,e.target.value)}/></label>)}</div></details>
          <div className="actions"><Button type="submit">Continue <ArrowRight size={18}/></Button><Button secondary onClick={()=>setDraft({...draft,idea:sample})}>Load fictional sample</Button></div></>:<>
          <fieldset><legend>Choose a tone</legend>{modes.map((mode,i)=><label className="choice" key={mode}><input type="radio" name="mode" checked={draft.mode===mode} onChange={()=>setDraft({...draft,mode})}/><span><strong>{mode}</strong><small>{['Constructive and beginner-friendly.','Witty and tough on the business concept.','Professional and evidence-driven.'][i]}</small></span></label>)}</fieldset>
          <fieldset><legend>Choose the depth</legend>{depths.map((depth,i)=><label className="choice" key={depth}><input type="radio" name="depth" checked={draft.depth===depth} onChange={()=>setDraft({...draft,depth})}/><span><strong>{depth}</strong><small>{['A consolidated review from the six experts.','Independent reviews followed by a synthesis in live mode.'][i]}</small></span></label>)}</fieldset>
          <div className="actions"><Button type="submit" disabled={running||!valid}>Enter the roast room <ArrowRight size={18}/></Button><Button secondary onClick={()=>setStep(0)}>Back</Button></div></>}
        </form>
      </div>
      <aside><Scene name="brainstorm" preview="pitch"/><div className="side-note"><strong>{live?'Live evaluation':'Demo mode'}</strong><p>{live?'Your pitch is sent to the configured AI provider when you submit.':'Sample responses are used for this evaluation.'}</p><small>Your draft saves automatically in this browser.</small></div></aside>
    </div>
  </main>
}

function Review({index,item,onFeedback,feedback}){
  return <article className="review">
    <div className="review-top"><Avatar index={index}/><div><h3>The {experts[index][0]}</h3><small>{criteria[index]}</small></div><div className="score">{item.score}<small>/ 100</small></div></div>
    <blockquote>{item.first}</blockquote>
    <dl>{[['Strongest aspect','strong'],['Biggest weakness','weak'],['Critical question','question'],['Suggested improvement','improvement'],['Risk level','risk'],['Score explanation','explanation']].map(([label,key])=><React.Fragment key={key}><dt>{label}</dt><dd>{item[key]}</dd></React.Fragment>)}</dl>
    {onFeedback&&<div className="feedback"><small>Was this useful?</small><button aria-pressed={feedback==='yes'} onClick={()=>onFeedback('yes')}>Yes</button><button aria-pressed={feedback==='no'} onClick={()=>onFeedback('no')}>No</button></div>}
  </article>
}
function Room({job,run}){
  const reviews=job.reviews||{}
  const [selected,setSelected]=useState(null)
  const available=Object.keys(reviews)
  const active=selected??job.latest??null
  return <main className="wrap inner"><span className="eyebrow section-label">THE ROAST ROOM{job.demo?' · DEMO MODE':''}</span><h1>{job.draft.idea.name}</h1><p>{job.draft.idea.pitch}</p>
    <div className="room-grid"><div><Scene name={['Questioning','Debating'].includes(job.stage)?'debate':available.length?'roast':'pitch'} preview={job.stage==='Debating'?'approval':'roast'}/><div className="panel-strip">{experts.map(([role],i)=><button key={role} disabled={!reviews[i]} className={active===i?'chosen':''} onClick={()=>setSelected(i)}><Avatar index={i}/><strong>{role}</strong><small>{reviews[i]?'Completed':job.error?'Interrupted':job.stage==='Waiting'?'Waiting':'Analyzing'}</small></button>)}</div></div>
    <div aria-live="polite"><span className="status">{job.error?'Interrupted':job.stage}</span>{job.error?<><p className="error" role="alert">{job.error}</p><div className="actions"><Button onClick={()=>run(job.draft)}>Retry</Button><Button secondary onClick={()=>go('/submit')}>Edit draft</Button></div></>:active!==null?<Review index={active} item={reviews[active]}/>:<p>The panel will appear here as reviews become available.</p>}</div></div>
  </main>
}

async function api(path,options){
  const res=await fetch('/api/'+path,options)
  const data=await res.json()
  if(!res.ok) throw new Error(typeof data.error==='string'?data.error:'The request could not be completed.')
  return data
}
const post=(data)=>({method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
function Report({entry,onUpdate,revise,live,persistentShares}){
  const [tab,setTab]=useState('Verdict')
  const [selected,setSelected]=useState(0)
  const [message,setMessage]=useState('')
  const [busy,setBusy]=useState(false)
  const [notice,setNotice]=useState('')
  const [link,setLink]=useState('')
  const [answers,setAnswers]=useState({})
  const {idea,result}=entry
  const score=Math.round(result.reviews.reduce((sum,r)=>sum+r.score,0)/6)
  const positive=verdicts.slice(0,2).includes(result.verdict)
  const updateFeedback=onUpdate?(value)=>onUpdate({...entry,feedback:{...entry.feedback,[selected]:value}}):null
  async function expertAction(question){
    setBusy(true);setNotice('')
    try{
      if(entry.id==='example'||(entry.result.demo&&live)){
        if(question){setAnswers(a=>({...a,[selected]:'Sample follow-up: '+result.reviews[selected].improvement}));setMessage('')}
        else setNotice('Sample reviews use fixed criteria and responses.')
        return
      }
      const data=await api('expert',post({idea,mode:entry.mode,depth:entry.depth,index:selected,question}))
      if(question){setAnswers(a=>({...a,[selected]:data.answer}));setMessage('')}
      else if(onUpdate){
        const reviews=result.reviews.map((r,i)=>i===selected?data:r)
        onUpdate({...entry,result:{...result,reviews}})
        setNotice('Expert review updated. The original synthesis and verdict are retained.')
      }
    }catch(error){setNotice(error.message)}finally{setBusy(false)}
  }
  async function action(kind){
    setNotice('')
    try{
      if(kind==='print'){window.print();return}
      if(kind==='pdf'){const {downloadReport}=await import('./pdf.js');downloadReport(idea,result);return}
      if(kind==='copy'){
        await navigator.clipboard.writeText(idea.name+' — '+(result.demo?'Sample validation report':'Validation report')+'\n'+sections.map((s,i)=>(i+1)+'. '+s+'\n'+result.report[i]).join('\n\n'))
        setNotice('Report copied.')
      }else{
        const {id}=await api('share',post({name:idea.name,verdict:result.verdict,summary:result.summary,demo:result.demo}))
        const url=new URL(location.href)
        url.hash='/share/'+id
        setLink(url.href)
        setNotice('Summary link created. Anyone with the link and access to this instance can read it.'+(!persistentShares?' This link expires on a server restart.':''))
      }
    }catch(error){setNotice(error.message)}
  }
  const tabs=['Verdict','Expert reviews','Debate','Validation report','Before & After']
  return <main className="wrap inner report">
    <button className="text-button no-print" onClick={()=>go('/ideas')}><ArrowLeft size={16}/> My Ideas</button>
    <div className="report-header no-print"><div><span className="eyebrow section-label">{entry.id==='example'?'FICTIONAL EXAMPLE':result.demo?'DEMO MODE · SAMPLE RESPONSES':'COMPLETED EVALUATION'}</span><h1>{idea.name}</h1><p>{idea.pitch}</p></div><div className="actions"><Button secondary onClick={()=>action('pdf')}><Download size={17}/> Download PDF</Button><Button secondary onClick={()=>action('print')}>Print</Button></div></div>
    <div className="step-tabs no-print">{tabs.map(item=><button key={item} className={tab===item?'current':''} onClick={()=>{setTab(item);setNotice('')}}>{item}</button>)}</div>
    {notice&&<p className="status no-print" role="status">{notice}</p>}
    {tab==='Verdict'&&<div className="verdict-grid no-print"><div><span className="status">PANEL AVERAGE · {score}/100</span><h2>{result.verdict}</h2><p>{result.summary}</p><small>{result.demo?'Sample assessment.':'AI assessment.'} Commercial viability requires independent validation.</small><h3>Major uncertainties</h3><ul>{result.uncertainties.map((item,i)=><li key={i}>{item}</li>)}</ul><h3>Top three priorities</h3>{result.priorities.map((item,i)=><label className="priority" key={i}><input type="checkbox" checked={entry.checks?.includes(i)||false} disabled={!onUpdate} onChange={e=>onUpdate({...entry,checks:e.target.checked?[...(entry.checks||[]),i]:(entry.checks||[]).filter(n=>n!==i)})}/>{item}</label>)}<p><strong>Recommended next action</strong> {result.priorities[0]}</p><p className="provenance">{result.provenance}</p></div><Scene name={positive?score>=75?'celebration':'approval':'debate'} preview={positive?'celebration':'brainstorm'}/></div>}
    {tab==='Expert reviews'&&<div className="room-grid no-print"><div className="panel-strip vertical">{experts.map(([role],i)=><button key={role} className={selected===i?'chosen':''} onClick={()=>{setSelected(i);setNotice('')}}><Avatar index={i}/><strong>{role}</strong><small>{result.reviews[i].score}/100</small></button>)}</div><div><Review index={selected} item={result.reviews[selected]} onFeedback={updateFeedback} feedback={entry.feedback?.[selected]}/><form className="follow" onSubmit={e=>{e.preventDefault();expertAction(message.trim())}}><label>Follow-up or answer their critical question<textarea required value={message} maxLength={1600} onChange={e=>setMessage(e.target.value)}/></label><div className="actions"><Button type="submit" disabled={busy||!message.trim()}>{busy?'Request in progress':'Ask this expert'}</Button>{onUpdate&&<Button secondary disabled={busy} onClick={()=>expertAction()}>Regenerate review</Button>}</div></form>{answers[selected]&&<p className="reply">{answers[selected]}</p>}</div></div>}
    {tab==='Debate'&&<div className="verdict-grid no-print"><div><h2>Inside the debate.</h2><p>{result.normalized}</p>{result.debates.map((d,i)=><article className="debate-card" key={i}><small>{experts[d.from][0]} ↔ {experts[d.to][0]}</small><h3>{d.issue}</h3><p>{d.challenge}</p><p><strong>Panel response</strong> {d.resolution}</p></article>)}</div><Scene name="debate"/></div>}
    {tab==='Validation report'&&<div className="no-print"><div className="actions report-actions"><Button secondary onClick={()=>action('copy')}><Copy size={17}/> Copy report</Button><Button secondary onClick={()=>action('share')}><ArrowUpRight size={17}/> Create summary link</Button></div>{link&&<label>Share link<input readOnly value={link} onFocus={e=>e.target.select()}/></label>}{sections.map((name,i)=><details className="report-section" key={name}><summary><span>{String(i+1).padStart(2,'0')}</span>{name}<ChevronDown size={17}/></summary><p>{result.report[i]}</p></details>)}</div>}
    {tab==='Before & After'&&<div className="evolution no-print"><article><span className="eyebrow section-label">BEFORE</span><h2>Original idea</h2><p>{idea.pitch}</p><h3>Weaknesses discovered</h3><ul>{result.reviews.map((r,i)=><li key={i}>{r.weak}</li>)}</ul></article><article><span className="eyebrow section-label">AFTER</span><h2>Revised idea</h2><p>{result.revised.pitch}</p><dl><dt>Updated business model</dt><dd>{result.revised.model}</dd><dt>Improved MVP scope</dt><dd>{result.revised.mvp}</dd><dt>Remaining risks</dt><dd>{result.uncertainties.join(' · ')}</dd></dl><h3>Expert recommendations</h3><ul>{result.priorities.map((item,i)=><li key={i}>{item}</li>)}</ul><Button onClick={()=>revise(entry)}>Edit and evaluate revision <ArrowRight size={18}/></Button></article></div>}
    <div className="print-only"><h1>{idea.name}</h1><p>{result.demo?'Sample validation report':'IdeaRoast AI validation report'}</p><p>{result.verdict} · {score}/100</p><p>{result.provenance}</p>{sections.map((name,i)=><section key={name}><h2>{i+1}. {name}</h2><p>{result.report[i]}</p></section>)}</div>
  </main>
}

function Ideas({entries,draft,start}){
  const [ids,setIds]=useState(['',''])
  const pair=ids.map(id=>entries.find(e=>e.id===id))
  const comparable=pair.every(Boolean)&&pair[0].result.demo===pair[1].result.demo&&pair[0].depth===pair[1].depth&&pair[0].mode===pair[1].mode
  return <main className="wrap inner ideas"><span className="eyebrow section-label"><FolderOpen size={16}/> YOUR WORKSPACE</span><div className="section-heading"><h1>My <em>Ideas.</em></h1><Button onClick={start}>New idea <ArrowRight size={18}/></Button></div>
    <p>Drafts, reports, versions and priorities in this browser.</p>
    {draft.idea.name&&<article className="idea-row"><div><span className="status">DRAFT · VERSION {draft.version}</span><h3>{draft.idea.name}</h3><p>{draft.idea.pitch}</p></div><Button secondary onClick={()=>go('/submit')}>Resume draft <ArrowRight size={16}/></Button></article>}
    {entries.map(e=><article className="idea-row" key={e.id}><div><span className="status">VERSION {e.version} · {e.result.demo?'DEMO':'LIVE'}</span><h3>{e.idea.name}</h3><p>{e.result.verdict} · {3-(e.checks?.length||0)} pending priorities</p>{e.parent&&entries.some(item=>item.id===e.parent)&&<a href={'#/report/'+e.parent}>Previous version</a>}</div><Button secondary onClick={()=>go('/report/'+e.id)}>Open report <ArrowRight size={16}/></Button></article>)}
    {!entries.length&&!draft.idea.name&&<article className="empty"><Lightbulb size={26}/><h3>No saved ideas yet</h3><p>Start a roast or explore the fictional sample report.</p><Button secondary onClick={()=>go('/example')}>Open example</Button></article>}
    {entries.length>=2&&<section className="compare"><h2>Compare evaluations</h2><div className="actions">{ids.map((id,i)=><label key={i}>Evaluation {i+1}<select value={id} onChange={e=>setIds(ids.map((old,j)=>i===j?e.target.value:old))}><option value="">Select report</option>{entries.filter(e=>e.id!==ids[1-i]).map(e=><option value={e.id} key={e.id}>{e.idea.name} · v{e.version} · {e.mode}</option>)}</select></label>)}</div>{pair.every(Boolean)&&<><p>{comparable?'Scores use the same criteria and evaluation settings.':'Settings or sources differ. Compare the reasoning before interpreting score differences.'}</p><div className="table-wrap"><table><thead><tr><th>Criterion</th>{pair.map(e=><th key={e.id}>{e.idea.name} v{e.version}</th>)}</tr></thead><tbody>{criteria.map((c,i)=><tr key={c}><th>{c}</th>{pair.map(e=><td key={e.id}>{e.result.reviews[i].score}</td>)}</tr>)}</tbody></table></div></>}</section>}
  </main>
}
function Shared({id}){
  const [data,setData]=useState(null)
  const [error,setError]=useState('')
  useEffect(()=>{let current=true;api('share/'+encodeURIComponent(id)).then(result=>{if(current)setData(result)}).catch(e=>{if(current)setError(e.message)});return()=>{current=false}},[id])
  return <main className="wrap inner"><span className="eyebrow section-label">SHARED SUMMARY</span>{error?<p role="alert">{error}</p>:data?<><h1>{data.name}</h1><h2>{data.verdict}</h2><p>{data.summary}</p><small>{data.demo?'Sample assessment':'AI assessment'} · Independent validation is required.</small></>:<p role="status">Loading summary…</p>}</main>
}
function App(){
  const [path,setPath]=useState(route)
  const [theme,setTheme]=useState(()=>read('idearoast-theme','light'))
  const [entries,setEntries]=useState(()=>read(storage,[]))
  const [draft,setDraft]=useState(()=>read('idearoast-draft',empty))
  const [job,setJob]=useState(null)
  const [config,setConfig]=useState({live:false,persistentShares:false})
  const [menu,setMenu]=useState(false)
  useEffect(()=>{const navigate=()=>{setPath(route());setMenu(false);if(route().startsWith('/'))window.scrollTo(0,0)};window.addEventListener('hashchange',navigate);return()=>window.removeEventListener('hashchange',navigate)},[])
  useEffect(()=>{api('config').then(setConfig).catch(()=>{})},[])
  useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem('idearoast-theme',JSON.stringify(theme))},[theme])
  useEffect(()=>{localStorage.setItem(storage,JSON.stringify(entries))},[entries])
  useEffect(()=>{localStorage.setItem('idearoast-draft',JSON.stringify(draft))},[draft])
  useEffect(()=>{if(!path.startsWith('/'))requestAnimationFrame(()=>document.getElementById(path)?.scrollIntoView())},[path])
  const running=Boolean(job&&!job.error&&job.stage!=='Completed')
  const start=()=>{if(running){go('/room');return}go('/submit')}
  function revise(entry){
    setDraft({idea:{...entry.idea,pitch:entry.result.revised.pitch,model:entry.result.revised.model,solution:entry.result.revised.mvp},mode:entry.mode,depth:entry.depth,parent:entry.id,version:entry.version+1})
    go('/submit')
  }
  async function run(snapshot){
    if(running)return
    setJob({draft:snapshot,stage:'Waiting',reviews:{},demo:!config.live})
    go('/room')
    try{
      const response=await fetch('/api/evaluate',post(snapshot))
      if(!response.ok)throw Error((await response.json()).error||'Unable to start evaluation.')
      const reader=response.body.pipeThrough(new TextDecoderStream()).getReader()
      let buffer='',result
      while(true){
        const {value,done}=await reader.read()
        if(done)break
        buffer+=value
        const lines=buffer.split('\n')
        buffer=lines.pop()
        for(const line of lines){
          const {type,data}=JSON.parse(line)
          if(type==='error')throw Error(data)
          if(type==='stage')setJob(j=>({...j,stage:data}))
          if(type==='review')setJob(j=>({...j,latest:data.index,reviews:{...j.reviews,[data.index]:data.item}}))
          if(type==='result')result=data
        }
      }
      if(!result)throw Error('The evaluation ended before the report was ready. Please retry.')
      const id=crypto.randomUUID()
      setEntries(e=>[{...snapshot,result,id,checks:[],feedback:{}},...e])
      setDraft(empty)
      setJob(j=>({...j,stage:'Completed',id}))
      if(route()==='/room')go('/report/'+id)
    }catch(error){setJob(j=>({...j,error:error.message}))}
  }
  const entry=entries.find(e=>path==='/report/'+e.id)
  let page
  if(path==='/submit')page=<Form draft={draft} setDraft={setDraft} onRun={run} running={running} live={config.live}/>
  else if(path==='/ideas')page=<Ideas entries={entries} draft={draft} start={()=>{if(!running)setDraft(empty);start()}}/>
  else if(path==='/room')page=job?.id?<main className="wrap inner"><h1>Evaluation complete</h1><Button onClick={()=>go('/report/'+job.id)}>Open report <ArrowRight size={16}/></Button></main>:job?<Room job={job} run={run}/>:<main className="wrap inner"><h1>The roast room</h1><Button onClick={start}>Submit an idea</Button></main>
  else if(path==='/example'||entry)page=<Report key={entry?.id||'example'} entry={entry||example} revise={revise} live={config.live} persistentShares={config.persistentShares} onUpdate={entry?next=>setEntries(e=>e.map(p=>p.id===next.id?next:p)):null}/>
  else if(path.startsWith('/share/'))page=<Shared key={path} id={path.split('/')[2]}/>
  else if(path==='/'||!path.startsWith('/'))page=<Landing start={start}/>
  else page=<main className="wrap inner"><h1>Page unavailable</h1><Button onClick={()=>go('/')}>Back to home</Button></main>
  return <><header className="site-header no-print"><Brand/><nav className={menu?'open':''} aria-label="Main navigation"><a href="#process">How It Works</a><a href="#experts">Meet the Experts</a><a href="#/example">Example Roast</a><a href="#/ideas">My Ideas</a></nav><div className="nav-actions"><button className="icon-button" aria-label={theme==='dark'?'Use light theme':'Use dark theme'} onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?<Sun size={19}/>:<Moon size={19}/>}</button><Button onClick={start}>{running?'Resume Roast':'Start Roasting'} <ArrowUpRight size={17}/></Button><button className="icon-button menu-toggle" aria-label="Toggle menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div></header>{page}<footer className="no-print"><Brand/><span>IdeaRoast AI — Built by Ananta Bodha Tech.</span><a href="#/ideas">My Ideas <ArrowUpRight size={15}/></a></footer></>
}
createRoot(document.getElementById('root')).render(<App/>)
