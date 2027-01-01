import {readFile, stat, readdir} from 'node:fs/promises';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
const read = name=>readFile(join('dist',name),'utf8');
const files=(await readdir('dist')).filter(f=>f.endsWith('.html'));
const sitemap=await read('sitemap.xml');
const links=Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g),x=>new URL(x[1]));
const robots=await read('robots.txt');
const config=JSON.parse(await read('staticwebapp.config.json'));
const exists=path=>stat(join('dist',path)).then(s=>s.isFile()).catch(()=>false);
test('search entry points are canonical and readable as plain HTML',async()=>{
  assert.ok(links.length>0);
  assert.equal(new Set(links.map(link=>link.href)).size,links.length);
  assert.ok(robots.includes(links[0].origin+'/sitemap.xml'));
  const titles=new Set();
  for(const url of links) {
    assert.ok(['caldril.com','caldril.dev'].includes(url.hostname));
    assert.ok(!['/404','/embed','/playground'].includes(url.pathname));
    const page=await read(url.pathname==='/'?'index.html':url.pathname.slice(1)+'.html');
    assert.ok(page.includes('rel="canonical" href="'+url.href+'"'));
    assert.match(page,/<meta name="description" content="[^"]{40,}"/);
    assert.match(page,/<h1[^>]*>[^<]{4,}/);
    assert.ok(page.includes('property="og:image"'));
    const json=page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.equal(JSON.parse(json[1])['@context'],'https://schema.org');
    const title=page.match(/<title>(.*?)<\/title>/)?.[1];
    assert.ok(title&&!titles.has(title));titles.add(title);
  }
  assert.ok(await exists('share.png'));
});
test('static resources, links and HTML anchors resolve',async()=>{
  for(const file of files){
    const page=await read(file);
    assert.doesNotMatch(page,/@(mark|dev|com|file\(|i\(|github|script|worker|style|box)\b/);
    for(const match of page.matchAll(/\s(?:src|href|data-tool)="([^"]+)"/g)){
      const href=match[1];
      if(/^https?:\/\//.test(href))continue;
      const url=new URL(href,'https://local/'+file);
      const base=url.pathname==='/'?'index.html':url.pathname.slice(1);
      const name=(await exists(base))?base:base+'.html';
      assert.ok(await exists(name),file+' links to '+href);
      if(url.hash && name!=='explorer.html')assert.ok((await read(name)).includes('id="'+url.hash.slice(1)+'"'),href);
    }
  }
  assert.equal(config.responseOverrides['404'].statusCode,404);
  assert.ok(config.globalHeaders['Content-Security-Policy']);
});

test('the homepage points to the SDK, package selector and durable example for this release',async()=>{
  const page=await read('index.html');
  const metadata=JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const release=metadata['@graph'].find(item=>item['@type']==='SoftwareSourceCode').version;
  assert.match(release,/^\d+\.\d+\.\d+(?:-[\w.]+)?$/);
  assert.ok(page.includes('Caldril '+release+' on NuGet'));
  assert.ok(page.includes('href="https://www.nuget.org/packages/Caldril/'+release+'"'));
  const browserHost=new URL(page.match(/id="lab" src="([^"]+)"/)[1]);
  for(const path of ['/embedding','/embedding#packages','/durable#approval','/durable#replies']){
    assert.ok(page.includes('href="'+browserHost.origin+path+'"'),path);
  }
  assert.deepEqual(links.map(url=>url.href),['https://caldril.com/']);
});
