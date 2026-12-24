import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const load=p=>JSON.parse(readFileSync(p+'.json'));
const cases=[
 ['product-audit',{critical:1,review:1,clean:1,advisory:0,inputRows:3,duplicateGroups:0,conflictingGroups:0,issues:{MISSING_FILTER:1,NOT_POSITIVE:1}},'REVIEW_ROWS'],
 ['supplier-prices',{inputRows:5,distinctKeys:3,cleanKeys:2,conflictKeys:1,conflictVariants:2,duplicateRows:1},'REVIEW_CONFLICTS'],
 ['missing-variants',{allowImport:false,decision:'REVIEW',reasons:['MISSING_LIMIT_EXCEEDED'],previousCount:3,currentCount:3,missingCount:1,addedCount:1,missingPercent:100/3,maxMissingPercent:0,lostCategoryCount:0,keys:['sku','size']},'HOLD_FEED'],
 ['redirect-map',{previousRows:2,currentRows:2,candidates:1,review:1,unchanged:0,reasons:{RESERVED_ROUTE:1}},'REVIEW_DRAFT']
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

function routeFor(name,changes) {
 const report=cases.find(([id])=>id===name)[1];
 const n=load('workflows/'+name).nodes[5];
 const call=new Function('$input','$',n.parameters.jsCode);
 return call({first:()=>({json:{...report,...changes}})},()=>({first:()=>({json:{runId:'a'.repeat(17)}})}))[0].json.route;
}
const invalid={
 'missing-variants':[{decision:'PASS',allowImport:true,currentCount:0},{missingCount:-1},{reasons:[]},
    {lostCategoryCount:1},{keys:[]},{maxMissingPercent:101},{addedCount:0},{missingPercent:0}],
 'supplier-prices':[{cleanKeys:-1},{conflictKeys:-1},{conflictVariants:1},{inputRows:6},{duplicateRows:1.5},{distinctKeys:2}],
 'redirect-map':[{review:-1},{reasons:{}},{candidates:-1},{previousRows:4},{currentRows:0},{unchanged:3}],
 'product-audit':[{critical:-1},{review:0},{clean:3},{duplicateGroups:1},{issues:{}},{conflictingGroups:1}]
};
for (const [name,changes] of Object.entries(invalid)) test(name+' refuses inconsistent summaries',()=>{
 for(const change of changes) assert.throws(()=>routeFor(name,change),/Inconsistent/);
});
test('guard permits the exact threshold, then holds any lost category or empty feed',()=>{
 const ok={previousCount:5,currentCount:4,missingPercent:20,addedCount:0,maxMissingPercent:20,decision:'PASS',allowImport:true,reasons:[]};
 assert.equal(routeFor('missing-variants',ok),'CHECK_NEXT_STEP');
 assert.equal(routeFor('missing-variants',{...ok,decision:'REVIEW',allowImport:false,lostCategoryCount:1,reasons:['CATEGORY_GONE']}),'HOLD_FEED');
 assert.equal(routeFor('missing-variants',{missingCount:3,addedCount:0,currentCount:0,missingPercent:100,maxMissingPercent:100,reasons:['EMPTY_FEED']}),'HOLD_FEED');
});
test('a valid all-conflict export has no clean keys',()=>{
 assert.equal(routeFor('supplier-prices',{cleanKeys:0,distinctKeys:1,duplicateRows:3}),'REVIEW_CONFLICTS');
 assert.equal(routeFor('supplier-prices',{cleanKeys:3,conflictKeys:0,conflictVariants:0,duplicateRows:2}),'CHECK_CLEAN_EXPORT');
});
test('a valid advisory-only report still needs attention',()=>{
 assert.equal(routeFor('product-audit',{critical:0,review:0,clean:2,advisory:1,issues:{MISSING_RECOMMENDED:1}}),'CHECK_ADVICE');
 assert.equal(routeFor('product-audit',{critical:0,review:0,clean:3,issues:{}}),'CHECK_NEXT_STEP');
});
