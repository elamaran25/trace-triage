import {group} from '../docs/group.mjs'
import {explain} from '../docs/model.mjs'
import {sample} from '../docs/cases.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
test('stable partition and all links clear the threshold',()=>{
  const {rows}=sample()
  const groups=group(rows)
  assert.deepEqual(group(rows.reverse()),groups)
  for(const g of groups) for(const [i,a] of g.entries())
    for(const b of g.slice(i+1)) assert.ok(explain(a,b).score>=0.8)
  assert.equal(group(rows,1).length,rows.length)
})
