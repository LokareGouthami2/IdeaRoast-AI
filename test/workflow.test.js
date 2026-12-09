import {test,before,after} from 'node:test'
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {sample,modes,depths,sections} from '../src/domain.js'
const port=3193
const url='http://127.0.0.1:'+port
let server
before(async()=>{
  server=spawn(process.execPath,['server.js'],{env:{...process.env,GEMINI_API_KEY:'',DATABASE_URL:'',PORT:String(port)},stdio:'ignore'})
  for(let i=0;i<50;i++){
    try{if((await fetch(url+'/api/config')).ok)return}catch{}
    await new Promise(resolve=>setTimeout(resolve,50))
  }
  throw Error('Test server did not start')
})
after(()=>server?.kill())
const post=(path,data)=>fetch(url+'/api/'+path,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)})
test('Missing configuration uses demo mode and input is validated',async()=>{
  assert.equal((await (await fetch(url+'/api/config')).json()).live,false)
  assert.equal((await post('evaluate',{idea:{name:'a'},mode:modes[0],depth:depths[0]})).status,400)
})
test('Quick and Deep demo return six independent roles and a complete report',async()=>{
  for(const depth of depths){
    const response=await post('evaluate',{idea:sample,mode:modes[1],depth})
    const events=(await response.text()).trim().split('\n').map(JSON.parse)
    assert.equal(events[0].data,'Analyzing')
    assert.equal(events.filter(e=>e.type==='review').length,6)
    const result=events.at(-1).data
    assert.equal(result.demo,true)
    assert.equal(result.report.length,sections.length)
    assert.equal(new Set(result.reviews.map(r=>r.first)).size,6)
    assert.equal(result.verdict,'Pivot recommended')
    assert.ok(result.debates.length>0)
    assert.ok(result.revised.mvp)
  }
})
test('Expert follow-ups and regenerated opinions use the selected expert',async()=>{
  const draft={idea:sample,mode:modes[1],depth:depths[0]}
  const response=await post('expert',{...draft,index:3,question:'What should I test first?'})
  assert.match((await response.json()).answer,/CTO/)
  assert.match((await (await post('expert',{...draft,index:3})).json()).weak,/Airspace/)
})
test('Sharing exposes a summary only after creation and ignores extra fields',async()=>{
  assert.equal((await fetch(url+'/api/share/uncreated')).status,404)
  const summary={name:sample.name,verdict:'Pivot recommended',summary:'Pilot ground delivery.',demo:true}
  const {id}=await (await post('share',{...summary,idea:sample})).json()
  assert.equal(id.length,32)
  assert.deepEqual(await (await fetch(url+'/api/share/'+id)).json(),summary)
})
