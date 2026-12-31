const fs=require('node:fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync('public/'+f,'utf8'),page=read('index.html'),reader=read('script/index.html'),m=JSON.parse(read('patch-release.json'))
assert.equal(m.tag,'v'+require('../package.json').version)
assert.equal(m.downloadUrl,'https://github.com/MAO-TLs/rance-x/releases/download/'+m.tag+'/'+m.filename)
for(const s of [m.tag,m.downloadUrl,m.releaseUrl,m.sha256,m.passages.toLocaleString('en-US'),m.scripts.toLocaleString('en-US'),'GPT-6.3 Astra','>RANCE X<','<a href="#install">'])assert.ok(page.includes(s),s)
assert.equal(read('SHA256SUMS.txt').trim(),m.sha256+'  '+m.filename)
assert.ok(read('patch-installation.txt').includes(m.patchSha256))
assert.ok(reader.includes(m.tag))
for (const [file,html] of [['index.html',page],['script/index.html',reader]]){
 assert.doesNotMatch(html,/private test|in development|draft|noindex|unreleased|test build|fate\/hollow/i)
 for(const [,href] of html.matchAll(/(?:src|href)="([^"]+)"/g)){
  if(/^(mailto:|https:|\/$)/.test(href))continue
  const u=new URL(href,'https://mao-tls.github.io/rance-x/'+file)
  assert.ok(u.pathname.startsWith('/rance-x/'),href)
  const f=u.pathname.slice(9)+(u.pathname.endsWith('/')?'index.html':'')
  assert.ok(fs.existsSync('public/'+f),f)
  if(u.hash)assert.ok(read(f).includes('id="'+u.hash.slice(1)+'"'))
 }
}
