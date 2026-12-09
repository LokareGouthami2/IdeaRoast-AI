import {demoAnalysis,sample,modes,depths} from '../src/domain.js'

const mock=demoAnalysis(sample,modes[0],depths[1])
let jobs=0
globalThis.fetch=async(_url,options)=>{
  const {generationConfig,contents}=JSON.parse(options.body)
  const keys=Object.keys(generationConfig.responseJsonSchema.properties)
  const input=JSON.parse(contents[0].parts[0].text)
  if(input?.idea?.name==='Provider unavailable'||input?.name==='Provider unavailable'){
    return new Response('{}',{status:503})
  }
  let payload
  if(keys.includes('reviews'))payload=mock
  else if(keys.includes('report'))payload=mock
  else if(keys.includes('debates'))payload={debates:mock.debates}
  else if(keys.includes('normalized'))payload={normalized:mock.normalized}
  else payload=mock.reviews[jobs++%6]
  if(input?.idea?.name==='Malformed output')payload={reviews:[]}
  return Response.json({candidates:[{content:{parts:[{text:JSON.stringify(payload)}]}}]})
}
