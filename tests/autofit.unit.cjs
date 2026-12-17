// Run against the exact distributed Engine. Simulated computed style / canvas
// metrics exercise width arithmetic and API/event dispatch; not a browser test.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const engine=fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../engine/k2ag.engine.js'),'utf8');
const resize=engine.slice(engine.indexOf('function resizeWidth(s,key,width)'),engine.indexOf('function moveResize(e)'));
const fit=engine.slice(engine.indexOf('function fitPx(v)'),engine.indexOf('function syncCollapse(s)'));
assert(resize.includes('layoutGrid(s)'));assert(fit.includes('function doubleResize(e)'));
function node(name,style={},text='',children=[]){
 const x={name,st:{display:'block',fontSize:'16px',fontWeight:'400',fontStyle:'normal',fontFamily:'Poppins',...style},children,attrs:new Map(),classes:new Set(),textContent:text,parentElement:null,hidden:false,clientWidth:100,scrollWidth:100,rectWidth:0};
 x.classList={contains:k=>x.classes.has(k)};x.style={getPropertyValue:k=>x.st[k]||''};x.getAttribute=k=>x.attrs.get(k)??null;x.getBoundingClientRect=()=>({width:x.rectWidth});
 for(const c of children)c.parentElement=x;
 return x;
}
function find(x,selector){const name=selector.slice(1);for(const ch of x.children){if(ch.name===name)return ch;const result=find(ch,selector);if(result)return result}return null}
const canvas={font:'',direction:'ltr',measureText(v){const size=Number(this.font.match(/([\d.]+)px/)?.[1]||13),weight=Number(this.font.match(/\b(\d{3})\b/)?.[1]||400);return {width:Array.from(v).length*size*.5*(weight>=600?1.1:1)}}};
let saves=0,layouts=0,syncs=0,hit=null,clears=0;
const ctx={document:{createElement:()=>({getContext:()=>canvas})},
 getComputedStyle:(n,pseudo)=>pseudo?n.pseudo||n.st:n.st,
 q:find,qa:(g)=>g.headers,rows:g=>g.rows,cell:(r,i)=>r.cells.get(i),positive:(v,d)=>Number(v)>0?Number(v):d,
 layoutGrid(s){layouts++;for(const c of s.layoutInfo.columns)c.width=s.widthOverrides.get(c.key)??c.width},
 syncColumnSummary:()=>syncs++,prefSave:()=>saves++,resizeHit:()=>hit,clearResizeHover:()=>clears++};
vm.createContext(ctx);vm.runInContext(resize+';'+fit+';this.api={fitResize,fitCellWidth,fitTextWidth,fitAlongPath,doubleResize}',ctx);
const A=ctx.api;
function header(txt,style={}){
 const label=node('grid-column-header-text',{fontSize:'13px',fontWeight:'650',...style},txt);
 const icon=node('k2gf-icon',{display:'inline-flex',width:'26px',boxSizing:'border-box'});icon.rectWidth=26;
 const content=node('grid-column-header-cell-content',{display:'flex',columnGap:'2px'},txt,[label,icon]);
 const wrap=node('grid-column-header-cell-wrapper',{paddingLeft:'3px',paddingRight:'3px'},txt,[content]);
 const box=node('grid-column-header-cell',{paddingLeft:'12px',paddingRight:'12px'},txt,[wrap]);
 const td=node('td',{borderLeftWidth:'1px',borderRightWidth:'1px'},txt,[box]);
 td.attrs.set('aria-colindex','2');return td;
}
function cell(txt,{native=false,fontSize='16px',fontWeight='400',mode=null,hidden=false}={}){
 const label=node('runtime-list-item',{display:'inline-block',paddingLeft:native?'0px':'3px',paddingRight:native?'0px':'3px',marginLeft:native?'0px':'2px',marginRight:native?'0px':'2px',fontSize,fontWeight},txt);
 const wrap=node('grid-content-cell-wrapper',{paddingLeft:native?'0px':'6px',paddingRight:native?'0px':'6px'},txt,[label]);
 if(mode){
  wrap.classes.add('k2ag-bool');wrap.attrs.set('data-k2ag-bool-mode',mode);wrap.attrs.set('data-k2ag-bool-label',txt);
  wrap.pseudo={fontSize,fontWeight:mode==='badge'?'500':fontWeight,fontFamily:'Poppins',paddingLeft:mode==='badge'?'9px':'0px',paddingRight:mode==='badge'?'9px':'0px',width:mode==='icon'?'20px':'auto',boxSizing:'content-box'};
 }
 const inner=node('grid-content-cell',{paddingLeft:native?'4px':'12px',paddingRight:native?'4px':'12px'},txt,[wrap]);
 const td=node('td',{borderLeftWidth:'1px',borderRightWidth:'1px'},txt,[inner]);
 if(hidden){for(const n of [td,inner,wrap,label]){n.clientWidth=0;n.scrollWidth=0}}
 return {td,wrap,label};
}
function fixture(cells,h=header('Vendor Name'),width=150){
 const columns=[{key:'vendor',title:h.textContent,width}],g={headers:[h],rows:cells.map(c=>({cells:new Map([[1,cell('Wrong column').td],[2,c.td]])}))};
 return {g,layoutInfo:{columns},config:{appearance:{enabled:true},horizontalScroll:{enabled:true},columnResize:{enabled:true}}};
}
let n=0;function check(name,fn){fn();n++;console.log('PASS',name)}
check('Modern style measures actual label and all nested K2 paddings/borders/margins',()=>{
 const c=cell('Blue Horizon Supplies'),s=fixture([c]);
 const text='Blue Horizon Supplies'.length*8; // demo CSS font metrics
 assert.equal(A.fitAlongPath(c.label,c.td),48);
 assert(A.fitResize(s,'vendor'));assert.equal(s.widthOverrides.get('vendor'),text+54);
 assert(s.widthOverrides.get('vendor')>text+24);
});
check('All 250 loaded rows including a hidden longest record are considered',()=>{
 const list=Array.from({length:249},()=>cell('Apex Services'));
 list.push(cell('International Procurement and Global Trading Company',{hidden:true}));
 const s=fixture(list);A.fitResize(s,'vendor');
 assert(s.widthOverrides.get('vendor')>=list[249].label.textContent.length*8+54);
});
check('Logical aria-colindex prevents measuring a different column after reordering',()=>{
 const s=fixture([cell('Long vendor name that must be measured')]);A.fitResize(s,'vendor');assert(s.widthOverrides.get('vendor')>300);
});
check('Header includes real filter icon, gap and nested padding with no rows',()=>{
 const h=header('Long Vendor Header',{letterSpacing:'1px',textTransform:'uppercase'}),s=fixture([],h);
 const expected=A.fitTextWidth(canvas,h.children[0].children[0].children[0].children[0].st,h.textContent)+66;
 A.fitResize(s,'vendor');assert.equal(s.widthOverrides.get('vendor'),Math.ceil(expected));
});
check('Native appearance retains the existing minimum cell allowance',()=>{
 const c=cell('International Procurement',{native:true}),s=fixture([c]);s.config.appearance.enabled=false;A.fitResize(s,'vendor');
 assert.equal(s.widthOverrides.get('vendor'),c.label.textContent.length*8+24);
});
check('Actual formatted label font takes precedence over wrapper font',()=>{
 const c=cell('Conditional bold text',{fontSize:'19px',fontWeight:'700'});const s=fixture([c]);A.fitResize(s,'vendor');
 assert.equal(s.widthOverrides.get('vendor'),Math.ceil(c.label.textContent.length*9.5*1.1+54));
});
check('Genuine DOM overflow protects against differences in intrinsic canvas measurement',()=>{
 const c=cell('Blue Horizon Supplies');c.label.clientWidth=120;c.label.scrollWidth=250;const s=fixture([c]);A.fitResize(s,'vendor');
 assert.equal(s.widthOverrides.get('vendor'),250-6+54);
});
check('AutoFit can shrink a previously wider column instead of assuming its current width',()=>{
 const c=cell('Blue Horizon Supplies');c.label.clientWidth=600;c.label.scrollWidth=600;const s=fixture([c],header('Vendor Name'),700);A.fitResize(s,'vendor');
 assert(s.widthOverrides.get('vendor')<300);
});
check('Boolean badges use actual pseudo-element font and badge padding',()=>{
 const c=cell('Approved by Management',{mode:'badge'});const w=A.fitCellWidth(canvas,c.td,c.wrap);
 assert(w>c.wrap.textContent.length*8+42);
});
check('Boolean icon sizing uses configured icon width and actual cell padding without measuring raw true/false',()=>{
 const c=cell('Absolutely enormous hidden label',{mode:'icon'});const w=A.fitCellWidth(canvas,c.td,c.wrap);
 assert(w>=20+24);assert(w<100);
});
check('Native limits continue to constrain AutoFit',()=>{
 const s=fixture([cell('A'.repeat(250))]);s.config.columnResize.maxWidth=260;s.config.horizontalScroll.maxColumnWidth=300;
 A.fitResize(s,'vendor');assert.equal(s.widthOverrides.get('vendor'),260);
});
check('Double-click uses the same AutoFit path and respects autoFitOnDoubleClick=false',()=>{
 const s=fixture([cell('Blue Horizon Supplies')]);hit={s,col:s.layoutInfo.columns[0]};let prevented=0,stopped=0;const e={preventDefault:()=>prevented++,stopImmediatePropagation:()=>stopped++};
 A.doubleResize(e);assert.equal(prevented,1);assert.equal(stopped,1);assert.equal(clears,1);assert(s.widthOverrides.get('vendor')>190);
 const before=saves;s.config.columnResize.autoFitOnDoubleClick=false;A.doubleResize(e);assert.equal(saves,before);assert.equal(prevented,1);
});
check('Arabic and multiline values are measured without relying on visible rendered rows',()=>{
 const c=cell('شركة الخليج للتقنية\nBlue Horizon Supplies',{hidden:true}),s=fixture([c]);
 A.fitResize(s,'vendor');assert(s.widthOverrides.get('vendor')>=Math.max('شركة الخليج للتقنية'.length,'Blue Horizon Supplies'.length)*8+54);
});
assert.equal(saves,layouts);assert.equal(saves,syncs);
console.log(n+' AutoFit checks passed.');
