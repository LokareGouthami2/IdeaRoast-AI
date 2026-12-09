export const experts = [
  ['Investor','Maya','Revenue & unit economics','chart','pink'],
  ['Founder','Leo','Execution & operations','rocket','yellow'],
  ['Product Manager','Priya','Product-market fit','layout','lavender'],
  ['CTO','Jules','Technology & feasibility','code','blue'],
  ['Growth Strategist','Amara','Distribution & retention','trend','green'],
  ['Customer','Sam','Pain points & adoption','user','peach'],
]
export const fields = [
  ['name','Startup name','e.g. CaffeineCopter',true],
  ['pitch','One-line description','What are you building, in one sentence?',true],
  ['problem','Problem','What pain are you solving?',true],
  ['solution','Proposed solution','How will it work?',true],
  ['customers','Target customers','Who feels the problem most?',true],
  ['model','Business model','How might you make money?'],
  ['competitors','Existing competitors','What do customers use today?'],
  ['stage','Development stage','e.g. Idea, prototype, launched'],
  ['budget','Available budget','Include currency if known'],
  ['skills','Founder skills','What can your team do today?'],
  ['market','Target market or country','Where will you start?'],
  ['context','Additional context','What else should the panel know?'],
]
export const modes=['Friendly Roast','Savage Roast','Investor Mode']
export const depths=['Quick Roast','Deep Validation']
export const sections = ['Executive summary','Startup idea overview','Problem analysis','Solution analysis','Target audience','Customer pain points','Market opportunity','Competitor analysis','Unique value proposition','Product-market fit assessment','Business model','Revenue streams','Pricing strategy','Cost structure','Financial assumptions','Technical feasibility','Recommended technology stack','MVP feature list','Product roadmap','Marketing strategy','Customer acquisition','Scalability assessment','SWOT analysis','Risk assessment','Legal and compliance considerations','Investor perspective','Customer validation experiments','30-, 60- and 90-day execution plan','Final verdict and recommendations']
export const sample = {name:'CaffeineCopter',pitch:'Coffee delivered by drone to busy office parks.',problem:'Office workers lose time leaving campus for good coffee.',solution:'Deliver preordered coffee to a designated outdoor pickup station by drone.',customers:'Office workers in suburban business parks',model:'Per-order margin and employer-sponsored coffee credits',competitors:'Office cafés, delivery apps and communal coffee machines',stage:'Idea',budget:'₹25,000 for discovery',skills:'Operations and web development',market:'Bengaluru, India',context:'Fictional sample. No pilots or sales have been conducted.'}
export const verdicts=['Proceed to validation','Promising but needs improvement','Pivot recommended','High-risk concept','Insufficient information']
export const criteria=['Financial viability','Execution feasibility','Product-market fit','Technical feasibility','Distribution','Customer value']

export function demoAnalysis(idea, mode, depth) {
  const fictional=idea.name.toLowerCase()==='caffeinecopter'
  const rows=[
    ['There’s a buyer hypothesis here.','A defined audience gives you somewhere to test willingness to pay.', fictional?'Flight operations could swallow the coffee margin.':'Contribution margin is unverified.','What remains after fulfillment, refunds and support?','Model one sale and test payment before adding fixed costs.','High',fictional?38:48],
    ['I’d run this manually first.','A pilot can expose where delivery breaks.',fictional?'Weather and handoffs make reliability hard.':'The operating workflow has yet to be proven.','Who handles the first failed order?','Run a small concierge pilot and record every exception.','High',fictional?45:53],
    ['The workflow matters more than the feature list.','The proposal connects a problem to a specific audience.','The frequency and urgency of the pain are unverified.','When did a customer last experience this problem?','Test a one-job MVP and watch how customers use it.','Medium',58],
    ['Prove the risky dependency first.','Manual operations can validate requirements before automation.',fictional?'Airspace, safety and payload constraints may block the approach.':'Integration effort and reliability are uncertain.','What external dependency could stop the MVP?','Prototype the hardest dependency separately and define a fallback.','High',fictional?31:51],
    ['Start with one channel you can measure.','A narrow first segment makes acquisition experiments practical.','Repeat acquisition and retention remain unproven.','Where does this audience already gather?','Recruit from one relevant community or partner and track repeat use.','Medium',55],
    ['I’ll try it if it beats my current workaround.','A focused solution is easier to understand than a feature bundle.','Switching may cost more effort than the benefit is worth.','Why would I switch the next time I have this problem?','Observe five prospects using their current workaround.','Medium',52],
  ]
  const reviews=rows.map(([first,strong,weak,question,improvement,risk,score],i)=>({
    first:mode==='Savage Roast'?['The spreadsheet would like a word.','The pitch is doing more work than the pilot.','Your feature list has applied for its own postcode.','The dependency diagram just raised its hand.','Hope is a very expensive acquisition channel.','My current workaround didn’t ask for a pitch deck.'][i]+' '+first:mode==='Investor Mode'?criteria[i]+' review. '+first:first,
    strong,weak,question,improvement,risk,score,explanation:criteria[i]+' is scored on specificity, feasibility and available evidence. The sample assumes demand and execution have yet to be verified.'
  }))
  const priorities=[reviews[5].improvement,reviews[0].improvement,reviews[1].improvement]
  const revised=fictional?{pitch:'Scheduled coffee drops at one office park using an existing ground-delivery partner.',model:'Prepaid employer pilot with a fixed per-drop service fee.',mvp:'One pickup point, one café partner, a limited menu and a preorder form.'}:{pitch:idea.pitch+' Start with a manual pilot for '+idea.customers+'.',model:idea.model||'Test a paid pilot before choosing a recurring pricing model.',mvp:'One onboarding path, manual fulfillment and a direct feedback loop.'}
  const verdict=fictional?verdicts[2]:verdicts[4]
  const summary=fictional?'Test the office coffee demand with a ground-delivery pilot before investing in aircraft or flight operations.':'Treat this as a starting hypothesis. A paid pilot and customer interviews can establish whether the problem justifies further investment.'
  return {reviews, normalized:idea.pitch, debates:[
    {from:0,to:3,issue:'Cost versus technical scope',challenge:reviews[0].weak,resolution:fictional?'Test ground delivery first. Drone economics remain unresolved.':'Use manual fulfillment to measure costs before deciding which steps to automate.'},
    {from:4,to:5,issue:'Reach versus willingness to switch',challenge:reviews[5].question,resolution:'Recruit from one channel and measure switching and repeat use as separate outcomes.'}
  ],verdict,summary,uncertainties:['Willingness to pay','Repeat use','Cost per completed transaction'], priorities,revised,
  report:[summary,idea.pitch,idea.problem,idea.solution,idea.customers,'Interview prospects about the last occurrence, frequency and current workaround.','Size the reachable first segment with primary research. Market size is unverified.',idea.competitors||'Identify direct rivals and the existing workaround.','Test which proposed benefit customers value enough to switch for.','Measure activation, repeat use and referral in a focused cohort.',idea.model||'Compare a paid pilot and a transaction-based offer.','Test a single revenue stream before adding secondary streams.','Ask for a paid commitment at two defensible price points.','Track labor, tooling, support, fulfillment and refunds.','Build low, base and high scenarios after collecting pilot data.',reviews[3].weak,'Use a hosted form and spreadsheet for the pilot. Add a web application and relational database once the workflow stabilizes.',revised.mvp,'Discovery, concierge pilot, then automate the verified bottleneck.','Use one message focused on the customer’s current pain.','Test one partner or community and record cost per qualified prospect.','Measure the capacity and failure rate of the manual workflow.','Strength: focused audience. Weakness: unverified economics. Opportunity: narrow pilot. Threat: existing alternatives.',reviews.map(r=>r.weak).join(' '),fictional?'Confirm local aviation, food handling and liability requirements before any flight or delivery.':'Check applicable privacy, consumer protection and industry rules before the pilot.',reviews[0].improvement,priorities.join(' '),'30 days: interviews and paid commitments. 60 days: run the pilot. 90 days: review margin, repeat use and next investment.',verdict+'. '+summary],
  depth,provenance:'Sample reasoning. Submitted fields are user-provided. Market and financial claims require independent verification.'}
}
