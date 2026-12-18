import {sample} from './docs/cases.mjs'
import {baseline,validate} from './docs/trace.mjs'
import {exact,group} from './docs/group.mjs'
import {metrics} from './metrics.mjs'
import assert from 'node:assert/strict'

const {rows,truth}=sample()
const runs=validate(rows)
const results={}
for(const [key,groups] of Object.entries({
  terminal:baseline(runs),operation:exact(runs,true),signature:exact(runs),
  model:group(runs),strict:group(runs,0.9)
})) results[key]=metrics(groups,truth)
console.table(results)
assert.ok(results.model.f1>=0.85 && results.model.precision>=0.86 &&
  results.model.recall>=0.83 && results.model.f1>results.terminal.f1,'Quality regression')
