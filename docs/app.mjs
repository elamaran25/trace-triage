import {validate,baseline,terminal} from './trace.mjs'
import {fault} from './features.mjs'
import {group,exact} from './group.mjs'
import {explain} from './model.mjs'
import {sample} from './cases.mjs'

const $=id=>document.getElementById(id)
const el=(tag,text,cls='')=>{
  const node=document.createElement(tag)
  node.textContent=text
  node.className=cls
  return node
}
const demo=sample()
let rows=validate(demo.rows), truth=demo.truth, mode='Model', groups
const modes=['Final error','Signature','Model']
function render(){
  const cutoff=Number($('cut').value)/100
  $('cut').disabled=mode!=='Model'
  $('value').textContent=$('cut').disabled?'—':cutoff.toFixed(2)
  groups=mode==='Model'?group(rows,cutoff):mode==='Signature'?exact(rows):baseline(rows)
  $('modes').replaceChildren(...modes.map(name=>{
    const button=el('button',name,name===mode?'active':'')
    button.onclick=()=>{mode=name;render()}
    return button
  }))
  const mixed=groups.filter(g=>new Set(g.map(r=>truth?.[r.id])).size>1).length
  const stats=[['Failed runs',rows.length],['Groups',groups.length],
    ['Single runs',groups.filter(g=>g.length===1).length],
    truth?['Mixed groups · labeled',mixed]:['Largest group',Math.max(...groups.map(g=>g.length))]]
  $('stats').replaceChildren(...stats.map(([k,v])=>{
    const box=el('div',k)
    box.append(el('strong',v))
    return box
  }))
  $('queue').replaceChildren(...groups.map((g,i)=>{
    const button=el('button','','row')
    button.append(el('span',title(g)),el('b',g.length))
    button.onclick=()=>select(i)
    return button
  }))
  $('queue').scrollTop=0
  select(0)
}
const title=g=>mode==='Final error'?terminal(g[0]):fault(g[0]).join(' / ')
function select(i){
  const g=groups[i], box=$('detail')
  Array.from($('queue').children).forEach((b,j)=>b.classList.toggle('active',i===j))
  box.replaceChildren(el('div','GROUP '+String(i+1).padStart(2,'0')+'   /   '+g.length+' RUNS','kicker'),el('h2',title(g)))
  for(const r of g){
    const line=el('div','','line')
    line.append(el('i',r.id))
    r.steps.forEach(([op,code],j)=>{
      if(j) line.append('→')
      line.append(el('span',op+' · '+code,j===r.steps.length-1?'end':code==='ok'?'':'bad'))
    })
    box.append(line)
  }
  const evidence=el('div','','evidence')
  if(g.length>1){
    const {score,terms}=explain(g[0],g[1])
    evidence.append(el('b','First pair · model score '+score.toFixed(3)),el('div',
      terms.filter(t=>t.value).map(t=>t.name+' '+(t.impact>0?'+':'')+t.impact.toFixed(2)).join('  ·  ')))
    evidence.append(el('p','Contributions in log-odds, relative to the model intercept.'))
  }else evidence.append('No other run joined this group.')
  if(truth) evidence.append(el('p','Injected faults · '+[...new Set(g.map(r=>truth[r.id]))].join(', ')))
  box.append(evidence)
}
render()
