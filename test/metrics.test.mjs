import test from 'node:test'
import assert from 'node:assert/strict'
import {metrics} from '../metrics.mjs'
import {sample} from '../docs/cases.mjs'
import {validate,baseline} from '../docs/trace.mjs'
test('one false split and two false joins',()=>{
  const rows='abcd'.split('').map(id=>({id}))
  const m=metrics([rows.slice(0,3),rows.slice(3)],{a:1,b:1,c:2,d:2})
  assert.deepEqual([m.tp,m.fp,m.fn,m.f1],[1,2,1,0.4])
  assert.throws(()=>metrics([],{a:1}))
})
test('benchmark terminal grouping',()=>{
  const {rows,truth}=sample()
  const m=metrics(baseline(validate(rows)),truth)
  console.table(m)
  assert.equal(m.tp+m.fn,24)
})
