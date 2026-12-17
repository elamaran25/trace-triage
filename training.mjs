import {features} from './docs/features.mjs'
// Synthetic training incidents from a separate booking assistant.
const faults=[
  ['fare','expired','stale'],['fare','missing','missing'],
  ['seat','missing','missing'],['seat','locked','locked'],
  ['date','invalid','invalid'],['route','invalid','invalid'],
  ['route','429','503'],['ticket','timeout','timeout'],
  ['ticket','invalid','invalid'],['date','missing','missing']
]
const runs=faults.flatMap(([op,x,y],label)=>Array.from({length:5},(_,i)=>({
  label,steps:[[i%2?'start':'plan','ok'],[op,i===4?y:x],
    ...(i===2?[[op,x]]:[]),['finish',['blocked','blocked','error','error','abort'][(i+label)%5]]]
})))
const pairs=[]
for(const [i,a] of runs.entries()) for(const b of runs.slice(i+1))
  pairs.push([[1,...features(a,b)],Number(a.label===b.label)])
console.log(JSON.stringify(pairs))
