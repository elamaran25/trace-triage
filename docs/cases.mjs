// Each row is an injected fault and its observed symptoms across runs.
// A tuple is [operation, status]. Labels live outside the feature input.
const incidents = [
  ['Stale inventory','stock','stale','expired','refusal','empty'],
  ['Catalog throttle','catalog','429','timeout','timeout','refusal'],
  ['Tax rule missing','tax','missing','missing','empty','refusal'],
  ['Missing stock key','stock','missing','missing','empty','timeout'],
  ['Search throttle','search','429','429','timeout','empty'],
  ['Catalog outage','catalog','timeout','timeout','refusal','invalid'],
  ['Search drift','search','empty','stale','empty','refusal'],
  ['Catalog schema','catalog','invalid','invalid','invalid','refusal'],
]
export function sample(){
  const rows=[], truth={}
  for(const [label,op,code,alias,a,b] of incidents){
    for(let k=0;k<3;k++){
      const id='run-'+(101+rows.length*7%24)
      const steps = [[k===1?'classify':'route','ok'],[op,k===2?alias:code]]
      if(k===1) steps.push([op,code])
      steps.push(['answer',k===0?b:a])
      rows.push({id,steps})
      truth[id]=label
    }
  }
  return {rows:rows.sort((a,b)=>a.id.localeCompare(b.id)),truth}
}
