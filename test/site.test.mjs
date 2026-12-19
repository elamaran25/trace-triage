import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
test('all linked static assets exist and application mount points resolve',()=>{
  const html=readFileSync('docs/index.html','utf8')
  for(const [,file] of html.matchAll(/(?:src|href)="([^"]+)"/g)) readFileSync('docs/'+file)
  const app=readFileSync('docs/app.mjs','utf8')
  for(const [,id] of app.matchAll(/\$\('([^']+)'\)/g)) assert.ok(html.includes('id="'+id+'"'))
})
