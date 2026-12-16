export function metrics(groups, truth){
  const predicted = new Map()
  for(const [i,g] of groups.entries()) for(const r of g){
    if(predicted.has(r.id) || !Object.hasOwn(truth,r.id)) throw Error('Bad partition')
    predicted.set(r.id,i)
  }
  const keys=Object.keys(truth)
  if(predicted.size!==keys.length) throw Error('Missing runs')
  let tp=0, fp=0, fn=0
  for(const [i,a] of keys.entries()) for(const b of keys.slice(i+1)){
    const linked=predicted.get(a)===predicted.get(b)
    if(truth[a]===truth[b]) linked ? tp++ : fn++
    else if(linked) fp++
  }
  return {groups:groups.length,tp,fp,fn,precision:tp/(tp+fp||1),recall:tp/(tp+fn||1),f1:2*tp/(2*tp+fp+fn||1)}
}
