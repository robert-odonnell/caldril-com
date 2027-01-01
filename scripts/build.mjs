import {start,read,put,render,meta,bundle,config} from './assets.mjs';
const version = '0.1.0-preview.3';
await start();
const assets = await bundle(['site.css','site.js']);
await put('index.html',render((await read('src/index.html')).replaceAll('@version',version).replace('@style',assets['site.css']).replace('@script',assets['site.js'])));
await put('404.html',render(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found · Caldril</title><link rel="icon" href="/mark.svg"><link rel="stylesheet" href="${assets['site.css']}"></head><body><main class="wrap section"><a class="brand" href="/">@mark Caldril</a><h1>Page not found.</h1><p class="lede">Check the address or go back to the Caldril homepage.</p><a class="button primary" href="/">Back to Caldril @i(ArrowRight)</a></main></body></html>`));
await meta('https://caldril.com',['/']);
await config({app:'com'});
console.log('Built caldril.com in dist');
