// Full distributed script in a minimal K2-like DOM adapter. No internal Engine functions mocked.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const source=fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../engine/k2ag.engine.js'),'utf8');
const noop=()=>{};
class Node {
 constructor(name='div',attrs={}) {
  this.tagName=name.toUpperCase();this.attrs=new Map(Object.entries(attrs));this.dataset={};this.children=[];this.classList=new Set();const v=this.classList;v.remove=(...keys)=>keys.forEach(k=>v.delete(k));v.contains=k=>v.has(k);v.toggle=(k,force=!v.has(k))=>{force?v.add(k):v.delete(k);return force};const props=new Map();this.style={getPropertyValue:k=>props.get(k)||'',setProperty:(k,val)=>props.set(k,val),removeProperty:k=>props.delete(k)};this.selectors=new Map();this.isConnected=true;this.textContent='';this.cells=[];this.id='';this.hidden=false;this.parentElement=null;
 }
 setAttribute(k,v){this.attrs.set(k,String(v))}
 getAttribute(k){return this.attrs.get(k)??null}
 hasAttribute(k){return this.attrs.has(k)}
 removeAttribute(k){this.attrs.delete(k)}
 querySelectorAll(k){
  if(this.selectors.has(k))return this.selectors.get(k);
  if(/^\.[a-z0-9-]+$/i.test(k))return this.children.filter(n=>n.classList.contains(k.slice(1)));
  return [];
 }
 querySelector(k){return this.querySelectorAll(k)[0]||null}
 matches(){return false}
 closest(){return null}
 contains(n){return n===this||this.children.includes(n)}
 get className(){return [...this.classList].join(' ')}
 set className(x){this.classList.clear();String(x).split(/\s+/).filter(Boolean).forEach(k=>this.classList.add(k))}
 get nextElementSibling(){return this.parentElement?.children[this.parentElement.children.indexOf(this)+1]||null}
 append(...ns){for(const n of ns){n.remove();this.children.push(n);n.parentElement=this;n.isConnected=this.isConnected}}
 replaceChildren(...ns){for(const n of [...this.children])n.remove();this.append(...ns)}
 after(...ns){const p=this.parentElement;if(!p)return;for(const n of ns){n.remove();p.children.splice(p.children.indexOf(this)+1,0,n);n.parentElement=p;n.isConnected=p.isConnected}}
 remove(){if(this.parentElement){const p=this.parentElement;p.children=p.children.filter(n=>n!==this);this.parentElement=null}this.isConnected=false}
 addEventListener(){}
 removeEventListener(){}
 getContext(){return {fillStyle:'#010203'}}
 getBoundingClientRect(){return {width:100,height:40,left:0,right:100,top:0,bottom:40}}
}
const document=new Node('document');document.body=new Node('body');document.head=new Node('head');document.documentElement={lang:'en'};document.createElement=n=>new Node(n);
const g=new Node('div',{name:'Purchase Orders'});g.id='grid_test';g.dataset.areaitemid='test';
const header1=new Node('td',{'aria-colindex':'1'}),header2=new Node('td',{'aria-colindex':'2'});const row=new Node('tr');const cell1=new Node('td',{'aria-colindex':'1','data-options':'{"fieldPropertyType":"text","value":"Vendor"}'}),cell2=new Node('td',{'aria-colindex':'2','data-options':'{"fieldPropertyType":"number","value":"42"}'});row.cells=[cell1,cell2];row.selectors.set('td[data-options]',row.cells);
g.selectors.set('.grid-column-header-table tr:first-child > td',[header1,header2]);g.selectors.set('.grid-content-table > tbody > tr',[row]);document.selectors.set('.grid[data-areaitemid]',[g]);
const viewHeader=new Node('div'),title=new Node('span'),collapse=new Node('a',{'aria-expanded':'true'});
viewHeader.className='grid-header';title.className='grid-header-text';title.textContent='Purchase Orders List';viewHeader.append(title,collapse);g.append(viewHeader);
g.selectors.set(':scope > .grid-header',[viewHeader]);viewHeader.selectors.set('.grid-header-text',[title]);
viewHeader.selectors.set('a,button,[role="button"],input,select,textarea,[tabindex="0"]',[collapse]);collapse.hidden=true;
const config={defaults:{appearance:{enabled:true,preset:'modern'},filtering:{enabled:false},aggregation:{enabled:true,position:'top',layout:'kpi',items:[{operation:'count',label:'Records'},{operation:'sum',column:'2',label:'Total'}]}},grids:[{areaItemId:'test'}]};
let profile={'--x-accent':'#8439a6','--k2ux-grid-surface':'#ffffff'};
let eventCount=0;
const window={CSS:{supports:()=>true},K2GridFiltersConfig:config,addEventListener:noop,removeEventListener:noop};
const context={window,document,console:{info:()=>eventCount++,warn:console.warn,error:console.error},getComputedStyle:n=>Object.assign(Object.keys(profile),{getPropertyValue:k=>profile[k]||'',color:n?.computedColor||'#334155',backgroundColor:n?.computedBg||'#ffffff',borderBottomColor:'#d5dde7',direction:'ltr',display:n?.hidden?'none':'block',visibility:'visible'}),MutationObserver:class{observe(){}disconnect(){}},requestAnimationFrame:()=>1,cancelAnimationFrame:noop,setTimeout:()=>1,clearTimeout:noop,location:{pathname:'/Runtime/Form/test'}};
vm.createContext(context);
vm.runInContext(source,context,{filename:'k2ag.engine.js'});
const api=window.K2AdvancedGrids,instance=api.instance;
assert.equal(eventCount,1);assert(instance);assert.equal(instance.inspect()[0].rows,1);assert.equal(instance.inspect()[0].appearance.enabled,true);assert(g.classList.contains('k2ag-appearance'));assert(cell1.classList.contains('k2ag-ap-leading'));assert(cell2.classList.contains('k2ag-ap-trailing'));console.log('PASS complete Engine startup + appearance + leading/trailing markers');
instance.refresh();assert.equal(instance.inspect()[0].appearance.enabled,true);assert(cell1.classList.contains('k2ag-ap-leading'));console.log('PASS Engine refresh + marker reapplication');
let inspected=instance.inspect()[0];const bar=g.querySelector('.k2ag-aggregate');
assert.equal(bar.dataset.layout,'kpi');assert.equal(bar.children.length,2);assert.equal(bar.children[0].children[1].textContent,'1');assert.equal(inspected.aggregation[1].value,'42');console.log('PASS actual KPI rendering and aggregation values');
assert.equal(g.getAttribute('data-k2ag-ap-empty-header'),'false');assert.equal(title.textContent,'Purchase Orders List');console.log('PASS named native View header preserved');
assert(viewHeader.classList.contains('k2ag-ap-edge-top'));assert(bar.classList.contains('k2ag-ap-edge-bottom'));console.log('PASS frame markers on named View and last visible section');
title.textContent='  ';instance.refresh();assert.equal(g.getAttribute('data-k2ag-ap-empty-header'),'true');console.log('PASS an empty View header with hidden collapse control is suppressed');
assert(!viewHeader.classList.contains('k2ag-ap-edge-top'));assert(bar.classList.contains('k2ag-ap-edge-top'));assert(bar.classList.contains('k2ag-ap-edge-bottom'));console.log('PASS titleless View rounds both visible boundaries');
collapse.hidden=false;instance.refresh();assert.equal(g.getAttribute('data-k2ag-ap-empty-header'),'false');assert.equal(collapse.getAttribute('aria-expanded'),'true');console.log('PASS titleless collapsible View preserves native control');
assert(viewHeader.classList.contains('k2ag-ap-edge-top'));assert(!bar.classList.contains('k2ag-ap-edge-top'));console.log('PASS restoring the collapse control restores the header boundary');
title.textContent='Purchase Orders List';collapse.hidden=true;instance.refresh();assert.equal(g.getAttribute('data-k2ag-ap-empty-header'),'false');console.log('PASS restored title is visible');
assert.equal(inspected.appearance.palette.accent,'#8439a6');assert.equal(inspected.appearance.palette.accentSource,'token:--x-accent');
profile={'--x-accent':'#16745a','--k2ux-grid-surface':'#ffffff'};instance.refresh();inspected=instance.inspect()[0];
assert.equal(inspected.appearance.palette.accent,'#16745a');assert.equal(g.style.getPropertyValue('--k2ag-ap-accent'),'#16745a');assert.equal(g.getAttribute('data-k2ag-ap-header'),'tinted');assert.equal(bar.children[0].children[1].textContent,'1');console.log('PASS theme refresh updates shared accent without changing KPI values');
profile={'--x-accent':'#ffffff','--x-button-primary-bg':'#ec9b30','--k2ux-grid-surface':'#ffffff'};instance.refresh();inspected=instance.inspect()[0];
assert.equal(inspected.appearance.palette.accent,'#ec9b30');assert.equal(inspected.appearance.palette.accentSource,'token:--x-button-primary-bg');assert.equal(inspected.appearance.palette.accentText,'#172233');console.log('PASS alternative Style Profile token and contrast foreground');
const style=document.head.children.find(n=>n.tagName==='STYLE').textContent;
assert(style.includes('data-k2ag-ap-empty-header="true"] > .grid-header'));
assert(style.includes('border-radius:var(--k2ag-ap-radius)!important'));
assert.match(style,/\.k2ag-aggregate\[data-layout="kpi"\] > \.k2ag-metric:not\(\.k2ag-summary-caption\) \{\s*background:var\(--k2ag-ap-header-bg\)!important;\s*color:var\(--k2ag-ap-header-fg\)!important/);
assert.match(style,/\.k2ag-metric:not\(\.k2ag-summary-caption\) > :is\(small,strong\) \{\s*color:var\(--k2ag-ap-header-fg\)!important;\s*opacity:1/);
// Outline hotfix — check the actual injected Engine stylesheet.
const outlineRules = style.split('\n').filter(line => line.includes('data-k2ag-ap-selection="outline"') && line.includes('.grid-content-table>tbody'));
assert.equal(outlineRules.length,4);
const outlinePosition = outlineRules.find(line => line.includes('>td:not(.k2ag-pin-fixed):not(.k2ag-pin-shift)'));
assert(outlinePosition && outlinePosition.endsWith('{position:relative!important}'));
const outlineOverlay=outlineRules.find(line=>line.includes('>td::before'));
assert(outlineOverlay);
for (const token of ['position:absolute','inset:0','box-sizing:border-box','border-block-width:2px','pointer-events:none','z-index:2','var(--k2ag-ap-accent)']) assert(outlineOverlay.includes(token),token);
assert(!outlineRules.some(line=>line.includes('>.grid-content-cell')||line.includes('::after')));
console.log('PASS Outline overlay follows actual td, retains pinned positioning, and does not intercept pointer events (CSS)');
assert(outlineRules.some(line=>line.includes('>td.k2ag-ap-leading::before{border-inline-start-width:2px}')));
assert(outlineRules.some(line=>line.includes('>td.k2ag-ap-trailing::before{border-inline-end-width:2px}')));
assert(outlineRules.every(line=>line.includes(':not(.k2ag-group-row):not(.empty-grid)')&&line.includes('[aria-selected="true"]')&&line.includes('.selected-row,.row-selected')));
console.log('PASS logical Outline edges support RTL, single-column and selected-cell selectors (CSS)');
assert(style.includes('.grid-content-cell:has(> .k2ag-bool){display:block!important;height:auto!important;min-height:0!important}'));
assert(style.includes('td.k2ag-merge::after{content:attr(data-k2ag-merge-label)'));
assert(style.includes('.k2ag-card[aria-selected="true"]::after{content:"";position:absolute;inset:0;'));
console.log('PASS Boolean content sizing, merge overlay and Card Outline preserved (CSS)');
console.log('PASS shared header/KPI CSS token wiring and scoped rules (static check, not visual)');
assert.match(style,/\.grid\[data-areaitemid\]\.k2ag-appearance:not\(:focus-visible\) \{\s*border-color:transparent!important;\s*outline:1px solid var\(--k2ag-ap-border\)!important;\s*outline-offset:-1px!important;/);
assert.match(style,/> \.k2ag-ap-edge-top \{\s*border-start-start-radius:max\(0px,calc\(var\(--k2ag-ap-radius\) - 1px\)\)!important;\s*border-start-end-radius:/);
assert.match(style,/> \.k2ag-ap-edge-bottom \{\s*border-end-start-radius:max\(0px,calc\(var\(--k2ag-ap-radius\) - 1px\)\)!important;\s*border-end-end-radius:/);
console.log('PASS independent outline and logical top/bottom corner rules (static)');


// Test actual formatting logic with row and cell rules, then row selection.
const wrap1=new Node('div'),wrap2=new Node('div');
wrap1.className=wrap2.className='grid-content-cell-wrapper';cell1.append(wrap1);cell2.append(wrap2);
cell1.selectors.set('.grid-content-cell-wrapper',[wrap1]);cell2.selectors.set('.grid-content-cell-wrapper',[wrap2]);
config.defaults.conditionalFormatting={enabled:true,rules:[
 {column:'2',operator:'gt',value:40,target:'row',style:{background:'#EFF6FF'}},
 {column:'2',operator:'gt',value:40,target:'cell',style:{background:'#FEE2E2',color:'#B91C1C'}}
]};
config.defaults.dataVisualization={enabled:true,columns:{'2':{mode:'scale',min:0,max:100,midColor:'#ffffff'}}};
instance.refresh();assert(cell1.classList.contains('k2ag-cf-bg'));assert.equal(cell1.style.getPropertyValue('--k2ag-cf-bg'),'#EFF6FF');assert.equal(cell2.style.getPropertyValue('--k2ag-cf-bg'),'#FEE2E2');assert(cell2.classList.contains('k2ag-dv'));
const image=cell2.style.getPropertyValue('--k2ag-dv-image');assert(image.includes('linear-gradient'));console.log('PASS actual row rule + cell-specific override + scale composition');
row.classList.add('selected');instance.refresh();
assert.equal(cell1.style.getPropertyValue('--k2ag-cf-bg'),'#EFF6FF');assert.equal(cell2.style.getPropertyValue('--k2ag-cf-bg'),'#FEE2E2');assert.equal(cell2.style.getPropertyValue('--k2ag-dv-image'),image);assert(cell1.classList.contains('k2ag-ap-leading'));console.log('PASS select/re-render preserves semantic colors and scale data');
row.classList.remove('selected');instance.refresh();assert.equal(cell2.style.getPropertyValue('--k2ag-dv-image'),image);assert.equal(cell1.style.getPropertyValue('--k2ag-cf-bg'),'#EFF6FF');console.log('PASS deselection preserves the original formatting');
assert(style.includes('--k2ag-ap-cf-surface:color-mix(in srgb,var(--k2ag-cf-bg) 94%,var(--k2ag-ap-text))'));
assert(style.includes('--k2ag-ap-cf-surface:color-mix(in srgb,var(--k2ag-cf-bg) 82%,var(--k2ag-ap-text))'));
assert(style.includes('background-color:var(--k2ag-ap-cf-surface)!important'));
assert(style.includes('linear-gradient(var(--k2ag-ap-cf-surface),var(--k2ag-ap-cf-surface))'));
assert(style.includes('outline:2px dashed var(--k2ag-ap-accent)!important'));
assert(style.includes('border-block-start-color:var(--k2ag-ap-border)!important'));
console.log('PASS conditional hover/selection + pinned-cell + native focus CSS wiring (static)');
profile={'--MainAccentColor':'#a13672','--MainContentBackgroundColor':'#f8f2f6','--x-accent':'#1765a5'};instance.refresh();
assert.equal(g.style.getPropertyValue('--k2ag-ap-accent'),'#a13672');assert.equal(g.style.getPropertyValue('--k2ag-ap-surface'),'#f8f2f6');assert.equal(instance.inspect()[0].appearance.palette.accentSource,'token:--MainAccentColor');console.log('PASS native role palette change in complete Engine lifecycle');
const k2Profiles=require('./fixtures/k2-style-profiles.json');
for(const [i,snapshot] of k2Profiles.entries()){
 profile={...snapshot,'--x-accent':'#1765a5'};instance.refresh();
 assert.equal(instance.inspect()[0].appearance.palette.accentSource,'token:--k2-main-accent-color');
 assert.equal(g.style.getPropertyValue('--k2ag-ap-accent'),snapshot['--k2-main-accent-color']);
 assert.equal(g.style.getPropertyValue('--k2ag-ap-surface'),snapshot['--list-background-color']);
 assert.equal(g.style.getPropertyValue('--k2ag-ap-view-title-fg'),snapshot['--heading2-text-color']);
 assert.equal(g.getAttribute('data-k2ag-ap-header'),'tinted');
 assert.equal(g.getAttribute('data-k2ag-ap-card-header'),'tinted');
 assert.equal(bar.children[0].children[1].textContent,'1');
 assert.equal(collapse.getAttribute('aria-expanded'),'true');
 console.log('PASS actual Style Profile '+(i+1)+' in full Engine lifecycle');
}
assert.match(style,/color:var\(--k2ag-ap-view-title-fg\)!important;\s*font-size:22px!important;\s*font-weight:400!important/);
assert(style.includes('background:var(--k2ag-ap-view-title-bg,var(--k2ag-ap-surface))!important;'));console.log('PASS Regular View title typography and inherited header CSS wiring (static)');
viewHeader.computedBg='#c8c8c8';profile={...k2Profiles[0]};instance.refresh();
assert.equal(g.style.getPropertyValue('--k2ag-ap-view-title-bg'),'var(--k2ag-ap-header-bg)');assert.equal(instance.inspect()[0].appearance.palette.titleBgSource,'header:tinted');assert.notEqual(instance.inspect()[0].appearance.palette.titleBg,viewHeader.computedBg);
config.defaults.appearance.header={surface:'accent'};instance.refresh();assert.equal(instance.inspect()[0].appearance.palette.titleBg,'#8439a6');assert.equal(g.style.getPropertyValue('--k2ag-ap-view-title-fg'),'#ffffff');assert.equal(collapse.getAttribute('aria-expanded'),'true');
config.defaults.appearance.header.surface='surface';instance.refresh();assert.equal(instance.inspect()[0].appearance.palette.titleBg,'#ffffff');assert.equal(g.style.getPropertyValue('--k2ag-ap-view-title-fg'),'#59306c');assert.equal(collapse.getAttribute('aria-expanded'),'true');
delete config.defaults.appearance.header;delete viewHeader.computedBg;console.log('PASS title tracks all header surfaces, ignores native gray and preserves Collapsible');
config.defaults.conditionalFormatting.enabled=false;config.defaults.dataVisualization.enabled=false;instance.refresh();assert(!cell1.classList.contains('k2ag-cf-bg'));assert(!cell2.classList.contains('k2ag-dv'));assert.equal(cell2.style.getPropertyValue('--k2ag-dv-image'),'');console.log('PASS disabling formatting removes Engine-owned colors');
profile={'--x-accent':'#ffffff','--x-button-primary-bg':'#ec9b30','--k2ux-grid-surface':'#ffffff'};
config.defaults.appearance={enabled:false,preset:'native'};instance.refresh();assert.equal(instance.inspect()[0].appearance.enabled,false);assert(!g.classList.contains('k2ag-appearance'));assert(!cell1.classList.contains('k2ag-ap-leading'));assert.equal(g.getAttribute('data-k2ag-ap-empty-header'),null);assert.equal(g.style.getPropertyValue('--k2ag-ap-accent'),'');assert.equal(g.style.getPropertyValue('--k2ag-ap-view-title-fg'),'');assert.equal(g.style.getPropertyValue('--k2ag-ap-view-title-bg'),'');console.log('PASS appearance disabled on existing instance');
config.defaults.appearance={enabled:true,preset:'contrast'};instance.refresh();assert.equal(instance.inspect()[0].appearance.preset,'contrast');assert.equal(g.getAttribute('data-k2ag-ap-header'),'accent');assert.equal(g.style.getPropertyValue('--k2ag-ap-accent-text'),'#172233');console.log('PASS re-enable appearance with another preset');
instance.destroy();assert.equal(api.instance,null);assert(!g.classList.contains('k2ag-appearance'));assert(!cell1.classList.contains('k2ag-ap-leading'));console.log('PASS Engine destroy + cleanup');
assert(!viewHeader.classList.contains('k2ag-ap-edge-top'));assert(!bar.classList.contains('k2ag-ap-edge-bottom'));console.log('PASS frame markers removed on destroy');
