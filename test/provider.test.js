import {test,before,after} from 'node:test'
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {sample,modes,depths} from '../src/domain.js'

const port=3194
const url='http://127.0.0.1:'+port
let server
before(async()=>{
  server=spawn(process.execPath,['--import','./test/provider-fixture.mjs','server.js'],{env:{...process.env,GEMINI_API_KEY:'local-test-placeholder',DATABASE_URL:'',AI_DAILY_LIMIT:'40',PORT:String(port)},stdio:'ignore'})
  for(let i=0;i<50;i++){
    try{if((await fetch(url+'/api/config')).ok)return}catch{}
    await new Promise(resolve=>setTimeout(resolve,50))
  }
  throw Error('Test server did not start')
})
after(()=>server?.kill())
async function evaluate(depth,name=sample.name){
  const response=await fetch(url+'/api/evaluate',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({idea:{...sample,name},mode:modes[0],depth})})
  return (await response.text()).trim().split('\n').map(JSON.parse)
}
test('The provider contract returns Quick and staged Deep results',async()=>{
  const quick=await evaluate(depths[0])
  assert.equal(quick.at(-1).data.demo,false)
  const deep=await evaluate(depths[1])
  assert.equal(deep.filter(e=>e.type==='review').length,6)
  assert.deepEqual(deep.filter(e=>e.type==='stage').map(e=>e.data),['Analyzing','Questioning','Debating'])
  assert.equal(deep.at(-1).data.report.length,29)
})
test('Provider outages and invalid structured responses never become demo reports',async()=>{
  const outage=await evaluate(depths[0],'Provider unavailable')
  assert.match(outage.at(-1).data,/503/)
  assert.equal(outage.at(-1).type,'error')
  const invalid=await evaluate(depths[0],'Malformed output')
  assert.match(invalid.at(-1).data,/invalid structured report/)
  assert.equal(invalid.at(-1).type,'error')
})
