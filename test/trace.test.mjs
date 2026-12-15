import test from 'node:test'
import assert from 'node:assert/strict'
import {validate,baseline} from '../docs/trace.mjs'
const run = {id:'a', steps:[['lookup','empty'],['answer','failed']]}
test('final error ignores upstream failures',()=>{
  assert.equal(baseline(validate([run,{id:'b',steps:[['pay','failed']]}])).length,1)
})
test('reject malformed batches and discard extra fields',()=>{
  for(const bad of [[],[run,run],[null],[{id:'a',steps:[['a','ok']]}],[{...run,id:'<b>'}]])
    assert.throws(()=>validate(bad))
  assert.deepEqual(validate([{...run,prompt:'private'}]),[run])
})
