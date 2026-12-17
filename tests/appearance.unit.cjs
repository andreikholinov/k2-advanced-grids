// Run with: node tests/appearance.unit.cjs
// Uses the exact appearance module from the distributed engine; DOM adapter here is intentionally minimal.
// This is a config/lifecycle regression check, not a substitute for a browser or K2 validation.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const engine=fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../engine/k2ag.engine.js'),'utf8');
const code=engine.slice(engine.indexOf('const AP_PRESETS='),engine.indexOf('function start(config)'));
assert(code.includes('function apMark(s,cmModel,reorderRank)'));
const CL=()=>{const v=new Set();return {add(...ks){ks.forEach(k=>v.add(k))},remove(...ks){ks.forEach(k=>v.delete(k))},contains:k=>v.has(k),toggle(k,b){b?v.add(k):v.delete(k)},values:()=>[...v]}};
function node(palette={}){const style=new Map(),attrs=new Map();return {classList:CL(),palette,style:{getPropertyValue:k=>style.get(k)||'',setProperty:(k,v)=>style.set(k,v),removeProperty:k=>style.delete(k)},styleMap:style,attrs,setAttribute:(k,v)=>attrs.set(k,v),getAttribute:k=>attrs.get(k)||null,removeAttribute:k=>attrs.delete(k),matches:()=>false,querySelector:()=>null,parentElement:null}}
let pinResets=0,model=[],dataRows=[],ordered=[],supported=true;
const context={w:{CSS:{supports:()=>supported}},document:{createElement(){return {getContext(){return {v:'#010203',set fillStyle(v){if(/^#[0-9a-f]{6}$/i.test(v))this.v=v.toLowerCase()},get fillStyle(){return this.v}}}}}},getComputedStyle:n=>Object.assign(Object.keys(n.palette).filter(k=>k.startsWith('--')),{getPropertyValue:k=>n.palette[k]||'',backgroundColor:n.palette.bg||'',color:n.palette.fg||'',borderBottomColor:n.palette.border||'',borderTopColor:n.palette.border||'',colorScheme:n.palette.scheme||'light'}),q:(n,selector)=>n?.querySelector(selector)||null,rows:()=>dataRows,cell:(r,i)=>r.cells[i-1]};
vm.createContext(context);vm.runInContext(code+';this.api={apMerge,apResolve,apApply,apClear,apMark,apPalette,apContrast,apInk,apEdges,apHeaderEmpty}',context);
const A=context.api;
const apply=A.apApply,mark=A.apMark;
A.apApply=s=>apply(s,()=>pinResets++);
A.apMark=s=>mark(s,()=>model,(_,cs)=>ordered.length?ordered.map(k=>cs.find(c=>c.key===k)).filter(Boolean):cs);
const plain=x=>JSON.parse(JSON.stringify(x));let n=0;
function check(name,fn){fn();console.log('PASS',name);n++}
check('Missing config stays Native',()=>assert.deepEqual(plain(A.apResolve(undefined)),{enabled:false,preset:'native'}));
check('Explicit false and Native override inherited enabled',()=>{assert.equal(A.apResolve(A.apMerge({enabled:true,preset:'modern'},{enabled:false})).enabled,false);assert.equal(A.apResolve(A.apMerge({enabled:true,preset:'modern'},{preset:'native'})).enabled,false)});
check('Modern preset',()=>{const a=A.apResolve({enabled:true,preset:'modern'});assert.equal(a.header.surface,'tinted');assert.equal(a.rows.height,44);assert.equal(a.selection.style,'accent');assert.equal(a.borders.radius,10)});
check('Minimal preset',()=>{const a=A.apResolve({enabled:true,preset:'minimal'});assert.equal(a.header.height,36);assert.equal(a.rows.pattern,'plain');assert.equal(a.header.surface,'surface');assert.equal(a.borders.radius,6)});
check('Accent header preset',()=>{const a=A.apResolve({enabled:true,preset:'contrast'});assert.equal(a.header.height,46);assert.equal(a.header.surface,'accent');assert.equal(a.selection.style,'outline')});
check('Nested ListView override does not mutate shared config',()=>{const base={enabled:true,preset:'modern',header:{height:52,surface:'tinted'},rows:{pattern:'plain'},cardAppearance:{headerSurface:'surface'}};const a=A.apResolve(A.apMerge(base,{header:{surface:'accent'},rows:{height:48},selection:{style:'indicator'}}));assert.equal(a.header.height,52);assert.equal(a.header.surface,'accent');assert.equal(a.rows.pattern,'plain');assert.equal(a.rows.height,48);assert.equal(a.cardAppearance.headerSurface,'surface');assert.equal(a.selection.style,'indicator');assert.equal(base.header.surface,'tinted')});
check('All four selection modes accepted',()=>{for(const style of ['accent','fill','outline','indicator'])assert.equal(A.apResolve({enabled:true,selection:{style}}).selection.style,style)});
check('All four card headers accepted',()=>{for(const headerSurface of ['inherit','surface','tinted','accent'])assert.equal(A.apResolve({enabled:true,cardAppearance:{headerSurface}}).cardAppearance.headerSurface,headerSurface)});
check('Density sets default heights; explicit heights take precedence',()=>{assert.equal(A.apResolve({enabled:true,density:'spacious'}).header.height,56);assert.equal(A.apResolve({enabled:true,density:'compact',header:{height:59}}).header.height,59)});
check('Invalid values and injection strings are normalized',()=>{const a=A.apResolve({enabled:true,preset:'bad',header:{height:1000,surface:'x;}',textCase:'x',fontWeight:0},rows:{height:-1,pattern:'other'},borders:{radius:-9,lines:'x'},selection:{style:null},cardAppearance:{headerSurface:'x'}});assert.equal(a.preset,'modern');assert.equal(a.header.height,76);assert.equal(a.header.fontWeight,400);assert.equal(a.rows.height,28);assert.equal(a.borders.radius,0);assert.equal(a.borders.lines,'horizontal');assert.equal(a.cardAppearance.headerSurface,'inherit')});
check('Palette uses native profile and derives readable accent foreground',()=>{const g=node({'--x-accent':'#8439a6','--k2ux-grid-surface':'#ffffff','--k2ux-grid-row-text':'#334155','--k2ux-grid-border':'#d5dde7'});const p=A.apPalette(g);assert.equal(p.accent,'#8439a6');assert.equal(p.surface,'#ffffff');assert(A.apContrast(p.accent,p.accentText)>=4.5)});
check('Dark profile uses dark surface, contrast text',()=>{const g=node({'--x-accent':'#a78bfa','--k2ux-grid-surface':'#172233','--k2ux-grid-row-text':'#e4eaf4'});const p=A.apPalette(g);assert.equal(p.surface,'#172233');assert.equal(p.accentText,'#172233')});
check('Fallback on older profiles is deterministic',()=>{const g=node({bg:'#ffffff',fg:'#334155',border:'#cccccc'});assert.equal(A.apPalette(g).accent,'#1765a5')});
check('Active class/attributes/tokens isolated to one ListView; native leaves other untouched',()=>{const g=node({'--x-accent':'#8439a6',bg:'#ffffff',fg:'#334155'}),other=node();const s={g,config:{appearance:{enabled:true,preset:'contrast'}}},o={g:other,config:{}};A.apApply(s);A.apApply(o);assert(g.classList.contains('k2ag-appearance'));assert.equal(g.getAttribute('data-k2ag-ap-header'),'accent');assert.equal(g.getAttribute('data-k2ag-ap-card-header'),'accent');assert.equal(other.styleMap.size,0);assert.equal(other.attrs.size,0)});
check('Effective Card Header can override table Header; refresh re-reads native palette',()=>{const g=node({'--x-accent':'#8439a6',bg:'#ffffff',fg:'#334155'}),s={g,config:{appearance:{enabled:true,preset:'contrast',cardAppearance:{headerSurface:'surface'}}}};A.apApply(s);assert.equal(s.apState.effectiveCardHeader,'surface');g.palette['--x-accent']='#16745a';s.apPaletteDirty=true;A.apApply(s);assert.equal(s.apState.palette.accent,'#16745a')});
check('Logical leading marker follows reordering, active start pin and hidden columns',()=>{const g=node({bg:'#ffffff'}),s={g,config:{appearance:{enabled:true,selection:{style:'indicator'}}}};A.apApply(s);model=['A','B','C'].map((key,i)=>({key,i:i+1,h:node()}));dataRows=[{cells:[node(),node(),node()]}];ordered=['C','A','B'];A.apMark(s);assert(dataRows[0].cells[2].classList.contains('k2ag-ap-leading'));s.pinActive=new Map([['B','start']]);A.apMark(s);assert(dataRows[0].cells[1].classList.contains('k2ag-ap-leading'));assert(!dataRows[0].cells[2].classList.contains('k2ag-ap-leading'));model[1].h.classList.add('k2ag-col-hidden');A.apMark(s);assert(dataRows[0].cells[2].classList.contains('k2ag-ap-leading'));A.apClear(s);assert(dataRows[0].cells.every(c=>!c.classList.contains('k2ag-ap-leading')));dataRows=[];model=[];ordered=[]});
check('Native switch removes Engine-owned tokens and markers without touching other styles',()=>{const g=node({bg:'#ffffff'});g.style.setProperty('--external','#aaa');g.setAttribute('data-external','yes');const s={g,config:{appearance:{enabled:true}}};A.apApply(s);s.config.appearance={enabled:false};A.apApply(s);assert(!g.classList.contains('k2ag-appearance'));assert.deepEqual([...g.styleMap],[['--external','#aaa']]);assert.deepEqual([...g.attrs],[['data-external','yes']]);assert.equal(s.apState,null)});
check('Unsupported browser fails closed to Native',()=>{supported=false;const g=node(),s={g,config:{appearance:{enabled:true}}};A.apApply(s);assert.equal(s.apState.reason,'unsupported-browser');assert(!g.classList.contains('k2ag-appearance'));supported=true});
check('Native computed toolbar accent is used when no Style Profile token is available',()=>{const g=node({bg:'#ffffff',fg:'#334155'}),toolbar=node({bg:'#7843b6'});g.querySelector=sel=>sel.startsWith('.grid-toolbars')?toolbar:null;const p=A.apPalette(g);assert.equal(p.accent,'#7843b6');assert.equal(p.accentSource,'computed:toolbar-background');assert(A.apContrast(p.accent,p.accentText)>=4.5)});
check('Neutral native profile reports fallback rather than pretending to inherit an accent',()=>{const g=node({bg:'#ffffff',fg:'#334155',border:'#cccccc'});assert.equal(A.apPalette(g).accentSource,'fallback')});
check('Unavailable canvas color expression does not leak parser sentinel into the palette',()=>{const g=node({'--x-accent':'color-mix(in srgb, red, white)','--x-button-primary-bg':'#16745a',bg:'#ffffff'});const p=A.apPalette(g);assert.equal(p.accent,'#16745a');assert.equal(p.accentSource,'token:--x-button-primary-bg')});
check('Native Main Accent role takes priority over generic Engine/KEDS color',()=>{const g=node({'--MAIN-ACCENT-COLOR':'#16745a','--x-accent':'#1765a5','--MainContentBackgroundColor':'#f0f5f4','--ContentTextColor':'#263238','--GridBorderColor':'#c2d3ce'});const p=A.apPalette(g);assert.equal(p.accent,'#16745a');assert.equal(p.accentSource,'token:--MAIN-ACCENT-COLOR');assert.equal(p.surface,'#f0f5f4');assert.equal(p.text,'#263238');assert.equal(p.border,'#c2d3ce')});
check('Case-preserved camelCase Style Profile role is discovered',()=>{const g=node({'--MainAccentColor':'#9a3412','--MainContentBackgroundColor':'#ffffff'});const p=A.apPalette(g);assert.equal(p.accent,'#9a3412');assert.equal(p.accentSource,'token:--MainAccentColor');assert(A.apContrast(p.accent,p.accentText)>=4.5)});
check('Ignore warning, hover and Engine-generated variables as primary accents',()=>{const g=node({'--warning-color':'#b91c1c','--primary-accent-hover':'#ff0000','--k2ag-ap-accent':'#9a3412',bg:'#ffffff'});assert.equal(A.apPalette(g).accentSource,'fallback')});
const k2Profiles=require('./fixtures/k2-style-profiles.json');
for(const [i,snapshot] of k2Profiles.entries())check('Actual K2 Style Profile '+(i+1)+' uses exact native roles',()=>{
 const g=node({...snapshot,'--x-accent':'#1765a5',bg:'#ffffff',fg:'#4d4d4d',border:'#8a8a8a'});
 const p=A.apPalette(g);
 assert.equal(p.accent,snapshot['--k2-main-accent-color']);
 assert.equal(p.accentSource,'token:--k2-main-accent-color');
 assert.equal(p.surface,snapshot['--list-background-color']);
 assert.equal(p.text,snapshot['--list-item-text-color']);
 assert.equal(p.border,snapshot['--list-border-color']);
 assert.equal(p.titleText,snapshot['--heading2-text-color']);
 assert.equal(p.titleTextSource,'token:--heading2-text-color');
 assert(A.apContrast(p.accent,p.accentText)>=4.5);
 assert(A.apContrast(p.titleText,p.surface)>=4.5);
});
check('Direct K2 token access works even if CSSStyleDeclaration does not enumerate custom properties',()=>{
 const old=context.getComputedStyle;
 try{context.getComputedStyle=n=>({getPropertyValue:k=>n.palette[k]||'',backgroundColor:'#ffffff',color:'#4d4d4d'});
 assert.equal(A.apPalette(node(k2Profiles[0])).accent,'#8439a6');
 }finally{context.getComputedStyle=old}
});
check('Title contrast falls back when the supplied heading token is unreadable',()=>{
 const g=node({'--k2-main-accent-color':'#ec9b30','--list-background-color':'#ffffff','--heading2-text-color':'#ffffff',bg:'#ffffff',fg:'#334155'});
 const p=A.apPalette(g);assert(A.apContrast(p.titleText,p.surface)>=4.5);assert.notEqual(p.titleText,'#ffffff');
});

check('Native gray View band and nested wrapper cannot override the selected header surface',()=>{
 const g=node({'--list-background-color':'#ffffff','--k2-main-accent-color':'#8439a6','--heading2-text-color':'#59306c'}),header=node({bg:'#c8c8c8'}),wrapper=node({bg:'#c8c8c8'});g.querySelector=k=>k==='.grid-header'?header:null;header.querySelector=k=>k==='.grid-header-text-wrapper'?wrapper:null;
 const state={g,config:{appearance:{enabled:true,preset:'modern'}}};A.apApply(state);assert.equal(state.apState.palette.titleBg,'#f5eff8');assert.equal(state.apState.palette.titleBgSource,'header:tinted');assert.equal(g.styleMap.get('--k2ag-ap-view-title-bg'),'var(--k2ag-ap-header-bg)');
 assert.equal(state.apState.palette.titleText,'#59306c');
 state.config.appearance.header={surface:'accent'};A.apApply(state);assert.equal(state.apState.palette.titleBg,'#8439a6');assert.equal(state.apState.palette.titleText,'#ffffff');assert.equal(g.styleMap.get('--k2ag-ap-view-title-fg'),'#ffffff');
 state.config.appearance.header.surface='surface';A.apApply(state);assert.equal(state.apState.palette.titleBg,'#ffffff');assert.equal(state.apState.palette.titleText,'#59306c');
 A.apClear(state);assert(!g.styleMap.has('--k2ag-ap-view-title-bg'));
});
check('Dark profile and light accent maintain contrast in all three header modes',()=>{
 const g=node({'--list-background-color':'#172233','--k2-main-accent-color':'#a78bfa','--heading2-text-color':'#d2b5fa','--list-item-text-color':'#e4eaf4'}),state={g,config:{appearance:{enabled:true,header:{surface:'surface'}}}};
 for(const mode of ['surface','tinted','accent']){state.config.appearance.header.surface=mode;A.apApply(state);const p=state.apState.palette;assert(A.apContrast(p.titleText,p.titleBg)>=4.5);assert.equal(p.titleBgSource,'header:'+mode);}
 assert.equal(state.apState.palette.titleBg,'#a78bfa');assert.equal(state.apState.palette.titleText,'#172233');
});
check('Header palette changes with Style Profile and does not sample the native title background',()=>{
 const g=node({'--list-background-color':'#ffffff','--k2-main-accent-color':'#8439a6'}),state={g,config:{appearance:{enabled:true,preset:'contrast'}}};A.apApply(state);assert.equal(state.apState.palette.titleBg,'#8439a6');
 g.palette['--k2-main-accent-color']='#22765c';state.apPaletteDirty=true;A.apApply(state);assert.equal(state.apState.palette.titleBg,'#22765c');assert(A.apContrast(state.apState.palette.titleText,state.apState.palette.titleBg)>=4.5);
});
// Frame tests use a minimal structural child list; actual CSS paint is a browser check.
function section(name,opts={}){
 const x=node();x.classList.add(name);x.hidden=!!opts.hidden;x.computed=opts;
 x.getBoundingClientRect=()=>({height:opts.height??40});return x;
}
function edgeFixture(children){
 const g=node();g.children=children;const s={g,config:{appearance:{enabled:true}}};
 A.apApply(s);return s;
}
function edges(s){return [s.g.children.find(x=>x.classList.contains('k2ag-ap-edge-top')),s.g.children.find(x=>x.classList.contains('k2ag-ap-edge-bottom'))]}
function withEdgeStyles(fn){
 const old=context.getComputedStyle;
 try{context.getComputedStyle=n=>Object.assign(old(n),{display:n.computed?.display||'block',visibility:n.computed?.visibility||'visible',position:n.computed?.position||'static'});fn()}finally{context.getComputedStyle=old}
}
check('Absent native header is recognized as titleless',()=>assert.equal(A.apHeaderEmpty(node()),true));
check('Titleless KPI grid rounds aggregation on top and pager below',()=>withEdgeStyles(()=>{
 const h=section('grid-header'),k=section('k2ag-aggregate'),t=section('grid-toolbars'),b=section('grid-body'),p=section('k2ag-pager'),s=edgeFixture([h,k,t,b,p]);s.g.setAttribute('data-k2ag-ap-empty-header','true');
 A.apEdges(s);assert.deepEqual(edges(s),[k,p]);assert(!h.classList.contains('k2ag-ap-edge-top'));
}));
check('Without KPI or pager, toolbar and native body receive the edge markers',()=>withEdgeStyles(()=>{
 const h=section('grid-header'),k=section('k2ag-aggregate',{hidden:true}),t=section('grid-toolbars'),b=section('grid-body'),p=section('k2ag-pager',{display:'none'}),s=edgeFixture([h,k,t,b,p]);s.g.setAttribute('data-k2ag-ap-empty-header','true');
 A.apEdges(s);assert.deepEqual(edges(s),[t,b]);
 t.computed.display='none';A.apEdges(s);assert.deepEqual(edges(s),[b,b]);assert(!t.classList.contains('k2ag-ap-edge-top'));
}));
check('Card mode, zero-height sections and bottom summary are handled without including popup nodes',()=>withEdgeStyles(()=>{
 const body=section('grid-body',{height:0}),cards=section('k2ag-cards'),popup=section('k2ag-column-menu'),summary=section('k2ag-aggregate'),p=section('k2ag-pager',{position:'absolute'}),s=edgeFixture([body,cards,summary,p,popup]);
 A.apEdges(s);assert.deepEqual(edges(s),[cards,summary]);summary.hidden=true;A.apEdges(s);assert.deepEqual(edges(s),[cards,cards]);
}));
check('Collapsed titled View rounds both ends of the header and restores original edges on expansion',()=>withEdgeStyles(()=>{
 const h=section('grid-header'),b=section('grid-body'),p=section('k2ag-pager'),s=edgeFixture([h,b,p]);s.g.setAttribute('data-k2ag-ap-empty-header','false');
 A.apEdges(s);assert.deepEqual(edges(s),[h,p]);s.g.classList.add('k2ag-view-collapsed');A.apEdges(s);assert.deepEqual(edges(s),[h,h]);
 s.g.classList.remove('k2ag-view-collapsed');A.apEdges(s);assert.deepEqual(edges(s),[h,p]);assert(!h.classList.contains('k2ag-ap-edge-bottom'));
}));
check('Replacing sections or reverting to Native clears both edge classes',()=>withEdgeStyles(()=>{
 const a=section('grid-body'),b=section('k2ag-pager'),s=edgeFixture([a,b]);A.apEdges(s);assert.deepEqual(edges(s),[a,b]);s.g.children=[b];A.apEdges(s);assert(!a.classList.contains('k2ag-ap-edge-top'));assert.deepEqual(edges(s),[b,b]);
 s.config.appearance={enabled:false};A.apApply(s);assert.deepEqual(edges(s),[undefined,undefined]);assert.equal(s.apEdges,null);
}));

console.log(n+' checks passed.');
