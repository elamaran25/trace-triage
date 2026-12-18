import {explain} from './model.mjs'
import {fault} from './features.mjs'

export function exact(rows,coarse=false){
  return Object.values(Object.groupBy(rows,r=>coarse?fault(r)[0]:JSON.stringify(fault(r))))
}

// Greedy complete-link admission prevents a single bridging run from
// joining two groups. Stable IDs break ties independent of upload order.
export function group(rows,cutoff=0.8){
  const groups=[]
  for(const r of [...rows].sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0)){
    let best, score=-1
    for(const g of groups){
      const weakest=Math.min(...g.map(peer=>explain(r,peer).score))
      if(weakest>=cutoff && weakest>score){ best=g; score=weakest }
    }
    if(best) best.push(r)
    else groups.push([r])
  }
  return groups.sort((a,b)=>b.length-a.length)
}
