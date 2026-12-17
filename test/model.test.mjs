import test from 'node:test'
import assert from 'node:assert/strict'
import {explain} from '../docs/model.mjs'
const run=(op,status)=>({steps:[['plan','ok'],[op,status],['end','stop']]})
test('symmetric and sensitive to operation, independent of ID',()=>{
  const a=run('x','late'),b=run('y','late')
  assert.deepEqual(explain(a,b),explain(b,a))
  assert.ok(explain(a,{...a,id:'z'}).score>0.8)
  assert.ok(explain(a,b).score<0.5)
})
