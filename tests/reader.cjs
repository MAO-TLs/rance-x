const fs=require('node:fs'),assert=require('node:assert/strict')
global.window={ranceData:{}}
const run=path=>require('node:vm').runInThisContext(fs.readFileSync(path,'utf8'))
run('data/index.js');run('data/search.js')
const {index,search}=window.ranceData
const js=fs.readFileSync('script/reader.js','utf8').replace('})();','global.api={matchingRows,readerURL,stateFromURL,contextURL};})();')
require('node:vm').runInThisContext(js)
let n=0
for(const entry of index.scriptsIndex){
 if(!window.ranceData[entry.part])run('data/'+entry.part+'.js')
 const rows=window.ranceData[entry.part][entry.id]
 assert.equal(rows.length,entry.count)
 for(const row of rows){
   const hit=search[n++]
   assert.deepEqual(hit,{script:entry.id,...row})
 }
}
assert.equal(index.scripts,3274);assert.equal(index.passages,164370);assert.equal(n,index.passages);assert.equal(n,search.length)
for(const term of ['Siberia','シベリア']){
 const matches=api.matchingRows(search,term)
 assert(matches.some(r=>r.key==='128963'))
 const base='https://mao-tls.github.io/rance-x/script/'
 const back=api.readerURL(base,{scope:'corpus',q:term})
 const state=api.stateFromURL(api.contextURL(base,'32194','128963',term,back),index.scriptsIndex)
 assert.equal(state.line,'128963');assert.equal(state.highlight,term)
 console.log(term,matches.length)
}
console.log(index.scriptsIndex.length,n)
