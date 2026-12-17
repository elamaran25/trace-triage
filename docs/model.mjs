import weights from './weights.mjs'
import {features,names} from './features.mjs'
export function explain(a,b){
  const terms=features(a,b).map((value,i)=>({name:names[i],value,impact:value*weights[i+1]}))
  const logit=terms.reduce((sum,t)=>sum+t.impact,weights[0])
  return {score:1/(1+Math.exp(-logit)),bias:weights[0],terms}
}
