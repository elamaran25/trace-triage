import {terminal} from './trace.mjs'
export const names=['same operation','same status','same final error','same retry count','same entry','same error family']
export const fault = r => r.steps.find(s=>s[1]!=='ok')
export function features(a,b){
  const [op,x]=fault(a), [other,y]=fault(b)
  const retries=r=>r.steps.filter(s=>s[0]===fault(r)[0]).length
  return [op===other,x===y,terminal(a)===terminal(b),retries(a)===retries(b),
    a.steps[0][0]===b.steps[0][0],family(x)===family(y)].map(Number)
}
const family = code => ({expired:'age',stale:'age','429':'capacity','503':'capacity'})[code] ?? code
