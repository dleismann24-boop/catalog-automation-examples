import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const load=p=>JSON.parse(readFileSync(p+'.json'));
const cases=[
 ['product-audit',{critical:1,review:1,clean:1,advisory:0,inputRows:3},'REVIEW_ROWS'],
 ['supplier-prices',{cleanKeys:2,conflictKeys:1},'REVIEW_CONFLICTS'],
 ['missing-variants',{allowImport:false,decision:'REVIEW'},'HOLD_FEED'],
 ['redirect-map',{candidates:1,review:1},'REVIEW_DRAFT']
];
for(const [name,report,route] of cases)test(name,()=>{
 const w=load('workflows/'+name);
 assert.equal(w.active,false);
 assert.match(w.nodes[2].parameters.url,/actors\/[a-zA-Z0-9]{17}\/runs/);
 const [start,source,post,gate,get,decision]=w.nodes;
 assert.match(start.type,/manualTrigger$/);
 for(const [i,node] of w.nodes.slice(0,5).entries()) assert.equal(w.connections[node.name].main[0][0].node,w.nodes[i+1].name);
 for(const node of [post,get]){
  assert.ok(!node.credentials&&!node.retryOnFail);
  assert.equal(node.parameters.genericAuthType,'httpHeaderAuth');
  assert.match(node.parameters.url,/^=?https:\/\/api\.apify\.com\/v2\//);
 }
 assert.match(post.parameters.url,/maxTotalChargeUsd=0\.01$/);
 const call=(node,json)=>new Function('$input','$',node.parameters.jsCode)({first:()=>({json})},()=>({first:()=>({json:{runId:'r'.repeat(17)}})}))[0].json;
 assert.deepEqual(call(source,{}),load('samples/'+name));
 const data={status:'SUCCEEDED',id:'r'.repeat(17),defaultKeyValueStoreId:'s'.repeat(17)};
 assert.equal(call(gate,{data}).store,data.defaultKeyValueStoreId);
 for(const status of ['FAILED','RUNNING','TIMED-OUT'])assert.throws(()=>call(gate,{data:{...data,status}}));
 assert.throws(()=>call(decision,{}));
 assert.equal(call(decision,report).route,route);
});
