(function(){if(typeof document==='undefined'||typeof document.querySelector!=='function'||typeof getComputedStyle!=='function')return;function fit(){var n=document.querySelector('.dm-bottom-nav');if(!n)return;var fixed=getComputedStyle(n).position==='fixed';var h=fixed?Math.ceil(n.getBoundingClientRect().height)+(innerWidth>=900?20:6):0;if(h)document.documentElement.style.setProperty('--nav-h',h+'px');}
try{fit();addEventListener('resize',fit);addEventListener('load',fit);}catch(e){}if(window.ResizeObserver){var n=document.querySelector('.dm-bottom-nav');if(n)new ResizeObserver(fit).observe(n);}})();
(function(){
'use strict';
const GAP=window.AT_GAP_V74||{sub:(p,r)=>r,facts:r=>r,code:()=>false,no:()=>false,note:(p,o)=>o,exact:()=>false,summary:(k,p,o)=>o,bucket:()=>''};
const DM=window.AT_DM,CATS=window.AT_CATEGORIES,L=window.AT_CATALOG_LOOKUP;
const root=document.getElementById('dm-main'),params=new URLSearchParams(location.search);
const title='臺東輔具電子型錄';
const get=k=>params.get(k)||'';
const cat=Object.keys(DM.names).includes(get('cat'))?get('cat'):'';
const powerMode=cat==='power', PP=window.AT_DM_POWER_POLICY, SR=window.AT_SERVICE_ROUTES;
const priorRentalLink=powerMode&&get('scheme')==='ec11';
const powerType=powerMode&&['14','15','pending'].includes(get('scheme'))?get('scheme'):'';
const powerPart=powerMode&&PP.options.some(([n])=>n===get('part'))?get('part'):'';
const powerParams=()=>({scheme:filters.scheme,part:filters.part});
const MP=window.AT_DM_MOBILITY_POLICY, B=window.AT_DM_BATH, bathMode=cat==='bath';
const H=window.AT_DM_HOIST, hoistMode=cat==='hoist';
const hoistPath=hoistMode&&get('path')==='sling'?'sling':'';
const hoistKind=hoistMode&&!hoistPath&&H.types.some(([k])=>k===get('kind'))?get('kind'):'';
const T=window.AT_DM_TRANSFER, transferMode=cat==='transfer';
const transferUse=transferMode&&T.situations.some(([k])=>k===get('task'))?get('task'):'';
const transferKind=transferMode&&T.types.some(([k])=>k===get('shape'))?get('shape'):'';
const S=window.AT_DM_SMART, smartMode=cat==='smart';
const smartUse=smartMode&&S.situations.some(([k])=>k===get('need'))?get('need'):'';
const smartGroup=smartMode&&S.modes.some(([k])=>k===get('record'))?get('record'):'';
const smartCode=smartMode&&Object.hasOwn(S.classes,get('ei'))?get('ei'):'';
const CBed=window.AT_DM_BED, bedMode=cat==='bed';
const bedChoice=bedMode&&CBed.features.some(([k])=>k===get('adjust'))?get('adjust'):'';
const A=window.AT_DM_MATTRESS, airMode=cat==='mattress';
const airChoice=airMode&&A.features.some(([k])=>k===get('air'))?get('air'):'';
const U=window.AT_DM_CUSHION, cushionMode=cat==='cushion';
const SC=window.AT_DM_SCOOTER, scooterMode=cat==='scooter';
const scooterW=scooterMode&&SC.wheels.some(([k])=>k===get('wheels'))?get('wheels'):'';
const scooterH=scooterMode&&SC.handling.some(([k])=>k===get('carry'))?get('carry'):'';
const cushionKinds=[['air','所有氣囊'],...U.families];
const cushionKind=cushionMode&&cushionKinds.some(([k])=>k===get('fill'))?get('fill'):'';
const cushionWidth=cushionMode&&U.widths.some(([k])=>k===get('width'))?get('width'):'';
const codeChoices=cushionMode?U.opts:airMode?A.opts:bedMode?CBed.opts:bathMode?B.opts:hoistMode?H.opts:transferMode?T.opts:MP.options[cat];
const bathUse=bathMode&&(get('use')==='wash'||B.uses.some(([k])=>k===get('use')))?get('use'):'';
const bathWheel=bathMode&&B.wheels.some(([k])=>k===get('wheel'))?get('wheel'):'';
const policy=codeChoices&&Object.values(codeChoices).flat().some(([id])=>id===get('policy'))?get('policy'):'';
const q=get('q').trim().slice(0,120);
const catGroup=DM.groups[cat]?.slice(1).concat(DM.mobilityGroup).includes(get('group'))?get('group'):'';
const caneMode=cat==='walker'&&catGroup==='拐杖';
const mobilityMode=cat==='walker'&&catGroup===DM.mobilityGroup;
const typeOptions=cat==='wheelchair'?DM.wheelTypes:caneMode?DM.caneKinds:mobilityMode?DM.mobilityKinds:[];
const legacyCaneType=caneMode&&typeOptions.some(([k])=>k===get('feat'))?get('feat'):'';
const bodyType=typeOptions.some(([k])=>k===get('body'))?get('body'):legacyCaneType;
const verified=get('evidence')==='exact'?'exact':'';
const featureKeys=DM.featureOptions(cat,catGroup);
const feat=(featureKeys.some(([key])=>key===get('feat'))||cat==='wheelchair'&&get('feat')==='posture')?get('feat'):'';
// v111: multiple values are explicit repeated URL keys. Type alternatives union;
 // independent capabilities intersect. Navigation groups remain separate.
 const optionSets={
  body:typeOptions,feat:[...featureKeys,...(cat==='wheelchair'?[['posture','仰躺或傾倒']]:[])],
  policy:codeChoices?Object.values(codeChoices).flat():[],
  scheme:powerMode?[...PP.types,['pending','還不能確定身障款別']]:[],part:powerMode?PP.options:[],
  use:bathMode?[['wash','可坐著洗澡'],...B.uses]:[],wheel:bathMode?B.wheels:[],
  kind:hoistMode&&!hoistPath?H.types:[],task:transferMode?T.situations:[],shape:transferMode?T.types:[],
  need:smartMode?S.situations:[],record:smartMode?S.modes:[],ei:smartMode?Object.entries(S.classes).map(([k,l])=>[k,k+' '+l]):[],
  adjust:bedMode?CBed.features:[],air:airMode?A.features:[],
  fill:cushionMode?cushionKinds:[],width:cushionMode?U.widths:[],
  wheels:scooterMode?SC.wheels:[],carry:scooterMode?SC.handling:[]
 };
 const filters=Object.fromEntries(Object.entries(optionSets).map(([k,values])=>[k,[...new Set(params.getAll(k).filter(v=>values.some(([id])=>id===v)))]]));
 if(!filters.body.length&&legacyCaneType)filters.body=[legacyCaneType];
 const filterKeys=Object.keys(optionSets);
 const filterCount=Object.values(filters).reduce((n,v)=>n+v.length,0)+(verified?1:0);
 const dictionary=Object.fromEntries(Object.keys(DM.names).map(k=>[k,{items:CATS[k==='power'?'wheelchair':k].items.concat(DM.extraItems[k]||[]).filter(p=>DM.scope(k,p)).map(p=>({...p,model:L.verifiedModel(p)||DM.model(k,p),searchAliases:k==='smart'?S.aliases(p):k==='power'&&p.id==='康揚::KP-25.2'?[...(p.searchAliases||[]),'KP-25.2-16','KP-25.2-18']:p.searchAliases}))}]));
const lookup=L.makeIndex(dictionary,DM.names);
const byId=new Map(Object.entries(dictionary).flatMap(([k,x])=>x.items.map(p=>[p.id,{k,p}])));
const MERGED=window.AT_MERGED_IDS||{};
const canon=id=>MERGED[id]||id;
const hiddenEntry=x=>!!(x&&(x.k==='bath'&&GAP.bathProof?.(x.p)?.hide||GAP.transferHoistProof?.(x.p)?.hide));
const chosen=get('item')&&byId.get(canon(get('item')));
const pickCount=new Set(new URLSearchParams(location.search).getAll('pick').map(canon)).size;
const pair=[...new Set(new URLSearchParams(location.search).getAll('pick').map(canon))].slice(0,2).map(id=>byId.get(id)).filter(x=>x&&!hiddenEntry(x));
const storeKey='at_dm_compare_dec16';
let selectionKey=chosen?.k||cat||globalSelectionKey();
let selected=readSelection();
function allSelections(){
 const value=JSON.parse(sessionStorage.getItem(storeKey)||'{}');
 if(Array.isArray(value))return Object.fromEntries(Object.keys(DM.names).map(k=>[k,value.filter(id=>byId.get(id)?.k===k).slice(0,2)]));
 return value&&typeof value==='object'?value:{};
}
function readSelection(key=selectionKey){
 if(!key)return [];
 try {const value=allSelections()[key];return Array.isArray(value)?[...new Set(value.map(canon))].filter(id=>byId.get(id)?.k===key&&!hiddenEntry(byId.get(id))).slice(0,2):[];}catch{return [];}
}
function globalSelectionKey(){
 try{
  const value=allSelections();
  return (DM.names[value._active]&&readSelection(value._active).length?value._active:'')||Object.keys(DM.names).find(k=>readSelection(k).length)||'';
 }catch{return '';}
}
function persist(){
 if(!selectionKey)return;
 try{const value=allSelections();value[selectionKey]=selected;value._active=selectionKey;sessionStorage.setItem(storeKey,JSON.stringify(value));}catch{}
}
function esc(x){return String(x??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[s]);}
function link(x={}){
 const p=new URLSearchParams();
 if(x.cat===cat&&cat){
  const prefix=hoistMode?{path:hoistPath,kind:filters.kind}:smartMode?{need:filters.need,record:filters.record,ei:filters.ei}:scooterMode?{wheels:filters.wheels,carry:filters.carry}:cushionMode?{fill:filters.fill,width:filters.width}:airMode?{air:filters.air}:bedMode?{adjust:filters.adjust}:transferMode?{task:filters.task,shape:filters.shape}:bathMode?{use:filters.use,wheel:filters.wheel}:{};
  x={...prefix,...x};
  for(const k of filterKeys)if(x[k]===undefined&&filters[k].length)x[k]=filters[k];
 }
 Object.entries(x).forEach(([k,v])=>{if(Array.isArray(v))v.forEach(id=>{if(id)p.append(k,id)});else if(v)p.set(k,v);});
 return 'dm.html'+(p.size?'?'+p:'');
}
function filterTarget(st=filters,over={}){
 return {cat,q,group:catGroup,path:hoistPath,evidence:verified,...st,...over};
}
function resetTarget(over={}){
 const blank=Object.fromEntries(filterKeys.map(k=>[k,[]]));
 return filterTarget(blank,{evidence:'',q:'',...over});
}
function toggled(st,key,id){return {...st,[key]:st[key].includes(id)?st[key].filter(x=>x!==id):[...st[key],id]};}
function returnTo(k){
 return link({cat:get('from')==='search'?'':k,q,group:catGroup,body:filters.body,feat:filters.feat,evidence:verified,...powerParams(),limit:get('limit')});
}
function itemHref(k,p){return link({cat:k,item:p.id,from:!cat||get('from')==='search'?'search':'',q,group:catGroup,body:filters.body,feat:filters.feat,evidence:verified,...powerParams(),limit:get('limit')});}
function dmName(p){if(GAP.transferHoistProof?.(p)?.display)return GAP.transferHoistProof(p).display;if(SC.get(p))return SC.get(p).title;if(U.get(p))return U.get(p).title;if(A.get(p)?.model==='TS-70H')return 'TS-70H 泡棉混合式氣墊床';return T.get(p)?.oldName?T.get(p).model+' '+(T.get(p).model==='TV-120-ST'?'Flyer 移位滑板':'任我行移位滑墊組'):DM.walkReview(p)?.name||p.name;}

const v101PowerExact={"必翔::888WA 電動輪椅":true,"必翔::888WNLL 電動輪椅":true,"利遊::JOY RIDER電動輪椅":true,"樂匠::電動輪椅 JoyRider JR05":true,"維順 Heartway::P23C 電動輪椅":false,"維順 Heartway::P13R 擺位電動輪椅":false,"維順 Heartway::P17R（擺位型）電動輪椅":false,"維順 Heartway::HP6RT 電動輪椅":false,"維順 Heartway::HP6R 電動輪椅":false,"國睦::多功能可調式電動輪椅 P200 豪華行":false};
const v101PowerShort={"必翔::888WA 電動輪椅":"臺灣核定原廠規格表，實車配置請確認","必翔::888WNLL 電動輪椅":"臺灣核定原廠規格表，實車配置請確認","利遊::JOY RIDER電動輪椅":"臺灣核定原廠規格表，實車配置請確認","樂匠::電動輪椅 JoyRider JR05":"臺灣核定原廠規格表，實車配置請確認","維順 Heartway::P23C 電動輪椅":"同型號政府登錄；完整原廠規格待確認","維順 Heartway::P13R 擺位電動輪椅":"同型號政府登錄；完整原廠規格待確認","維順 Heartway::P17R（擺位型）電動輪椅":"同型號政府登錄；完整原廠規格待確認","維順 Heartway::HP6RT 電動輪椅":"同型號政府登錄；完整原廠規格待確認","維順 Heartway::HP6R 電動輪椅":"同型號政府登錄；完整原廠規格待確認","國睦::多功能可調式電動輪椅 P200 豪華行":"政府登錄規格；原廠舊手冊有版本差異"};
function specOK(k,p){if(k==='cushion'&&(v104CushionOriginal[p.id]||v104CushionNoSource[p.id]))return v104CushionOriginal[p.id]?.kind==='exact';if(k==='bed'&&(v103BedOriginal[p.id]||v103BedNoSource[p.id]))return v103BedOriginal[p.id]?.kind==='exact';if(k==='power'&&Object.hasOwn(v101PowerExact,p.id))return v101PowerExact[p.id];if(k==='smart'&&GAP.smartProof?.(p))return p.sourceId===142||v102SmartOriginal[p.id]?.kind==='exact';if(k==='cushion'&&GAP.cushionProof?.(p))return GAP.cushionProof(p).original;if(k==='mattress'&&GAP.mattressProof?.(p))return GAP.mattressProof(p).original;if(GAP.withdrawn?.(p))return false;if(k==='scooter'||k==='power')return !!(DM.hasSpecs(k,p)||GAP.filled?.(p));if(k==='walker'){const m=DM.walkReview(p);if(m&&(m.url||m.basis==='family'))return true;}return !!DM.hasSpecs(k,p);}
function mdl(p){if(GAP.transferHoistProof?.(p)?.displayModel)return GAP.transferHoistProof(p).displayModel;const m=String(p&&p.model||'');return /未列|沒有列|版本另|系列名/.test(m)?((x=>x&&/版本另|系列名/.test(m)?x+'（版本請向廠商確認）':x)(m.replace(/[（(][^）)]*[）)]/g,'').replace(/^(入口網|官方)?(未列|沒有列).*$/,'').trim())):m;}
function type(p){return String(p.type||'').replace(/[（(][^）)]*[）)]/g,'');}
function activeKey(){return selectionKey;}
function comparisonHref(){return link({cat:activeKey(),from:!cat||get('from')==='search'?'search':'',q,group:catGroup,body:filters.body,feat:filters.feat,evidence:verified,...powerParams(),limit:get('limit'),pick:selected});}
function searchForm(){
 const hidden={cat,policy:filters.policy,use:filters.use,wheel:filters.wheel,path:hoistPath,kind:filters.kind,task:filters.task,shape:filters.shape,need:filters.need,record:filters.record,ei:filters.ei,adjust:filters.adjust,air:filters.air,fill:filters.fill,width:filters.width,wheels:filters.wheels,carry:filters.carry,body:filters.body,...powerParams(),group:catGroup,evidence:verified,feat:filters.feat};
 return '<form class="search" action="dm.html" method="get" role="search"><label for="dm-q">品牌、品名或型號</label>'+
 Object.entries(hidden).flatMap(([k,v])=>[].concat(v||[]).filter(Boolean).map(x=>'<input type="hidden" name="'+k+'" value="'+esc(x)+'">')).join('')+
 '<div class="fields"><input type="search" id="dm-q" name="q" maxlength="120" value="'+esc(q)+'" enterkeyhint="search" placeholder="例如：'+(cat==='wheelchair'?'舒弧3':powerMode?'Caneo RX 或 KP-25.2':bathMode?(bathUse==='wash'?'CC5050 或 9020':bathUse==='toilet'?'8700EB 或 JCS-102':'CC5050 或 8700EB'):hoistMode?'PL150NPY 或 YH207-3':transferMode?'TV-126 或 EZ-510':smartMode?'Tack GPS Plus 或 HIME-001-A':bedMode?'YH315 或 CK835':airMode?'悠悅 Plus 或 TS-30U':cushionMode?'GeLive 或 TS-R55':scooterMode?'HS-268 或 TE-888N':caneMode?'光星 7801':'光星 4081')+'" autocomplete="off"><button type="submit" class="primary">搜尋</button></div></form>';
}

const CAT_ICON={wheelchair:['#fff0e3','#c2410c','M10 3.5a1.5 1.5 0 1 0 0 .01M10 7v6h5l3 5M7.5 10.5a6 6 0 1 0 7.5 7.5'],power:['#fff0e3','#c2410c','M10 3.5a1.5 1.5 0 1 0 0 .01M10 7v6h5l3 5M7.5 10.5a6 6 0 1 0 7.5 7.5M19 3l-2 4h3l-2 4'],walker:['#e3f3ee','#2d8068','M6 21V9h12v12M6 13h12M9 9V5h6v4'],bath:['#e5f2fb','#176fa8','M5 11h14v3H5zM7 14l-1 7M17 14l1 7M7 11V5h10v6'],transfer:['#e3f3ee','#2d8068','M4 16h16M4 16l3-6h10l3 6M12 4v6'],hoist:['#f1eafa','#805cac','M5 21V4h12v3M17 7v4M13 11h8l-2 7h-4z'],smart:['#e5f2fb','#176fa8','M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 8v4l3 2'],bed:['#f8ecdf','#a96218','M3 18V8M3 14h18v4M21 18v-4M7 14V10h6v4'],mattress:['#f8ecdf','#a96218','M3 12c3-3 6 3 9 0s6 3 9 0M3 17c3-3 6 3 9 0s6 3 9 0M3 7c3-3 6 3 9 0s6 3 9 0'],cushion:['#fff0e3','#c2410c','M4 14h16v4H4zM6 14c0-3 12-3 12 0'],scooter:['#f1eafa','#805cac','M5 18a2 2 0 1 0 0 .01M18 18a2 2 0 1 0 0 .01M5 16h13l-2-6h-5M11 10V5h3']};
function catIcon(k){const c=CAT_ICON[k];return c?'<span class="dm-ico" aria-hidden="true" style="background:'+c[0]+'"><svg viewBox="0 0 24 24" fill="none" stroke="'+c[1]+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+c[2]+'"/></svg></span>':'';}
function directory(keepQuery=false){
 const hints={wheelchair:'自己推或由家人推',power:'用搖桿操控，先看門寬和轉彎空間',walker:'走路時需要支撐',bath:'坐著洗澡，或在床邊上廁所',transfer:'從床換到輪椅，或在床上翻身',hoist:'用機器協助移位，或查吊帶型號',smart:'找離床提醒、定位或遠端看視',bed:'在家照顧，想調整床高或抬起床背',mattress:'比較交替充氣與翻身輔助',cushion:'看坐墊寬度、厚度與材質',scooter:'外出代步，看大小及能不能收合'};
 return '<h2 id="dm-directory">按輔具種類找</h2><ul class="categories">'+Object.entries(DM.names).map(([k,name])=>'<li><a class="category-link" href="'+esc(link({cat:k,...(keepQuery&&q?{q}:{})}))+'">'+catIcon(k)+'<span class="dm-cat-text"><strong>'+name+'</strong><span class="muted">'+hints[k]+'</span></span></a></li>').join('')+'</ul>';
}
// v112: keyword category facets use the same index, including old identities only
// when the original search permits them; excluded records never become results.
let v112SearchRows;
function searchAcross(){
 if(!v112SearchRows)v112SearchRows=q?L.search(lookup,q).map(x=>byId.get(x.id)).filter(x=>x&&!hiddenEntry(x)):[];
 return v112SearchRows;
}
function searchCategoryFacets(){
 const all=searchAcross(),counts=Object.fromEntries(Object.keys(DM.names).map(k=>[k,0]));
 all.forEach(x=>counts[x.k]++);
 const matches=Object.entries(DM.names).filter(([k])=>counts[k]>0);
 return '<nav class="dm-search-scope" aria-labelledby="dm-search-scope-title"><h2 id="dm-search-scope-title">按種類縮小搜尋</h2><p class="muted">保留關鍵字「'+esc(q)+'」，選種類後可以再按功能、補助項目或型式篩選。</p><div class="actions">'+
 (cat?'<a class="action" data-search-cat="all" href="'+esc(link({q}))+'">全部搜尋結果（'+all.length+' 款）</a>':'<span class="dm-search-all">全部搜尋結果（'+all.length+' 款）</span>')+
 matches.map(([k,name])=>k===cat?'<span class="dm-search-all" aria-current="page">'+esc(name)+'（'+counts[k]+' 款）</span>':'<a class="action" data-search-cat="'+esc(k)+'" href="'+esc(link({cat:k,q}))+'">'+esc(name)+'（'+counts[k]+' 款）</a>').join('')+'</div>'+
 (!matches.length?'<p>這個關鍵字沒有找到款式。可檢查型號、試著縮短關鍵字，或改按輔具種類查找。</p>':'')+
 (cat?'<p class="muted">切換種類時清除原類別的篩選，保留搜尋文字。</p>':'')+
 '<a class="line-link" href="'+esc(link({}))+'">清除搜尋，按種類找</a></nav>';
}
const anyOf=(values,pred)=>!values.length||values.some(pred);
 const allOf=(values,pred)=>values.every(pred);
 function splitMatch(values,alternatives,pred){
  return anyOf(values.filter(x=>alternatives.includes(x)),pred)&&allOf(values.filter(x=>!alternatives.includes(x)),pred);
 }
 let baseRows=null;
 const codeCache=new Map();
 function cachedCode(k,p,id,strict=false){
  const key=k+'|'+p.id+'|'+id+'|'+strict;
  if(!codeCache.has(key))codeCache.set(key,strict?matchCode(k,p,id):matchAny(k,p,id));
  return codeCache.get(key);
 }
 function policiesMatch(k,p,selected,strict=false){
  if(!selected.length||!codeChoices)return true;
  const pred=id=>cachedCode(k,p,id,strict);
  const group=key=>selected.filter(id=>(codeChoices[key]||[]).some(([x])=>x===id));
  const l=group('ltc'),d=group('dis'),la=group('ltcAdd'),da=group('disAdd');
  // A sling is a distinct product, not a feature of the machine. Bed height options are alternatives.
  if(hoistMode)return anyOf([...l,...la],pred)&&anyOf([...d,...da],pred);
  const bedD=['125','126','127'];
  return anyOf(l,pred)&&anyOf(d,pred)&&allOf(la,pred)&&(bedMode?splitMatch(da,bedD,pred):allOf(da,pred));
 }
 function powerSetMatch(p,st,strict=false){
  const fn=strict?strictPower:matchesPower;
  const schemes=st.scheme.length?st.scheme:[''];
  return schemes.some(scheme=>st.part.length?st.part.every(part=>fn(p,scheme,part)):fn(p,scheme,''));
 }
 function rowsFor(st=filters,over={}){
  if(!baseRows)baseRows=(q?L.search(lookup,q):lookup.filter(x=>!x.old)).map(x=>byId.get(x.id)).filter(x=>x&&!hiddenEntry(x)&&(!cat||x.k===cat));
  const group=over.group===undefined?catGroup:over.group,path=over.path===undefined?hoistPath:over.path,evidence=over.evidence===undefined?verified:over.evidence;
  return baseRows.filter(({k,p})=>{
   if(group&&!DM.matchesGroup(p,group)||evidence&&!specOK(k,p))return false;
   if(!policiesMatch(k,p,st.policy))return false;
   if(powerMode&&!powerSetMatch(p,st))return false;
   if(bathMode&&(!anyOf(st.use.filter(x=>x!=='wash'),x=>B.matchesUse(p,x))||st.use.includes('wash')&&!B.matchesUse(p,'wash')||!anyOf(st.wheel,x=>B.info(p).wheel===x)))return false;
   if(hoistMode){
    const kind=H.get(p)?.kind||'';
    if(st.policy.length){if(!anyOf(st.kind,x=>kind===x))return false;}
    else if(path==='sling'){if(!q&&kind!=='sling')return false;}
    else if(!(kind!=='sling'&&anyOf(st.kind,x=>kind===x)||!st.kind.length&&q))return false;
   }
   if(transferMode){const x=T.get(p)||{use:[],kind:''};if(!allOf(st.task,y=>x.use.includes(y))||!anyOf(st.shape,y=>x.kind===y))return false;}
   if(smartMode&&(!allOf(st.need,x=>p.types.includes(x))||!anyOf(st.record,x=>p.statusGroup===x)||!anyOf(st.ei,x=>p.codes.includes(x))))return false;
   if(scooterMode&&(!SC.matches(p,'','')||!anyOf(st.wheels,x=>SC.matches(p,x,''))||!allOf(st.carry,x=>SC.matches(p,'',x))))return false;
   if(cushionMode&&(!U.matches(p,'','')||!anyOf(st.fill,x=>U.matches(p,x,''))||!anyOf(st.width,x=>U.matches(p,'',x))))return false;
   if(airMode&&!allOf(st.air,x=>A.matches(p,x)))return false;
   if(bedMode&&!splitMatch(st.adjust,['electric','manual','fixed'],x=>CBed.matches(p,x)))return false;
   if(!anyOf(st.body,x=>(caneMode?DM.caneKind(p):mobilityMode?DM.mobilityKind(p):DM.wheelType(p))===x))return false;
   if(!splitMatch(st.feat,['quadsmall','quadlarge','nowheel','fronttwo','fourwheel'],x=>DM.features(k,p).includes(x)))return false;
   return true;
  });
 }
const bedBody=a=>({l:a.l.includes('EH01')?a.l:[],d:a.d.includes('123')?a.d:[]});
function matchCode(k,p,id){
 if(GAP.exact&&GAP.exact(p))return GAP.code(p,id);
 if(GAP.no(p)&&!GAP.code(p,id))return false;
 const a=k==='bath'?B.lookup(p):k==='hoist'?H.lookup(p):k==='transfer'?T.lookup(p):k==='bed'?bedBody(CBed.lookup(p)):k==='mattress'?A.lookup(p):k==='cushion'?U.lookup(p):MP.lookup(k,p);return a.l.includes(id)||a.d.includes(id)||GAP.code(p,id);
}

function matchAny(k,p,id){return matchCode(k,p,id)||!!(GAP.poss&&GAP.poss(k,p,id));}
function mobilityPolicyMenu(){
 if(!codeChoices)return '';
 const option=([id,label])=>multiLink('policy',id,label+'（'+id.replace(/^0/,'')+'）',true);
 const sections=[['長照給付項目','ltc','ltcAdd'],['身障補助項目','dis','disAdd']];
 const allLabels=Object.values(codeChoices).flat();
 const off=rowsFor({...filters,policy:[]}).length;
 return '<nav class="dm-quick" aria-label="按補助項目查找"><p class="light-label">按長照或身障補助項目找</p>'+
 sections.map(([name,main,add])=>{
 const base=codeChoices[main]||[],extra=codeChoices[add]||[];
 return '<details'+([...base,...extra].some(([id])=>filters.policy.includes(id))?' open':'')+'><summary>'+name+'</summary>'+
 (base.length?'<p class="muted">本體（任一項即可）</p><div class="actions">'+base.map(option).join('')+'</div>':'')+
 (extra.length?'<p class="muted">'+(hoistMode?'吊帶另查，不是移位機本體。':bedMode?(main==='ltc'?'附加功能（需同時符合所選項目）':'附加功能（同選功能須符合；整床高度款別擇一）'):'附加功能（需同時符合所選項目）')+'</p><div class="actions">'+extra.map(option).join('')+'</div>':'')+'</details>';
 }).join('')+(filters.policy.length?'<p>目前：'+esc(allLabels.filter(([id])=>filters.policy.includes(id)).map(([id,label])=>label+'（'+id.replace(/^0/,'')+'）').join('、'))+'　'+QuickLink('清除補助項目條件',filterTarget({...filters,policy:[]}),false)+'</p>':'')+
 '<p class="muted"><strong>不套補助條件時共 '+off+' 款。下方款數是原廠資料已確認符合、和可能符合所選條件的款數；沒列出的款式不代表不符合補助。</strong> 長照與身障各自核對；同時選取只代表希望比對兩套條件，不代表可重複領取或個人核定。</p>'+
 (airMode?'<p class="muted">'+esc(A.abNote)+'</p>':'')+
 '<p class="muted">'+(bathMode?'本體依原廠用途查找，不是已通過補助規格；附加功能請另外確認實際配備。'+B.condition:'型式、實際配備與個人核定是不同的事。')+'</p>'+
 '<p><a class="line-link" href="'+esc(SR.urls.ltc)+'">查長照給付項目（衛福部長照管專員區）</a>　<a class="line-link" href="'+esc(SR.urls.disTable)+'">查身障補助基準表（全國法規資料庫）</a>　<a class="line-link" href="'+esc(SR.urls.crossTable)+'">查長照與身障對照表（衛福部）</a></p></nav>';
}
function strictPower(p,scheme,part){
 const v=GAP.powerProof?.(p);if(v){if(!scheme&&!part)return true;if(scheme==='pending')return !v.c.some(x=>x==='14'||x==='15')&&!part&&!p.govOnly;return (!scheme||v.c.includes(scheme))&&(!part||v.c.includes(part));}
 if(!scheme&&!part)return true;
 const x=GAP.no(p)?null:PP.get(p);
 return (!scheme||scheme==='pending'&&!x&&!p.govOnly||x?.code===scheme)&&(!part||Object.hasOwn(x?.extras||{},part));
}

function matchesPower(p,scheme,part){
 const v=GAP.powerProof?.(p);if(v){if(scheme==='pending')return strictPower(p,scheme,part);const all=[...v.c,...v.p];return (!scheme||all.includes(scheme))&&(!part||all.includes(part));}
 if(strictPower(p,scheme,part))return true;
 if(scheme==='pending')return false;
 const x=GAP.no(p)?null:PP.get(p),ok=id=>!!(GAP.poss&&GAP.poss('power',p,id));
 return (!scheme||x?.code===scheme||ok(scheme))&&(!part||Object.hasOwn(x?.extras||{},part)||ok(part));
}
function QuickLink(label,target,active){
 return '<a class="action'+(active?' primary':'')+'"'+(active?' aria-current="true"':'')+' href="'+esc(link(target)+'#dm-filters')+'">'+esc(label)+'</a>';
}
 function nextOption(key,id){
  const st=toggled(filters,key,id),over={};
  if(key==='policy'&&hoistMode){
   const sl=st.policy.some(x=>['ED08','57'].includes(x)),machine=st.policy.some(x=>!['ED08','57'].includes(x));
   if(sl&&!machine){over.path='sling';st.kind=[];}
   else if(machine)over.path='';
  }
  return {st,over};
 }
 function multiLink(key,id,label,subsidy=false){
  const on=filters[key].includes(id),{st,over}=nextOption(key,id);
  // For active controls show the current result; inactive controls show how many after adding.
  const counting=on?filters:st,rows=rowsFor(counting,on?{}:over),n=rows.length;
  let text=label+'（'+n+'）';
  if(subsidy){
   const exact=rows.filter(({k,p})=>key==='policy'?policiesMatch(k,p,counting.policy,true):powerSetMatch(p,counting,true)).length;
   text=label+'｜'+(n>exact?(exact?'已確認 '+exact+'＋':'')+'可能符合 '+(n-exact):'已確認 '+exact)+' 款';
  }
  // Preserve the old unavailable single-code state: no actionable subsidy option
  // if no product is known at all. Once a combination is selected, zero-result
  // choices are allowed so the user can inspect and undo the combination.
  if(!on&&!n&&!filterCount&&!catGroup&&!hoistPath&&(key==='policy'||key==='scheme'||key==='part'||key==='ei')){
   if(bathMode&&id==='169')return '<span class="muted">附輪（169）：目前還沒有查到任何一款同時有 2 輪可鎖固與骨盆帶，所以這一項不列款數。</span>';
   return '<span class="muted">'+esc(label+'：還沒有查到相符的款式')+'</span>';
  }
  const target=filterTarget(st,over);
  // Zero results remain clickable; the user can inspect/remove one condition instead of losing it.
  const href=link(target)+'#dm-filters';
  return '<a class="action'+(on?' primary':'')+'"'+(on?' aria-current="true"':'')+' data-choice-key="'+esc(key)+'" data-choice-value="'+esc(id)+'" data-choice-selected="'+String(on)+'" aria-label="'+esc((on?'取消：':'加入：')+text)+'" href="'+esc(href)+'">'+esc(text)+'</a>';
 }
 function optionsBlock(title,key,list,how,note=''){
  if(!list.length)return '';
  return '<nav class="dm-quick" aria-label="'+esc(title)+'"><p class="light-label">'+esc(title)+'</p><p class="muted dm-filter-rule">'+esc(how)+'</p><div class="actions">'+list.map(([id,label])=>multiLink(key,id,label)).join('')+'</div>'+(note?'<p class="muted">'+esc(note)+'</p>':'')+'</nav>';
 }
 function evidenceMenu(){
 const all=rowsFor(filters,{evidence:''}).length,have=rowsFor(filters,{evidence:'exact'}).length;
 return '<div class="actions dm-evidence-menu" aria-label="規格查詢方式">'+QuickLink(powerMode?'全部（'+all+'）':'全部款式',filterTarget(filters,{evidence:''}),!verified)+QuickLink(powerMode?'只看有原廠規格（'+have+'）':'只看有原廠規格的款式',filterTarget(filters,{evidence:'exact'}),!!verified)+'</div>';
 }
 function filter(){
  const OR='可複選，符合任一項即可。',AND='可複選，同時符合選取的功能。';
  if(scooterMode)return optionsBlock('想找哪種輪數？','wheels',SC.wheels,OR)+optionsBlock('在意怎麼收，或想先看轉彎空間？','carry',SC.handling,AND,SC.noteBase)+'<p>找用搖桿操控的款式？<a class="line-link" href="dm.html?cat=power">看電動輪椅</a></p>';
  if(cushionMode)return optionsBlock('想看哪種坐墊？','fill',cushionKinds,OR)+optionsBlock('知道座寬？先找接近的坐墊尺寸','width',U.widths,OR,'40／45 公分只列來源明載該公分的款式。16 吋是原廠標法，不一定等於 40 公分。找到後還要看座深、厚度和輪椅的實際可用空間。')+mobilityPolicyMenu();
  if(airMode)return optionsBlock('想找哪種氣墊床？','air',A.features,AND,'交替充氣與輔助翻身是不同功能，有些款式兩者都有。停電警報不代表床墊還能支撐，停電支撐也不等於主機繼續運作。')+mobilityPolicyMenu()+'<p>這裡比床墊；要找床架，請看 <a class="line-link" href="dm.html?cat=bed">居家照顧床</a>。</p>';
  if(bedMode)return optionsBlock('你希望床怎麼調整？','adjust',CBed.features.filter(([x])=>!['electric','manual','fixed'].includes(x)),AND)+optionsBlock('整床升降型式','adjust',CBed.features.filter(([x])=>['electric','manual','fixed'].includes(x)),OR,'整床升降是整個床面調高或調低，不是只抬背或抬腿。要搭移位機時，看床底淨空，不是床面高度。')+mobilityPolicyMenu()+'<p>這裡比床架；要找氣墊床，請看 <a class="line-link" href="dm.html?cat=mattress">氣墊床電子型錄</a>。</p>';
  if(smartMode)return optionsBlock('你想解決什麼狀況？','need',S.situations,AND,'會發離床提醒，不一定會幫忙翻身；查得到位置，也不一定會有人到場。')+optionsBlock('也可按官方資料找','record',S.modes,OR)+'<details'+(filters.ei.length?' open':'')+'><summary>按長照 EI 碼查找</summary>'+optionsBlock('長照 EI 碼','ei',optionSets.ei,OR)+'</details><p class="muted">LTCAT 是衛福部的長照輔具產品登錄平台。平台登錄、臺東備查與個人核定是三件事。本站未核實臺東有哪款可租。「標示購置」是單款明細欄位，不等於買了就能報補助。</p><a class="line-link" href="'+esc(S.registry)+'">看長照輔具平台（LTCAT）產品清單</a>　<a class="line-link" href="'+esc(S.sfaa)+'">看社家署一般輔具資料</a>　<a class="line-link" href="'+esc(S.local)+'">看臺東特約名冊（不是現貨）</a>';
  if(transferMode)return optionsBlock('你想幫忙做哪個動作？','task',T.situations,AND,'床上翻身跟躺著移到另一張床，是不同用途。')+'<p>要找接在機器上的吊帶，請看 <a class="line-link" href="dm.html?cat=hoist&amp;path=sling">移位機吊帶</a>。</p>'+optionsBlock('也可按輔具型式找','shape',T.types,OR)+mobilityPolicyMenu();
  if(hoistMode)return '<nav class="dm-quick" aria-label="按用途查移位機或吊帶"><p class="light-label">你想找什麼？</p><div class="actions">'+QuickLink('找移位機',filterTarget({...filters,kind:[],policy:[]},{path:''}),!hoistPath)+QuickLink('已有移位機，要換吊帶',filterTarget({...filters,kind:[],policy:[]},{path:'sling'}),!!hoistPath)+'</div>'+(hoistPath?'<p>先輸入機身銘牌上的型號，例如 PL150NPY。點進去看原廠有沒有列相容吊帶；也能直接依吊帶料號查。同品牌、同掛點數也不能互換，請以原廠確認的配對為準。</p>':optionsBlock('按構造找機型','kind',H.types,OR,'站立、軌道和擔架款不直接視為同一補助項目。'))+'</nav>'+mobilityPolicyMenu();
  if(bathMode)return optionsBlock('您想怎麼用？','use',B.uses,OR,'「洗澡／如廁兩用」是型式分類，仍可能有用途待核對的款式。「如廁用」是原廠未標示可洗澡。')+optionsBlock('是否只看原廠已確認可沐浴？','use',[['wash','可坐著洗澡']],'另外限制原廠已明示可沐浴；可與上述型式同時選。','只列原廠已明示可沐浴的款式，不是靠型式名稱推定。')+optionsBlock('椅腳有沒有輪子？','wheel',B.wheels,OR,B.condition)+mobilityPolicyMenu();
  if(powerMode)return '<nav class="dm-quick" aria-label="按身障購置補助項目查找"><p class="light-label">按身障購置補助項目找</p><p class="muted">'+OR+'</p><div class="actions">'+PP.types.map(([x,l])=>multiLink('scheme',x,l+'（'+x+'）',true)).join('')+'</div><p class="muted">按鈕上寫的是原廠資料已確認與可能符合的款數，不是個人補助核定。</p><p><a class="line-link" href="'+esc(PP.rule.dis)+'">查身障補助基準表</a>　<a class="line-link" href="'+esc(PP.rule.ltc)+'">查長照 EC11 給付規定</a></p>'+
    (priorRentalLink?'<p class="callout">這是舊的 EC11 連結。下面是產品型錄，不是可租型號清單。</p>':'')+
    '<details'+(filters.part.length?' open':'')+'><summary>再選身障配件（項次 16–21）</summary><p class="muted">'+AND+'</p><div class="actions">'+PP.options.map(([id,l])=>multiLink('part',id,l+'（'+id+'）',true)).join('')+'</div><p class="muted">配件與本體分開；是否標配、選配或可申請，依各款實際配置與評估。</p></details>'+
    '<p class="muted">還不能確定基礎型或進階型，不代表不能申請。</p><div class="actions">'+multiLink('scheme','pending','還不能確定身障款別')+'</div>'+evidenceMenu()+'</nav>';
  const cats=cat==='walker'?'<nav class="dm-quick" aria-label="按種類找"><p class="light-label">想找哪一種？</p><div class="actions">'+DM.directoryGroups.map((g,i)=>QuickLink(g,filterTarget({...filters,body:[],feat:[]},{group:i?g:''}),g===DM.mobilityGroup?g===catGroup||['助行器','帶輪助步車'].includes(catGroup):(i?g:'')===catGroup)).join('')+'</div></nav>':'';
  const body=optionsBlock(cat==='wheelchair'?'先選輪椅型式':caneMode?'先選拐杖型式':'先選型式','body',typeOptions,OR,cat==='wheelchair'?'型式是依外觀分類，不是補助項目。':mobilityMode?'散步購物車和支撐型助步車分開；篩選只採已核對的原廠功能。':'補助項目請看單款頁。');
  const featTitle=cat==='wheelchair'?'再選功能或配備':caneMode?'再選拐杖功能':mobilityMode?'再選功能':'想看哪種輪具？';
  const alternativeFeat=featureKeys.filter(([x])=>['quadsmall','quadlarge','nowheel','fronttwo','fourwheel'].includes(x));
  const feature=optionsBlock(featTitle,'feat',featureKeys.filter(([x])=>!alternativeFeat.some(([id])=>id===x)),AND,cat==='wheelchair'?'擺位支撐可出現在不同本體類型；配備依實際配置。':'只列已核對的功能；沒列入不代表產品沒有。')+optionsBlock('尺寸或輪具型式','feat',alternativeFeat,OR);
  return cats+body+feature+(!mobilityMode?evidenceMenu():'')+mobilityPolicyMenu()+((!caneMode&&!mobilityMode&&cat==='walker'&&featureKeys.length)?'<p>'+QuickLink('不限',filterTarget({...filters,feat:[]}),!filters.feat.length)+'</p>':'');
 }

const askCard='<section class="dm-ask" aria-labelledby="dm-ask-heading"><h2 id="dm-ask-heading">不確定適不適合、能不能補助？</h2><a class="action primary" href="tel:089232263">撥 089-232263 問臺東輔具中心</a><a class="line-link" href="https://taitung-at.org/guide?view=calculator">到官網試算自己要付多少</a></section>';
const calcLink='<p class="calc-link">想知道大概能補助多少、自己要付多少？<a class="line-link" href="https://taitung-at.org/guide?view=calculator">到臺東輔具中心官網試算</a></p>';
function infoList(facts){return '<dl class="spec">'+facts.filter(([k,v])=>String((GAP.words||String)(String(v??''))).replace(/[\s。；，、]/g,'')).map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join('')+'</dl>';}

const GROUPB=/代理品牌$|入口網品牌$|其他品牌$|^入口網未標示廠商$/;
const SHOWB=window.AT_BRAND_SHOW||(b=>b);function brandOf(p){return SHOWB(brandRaw(p));}function brandRaw(p){if(p&&/^Merry Sticks$/i.test(p.brand||''))return 'Merry Sticks 悅杖';if(p&&p.brand==='樂齡')return /Merry Sticks/i.test(p.name||'')?'Merry Sticks 悅杖':'廠商未標示';if(p&&/器材行$/.test(p.brand||''))return '廠商未標示';return GROUPB.test(p.brand||'')?(p.brand==='入口網未標示廠商'?'廠商未標示':String(p.name||'').split(/\s+/)[0]||p.brand):p.brand;}

function cardFact(k,p){let r=[];try{r=pageFacts(k,p)||[];}catch(e){r=[];}
 const ok=r.filter(([a,v])=>v&&!/補助|長照|身障|還沒查到|規格出處|型式|用途|還要確認|選購|提醒|注意/.test(a)&&!/^尚未|還沒查到|還要確認$/.test(String(v))&&!/^(尚未|還沒查到|未列|未核到|未寫)/.test((GAP.words||String)(String(v))));
 const best=ok.find(([a])=>/載重|承重|荷重/.test(a))||ok.find(([a])=>/座寬|尺寸|寬/.test(a))||ok[0];
 if(best){const v=(GAP.words||String)(String(best[1]));const lab=String(best[0]).split(/[／、]/)[0];return (v.startsWith(lab)?'':best[0]+'：')+(v.length>40?((c=>c.length<15?v.slice(0,38):c)(v.slice(0,40).replace(/[；，、]?[^；，、]*$/,'')))+'…':v);}
 return '還沒查到規格，請向廠商確認';}
// v101: preserve documented TW / international configuration boundaries.
const v101PowerFacts={"必翔::888WA 電動輪椅":[["車寬與迴轉空間","臺灣核定表整車寬57公分；國際版56公分；迴轉半徑未列，實際車寬需核對。"],["最大承重","臺灣核定表115公斤；國際原廠表136公斤。安全承重依實車標籤及適用的臺灣說明書確認。"],["續航／電池","臺灣核定表行車里程32公里、12V36Ah×2、3A隨車充電器；國際版14–16公里、12V36Ah×2、5A外充。各配置應使用該實車適用的原廠充電器。"],["配置與調整","國際廠商圖示可側移控制器、可調腳靠高度、可後掀及高低調整扶手、防後傾輪；臺灣版本配置仍須核對。"],["規格出處","食藥署收錄必翔同許可證001520之TE-888WA原廠核定表；國際原廠888WA另列。"],["仍需確認","座寬、座深、迴轉半徑及現行臺灣安全承重；骨架保固、骨盆帶與充電器防過充證明尚未取得。"]],"必翔::888WNLL 電動輪椅":[["車寬與迴轉空間","臺灣核定表整車寬64公分；國際版67公分；迴轉半徑未列，實際車寬需核對。"],["最大承重","臺灣核定表及國際原廠表均為136公斤；實車最大載重仍須核對。"],["續航／電池","臺灣核定表41公里、12V75Ah×2、8A外充；國際版21–22公里、12V50Ah×2、5A外充。各配置應使用該實車適用的原廠充電器。"],["配置與調整","國際原廠列座高可調、座椅可仰躺及控制器可側移，實際調整方式和臺灣配置仍須核對。"],["規格出處","食藥署收錄必翔同許可證001520之TE-888WNLL原廠核定表；國際原廠888WNLL另列。"],["仍需確認","座寬、座深及迴轉半徑；現行臺灣配置、骨架保固、骨盆帶與充電器防過充證明。"]],"利遊::JOY RIDER電動輪椅":[["車寬與迴轉空間","臺灣核定 L 版：車寬59.7公分、最小迴轉半徑90公分；展開88×59.7×91、收折112.9×65×30公分。"],["座寬與座深","臺灣核定 L 版座寬47、座深42、座高47公分。"],["最大承重","臺灣核定 L 版最大載重120公斤；國際原廠 L 版115公斤。依實車標籤與適用說明書確認上限，不取較高值。"],["可調功能","手動收折；電動擺位功能還沒查到。"],["續航／電池","臺灣核定 L 版15公里、24V10.5Ah鋰電池、越障25mm；含電池重17.6公斤，廠商登錄約18公斤。續航受使用者重量及路況影響。"],["規格出處","食藥署113年4月10日刊載之 Joy Rider (L) 原廠核定說明書第9–10頁及政府同型號登錄。"],["仍需確認","依臺灣實車標籤確認安全承重、座椅、迴轉；骨盆帶、骨架三年保固及充電器防過充仍需書面證明。"]],"樂匠::電動輪椅 JoyRider JR05":[["車寬與迴轉空間","臺灣核定 L 版：車寬59.7公分、最小迴轉半徑90公分；展開88×59.7×91、收折112.9×65×30公分。"],["座寬與座深","臺灣核定 L 版座寬47、座深42、座高47公分。"],["最大承重","臺灣核定 L 版最大載重120公斤；國際原廠 L 版115公斤。依實車標籤與適用說明書確認上限，不取較高值。"],["可調功能","手動收折；電動擺位功能還沒查到。"],["續航／電池","臺灣核定 L 版15公里、24V10.5Ah鋰電池、越障25mm；含電池重17.6公斤，廠商登錄約18公斤。續航受使用者重量及路況影響。"],["規格出處","食藥署113年4月10日刊載之 Joy Rider (L) 原廠核定說明書第9–10頁及政府同型號登錄。"],["仍需確認","政府廠商登錄本體保固一年；尚未取得獨立骨架三年、骨盆帶與充電器防過充書面證明。依臺灣實車標籤確認配置。"]],"國睦::多功能可調式電動輪椅 P200 豪華行":[["登錄規格摘要","輔具資源入口網同型號登錄資料：荷重136公斤、淨重91–93公斤、最大里程28公里（依測試條件而異）。"],["登錄調整功能","政府登錄列座高、座椅傾斜與背部角度可多段調整；調整方式未寫明，不能認定電動。"],["不同版本規格衝突","原廠 P200 中文手冊第14頁載114公斤、總重66.4–67公斤、續航29公里，與目前政府登錄豪華行不同。國際 Titan 資料也非本款臺灣配置。"],["規格出處","政府同型號廠商登錄；P200 原廠舊款中文手冊（第14、33頁），版本不同。"],["仍需確認","當前許可證、實配車寬、座寬、座深、迴轉半徑及保固；原廠舊手冊車體與電控一年，尚無本款骨架三年書面證明，不可據以申請身障補助。"]],"維順 Heartway::P23C 電動輪椅":[["規格出處","衛福部輔具資源入口網同型號登錄（品名、製造商、許可證；非原廠規格）。"],["還沒查到","現行臺灣實配的車寬、迴轉半徑、座寬、座深、最大承重、可調功能，請向廠商確認。"]],"維順 Heartway::P13R 擺位電動輪椅":[["型式","政府登錄品名為擺位型電動輪椅；實際座椅與調整功能需確認。"],["規格出處","衛福部輔具資源入口網同型號登錄（品名、製造商、許可證；非原廠規格）。"],["還沒查到","現行臺灣實配的車寬、迴轉半徑、座寬、座深、最大承重、可調功能，請向廠商確認。"]],"維順 Heartway::P17R（擺位型）電動輪椅":[["型式","政府登錄品名為擺位型電動輪椅；實際座椅與調整功能需確認。"],["規格出處","衛福部輔具資源入口網同型號登錄（品名、製造商、許可證；非原廠規格）。"],["還沒查到","現行臺灣實配的車寬、迴轉半徑、座寬、座深、最大承重、可調功能，請向廠商確認。"]],"維順 Heartway::HP6RT 電動輪椅":[["規格出處","衛福部輔具資源入口網同型號登錄（品名、製造商、許可證；非原廠規格）。"],["還沒查到","現行臺灣實配的車寬、迴轉半徑、座寬、座深、最大承重、可調功能，請向廠商確認。"]],"維順 Heartway::HP6R 電動輪椅":[["規格出處","衛福部輔具資源入口網同型號登錄（品名、製造商、許可證；非原廠規格）。"],["還沒查到","現行臺灣實配的車寬、迴轉半徑、座寬、座深、最大承重、可調功能，請向廠商確認。"]]};
// v103: bed maker source outcomes, government numbers, and version-specific safety limits.
const v103BedOriginal={"真廣工業::CK500 居家款三馬達電動床（EAL-WA3）":{"kind":"exact","url":"https://medical-bed.com/en/nursing-care/55-home-care-electric-beds/142-ck-500-homecare-electric-bed-3-motors","note":"原廠同型號 CK500（政府對照 EAL-WA3）：215×105、床高38–68公分及三功能，標稱行程30公分且有±5%允差；床板分段與使用者承重仍需確認。","extra":[]},"真廣工業::CK835 居家款三馬達電動床（EAL-WS3）":{"kind":"exact","url":"https://medical-bed.com/en/nursing-care/55-home-care-electric-beds/141-ck-835-homecare-electric-bed-3-motors","note":"原廠同型號 CK835（政府對照 EAL-WS3）：205×99、床高41–75公分，標稱34公分行程且有±5%允差；加大版及護欄配置不可混用。","extra":[]},"亞護開發::【亞護】三馬達電動養護床 (塑鋼床面+外罩輪) BL-BH62":{"kind":"series","url":"https://www.blifemed.com.tw/bed-series","note":"倍愛原廠 BL-BH 系列列 BH62 三功能床及全覆式護欄；未證明本登錄塑鋼床面、外罩輪與現在版本完全相同。臺灣政府同款登錄尺寸及荷重另列，不當成原廠安全承重。","extra":[]},"真廣工業::640H2 (M4P-HA3)三搖桿手搖床":{"kind":"exact","url":"https://medical-bed.com/en/hospital-care/42-chenkuang-hospital-manual-bed/44-640h2-crank-manual-bed","note":"原廠640H2舊號頁床高48–75公分，M4P-HA3新版頁47–80公分、標稱安全工作負荷180公斤；兩版數值分開，不互相套用。","extra":[{"url":"https://medical-bed.com/en/hospital-care/4-hospital-manual-beds/7-m4p-ha3-crank-manual-bed-3-cranks","label":"看新版 M4P-HA3 原廠資料（不是舊號規格）"}]},"惠祥貿易::日本FranceBed曲背式電動床":{"kind":"series","url":"https://medical.francebed.co.jp/iryofukushi/sideup/","note":"日本 FranceBed 原廠背升曲背機能說明；臺灣登錄未列具體型號，不能把日本新款 FBZ-N836R 的尺寸、行程或承重套用到本床。","extra":[]},"真廣工業::530H1 (MAL-HS3)三搖桿手搖床":{"kind":"exact","url":"https://medical-bed.com/en/hospital-care/42-chenkuang-hospital-manual-bed/42-530h1-crank-manual-bed-3-cranks","note":"原廠530H1舊號與 MAL-HS3 對照頁：兩者長214、寬101及標稱34公分手搖行程相符；180公斤安全工作負荷列在MAL-HS3頁，舊號實配須核對。","extra":[{"url":"https://medical-bed.com/en/hospital-care/4-hospital-manual-beds/11-mal-hs3-crank-manual-bed-3-cranks","label":"看 MAL-HS3 對照型號原廠資料（實際配置需確認）"}]},"真廣工業::535H1 (EAL-HS3)三馬達電動床":{"kind":"exact","url":"https://medical-bed.com/en/hospital-care/41-chenkuang-hospital-electric-bed/37-535h1-electric-bed-3-motor","note":"原廠535H1舊號及 EAL-HS3 對照頁；床高41–75公分與34公分標稱行程一致，新號頁列安全工作負荷200公斤，不直接當使用者體重。","extra":[{"url":"https://medical-bed.com/en/hospital-care/2-hospital-electric-beds-long-term-care-beds/4-eal-hs3-electric-bed-3-motor","label":"看 EAL-HS3 對照型號原廠資料（實際配置需確認）"}]},"強生醫療儀器::Latera 側翻功能電動病床":{"kind":"series","url":"https://eleganza2.linet.com/en/Linet/health-care/beds/universal-beds/latera-thema?tab=user-manual","note":"LINET Latera Thema／Acute 國際原廠系列參考；臺灣政府登錄沒有後綴，外寬及床面尺寸與兩款不完全相同，不能認定是哪一型。","extra":[{"url":"https://eleganza2.linet.com/en/Linet/health-care/beds/universal-beds/latera-acute?tab=user-manual","label":"看國際原廠 Latera Acute（非本款臺灣規格證明）"}]}};
const v103BedNoSource={"維美精品電動床::GM-10S1 居家多功能三馬達電動床（低床型）":"已核對維美同型號頁，但該原廠頁含直接交易與價格，本站不放該連結；未找到非交易型原廠手冊。同型號政府登錄亦未找到，入口網首頁不能當本款證明。","維美精品電動床::GM-01S2 居家多功能電動床（無整床升降）":"同型號維美原廠頁有購物流程，未找到非交易型文件。政府登錄床腳為15／20公分組裝選項，不能當整床升降；請確認床板及控制配置。","穩得福::【穩得福】居家照顧床款-四馬達【B2BD4101KHA0000】":"政府同件商品編號 B2BD4101KHA0000 有尺寸／荷重；未取得對應許可證的完整原廠說明。其他網頁的 SL12N3 與不同許可證不作為相同配置證明。","福睿得::三馬達電動床（居家型｜木飾板）":"政府同名登錄明列頭、腳與床身獨立操作；福睿得舊連結本次未能讀取，醫材登錄無完整型號規格，不套其他木紋三馬達床。","維美精品電動床::維美精品電動床-GM09S居家多功能電動床":"維美 GM09S 官網與政府登錄外框一致，但官網是交易頁，未取得可公開的非交易型手冊。外框高54公分不是床面高度；其他年度外框尺寸不可混用。","豐康國際企業::F-03 三馬達電動床":"政府登錄 F-03 列可選不同床板與護欄；未取得立明同型號非交易原廠文件，其他 F-03 JP／LM-EF03 或不同配置的規格不可代用。","嘉南儀器::三馬達電動護理床(塑鋼/木質)":"嘉南政府登錄僅泛稱三馬達床，官網分類頁本次未能讀取；未證實 EKD 系列任一型號是這款，規格保持缺項。","亞護開發::電動型居家護理床BH-989":"政府登錄 BH-989；亞護原廠現行型錄未找到此完整型號。海外代理的 BH-989MABS、KA3100S 改配版不可作為臺灣同一配置的規格。","亞護開發::電動型居家護理床BH-930E":"政府登錄 BH-930E；原廠另有 B-930 組裝床訊息，尾碼不同且未證實同款，不套用床體與載重規格。","亞護開發::電動護理床 B-860A":"政府登錄 B-860A；亞護現行型錄未取得此完整型號，其他 B-831／B-841 或第三方展商頁不作規格證明。","亞護開發::手動護理床B330A":"政府登錄 B330A 手動床；原廠現行 B-331 並非同型號，不能推定三搖桿與尺寸。","亞護開發::電動護理床 B-630S":"政府登錄 B-630S；亞護現行 B-631 是不同尾碼，其他經銷商或相近款不作為原廠規格。","亞護開發::電動護理床 B-630A":"亞護政府登錄 B-630A；康元也有同名 B-630A，但不同製造商或配置不可混用。亞護目前未找到此型號原廠規格。","Paramount::Paramount-電動病床 CLIO":"政府登錄 CLIO，已查原廠現行資料及舊年報，未取得同型號可開啟之規格／手冊；不借用其他 Paramount 床型。","康元興業::MB-668-1 單馬達電動床":"康元政府登錄 MB-668-1 單馬達頭腿連動；現行官網未找到同尾碼原廠規格，MB-668-2 雙馬達是不同款，不得替代。"};
const v103BedRefs={"亞護開發::電動型居家護理床BH-989":[{"url":"https://sigmabed.com/contact/","label":"看亞護原廠聯絡（品牌資料，非同型號規格）"}],"亞護開發::電動型居家護理床BH-930E":[{"url":"https://sigmabed.com/contact/","label":"看亞護原廠聯絡（品牌資料，非同型號規格）"}],"亞護開發::電動護理床 B-860A":[{"url":"https://sigmabed.com/contact/","label":"看亞護原廠聯絡（品牌資料，非同型號規格）"}],"亞護開發::手動護理床B330A":[{"url":"https://sigmabed.com/contact/","label":"看亞護原廠聯絡（品牌資料，非同型號規格）"}],"亞護開發::電動護理床 B-630S":[{"url":"https://sigmabed.com/contact/","label":"看亞護原廠聯絡（品牌資料，非同型號規格）"}],"亞護開發::電動護理床 B-630A":[{"url":"https://sigmabed.com/contact/","label":"看亞護原廠聯絡（品牌資料，非同型號規格）"}],"康元興業::MB-668-1 單馬達電動床":[{"url":"https://www.well-sleep.com.tw/","label":"看康元原廠與產品總覽（品牌資料，非同型號規格）"}]};
const v103BedFacts={"真廣工業::CK500 居家款三馬達電動床（EAL-WA3）":[["床體外徑（長 × 寬）","215 × 105 公分（±5%）"],["床面高度","38–68 公分（±5%）"],["升降行程","30 公分（±5%）"],["床底淨空","同配置數值還沒查到，請向廠商確認；床面高度或床腳高不能代替。"],["最大使用者體重","還沒查到，請向廠商確認。"],["安全工作負荷／床體承載","還沒查到，請向廠商確認。"],["調整功能","可抬背；可抬腿；電動整床升降"],["版本與配備","原廠對照舊號 EAL-WA3；床面升降行程標 30 公分（±5%）。"],["還沒查到","床底淨空、最大載重，請向廠商確認"],["申請提醒","床面升降與電動升降是不同附加功能；身障床高附加功能只能擇一，兩制度不得重複給付。"],["功能與規格核對","原廠三功能手控器分別控制姿勢及整床。照片未能可靠辨認床板數；30公分標稱且±5%。"],["規格出處","真廣同型號 CK500 原廠資料與政府 EAL-WA3 對照；2026-12-30查核。"],["背部與膝部角度","背0–75°、膝0–35°（原廠±5%）；非床板分段證明。"]],"真廣工業::CK835 居家款三馬達電動床（EAL-WS3）":[["床體外徑（長 × 寬）","205 × 99 公分（±5%）"],["床面高度","41–75 公分（±5%）"],["升降行程","34 公分（±5%）"],["床底淨空","同配置數值還沒查到，請向廠商確認；床面高度或床腳高不能代替。"],["最大使用者體重","還沒查到，請向廠商確認。"],["安全工作負荷／床體承載","還沒查到，請向廠商確認。"],["調整功能","可抬背；可抬腿；電動整床升降"],["版本與配備","原廠對照舊號 EAL-WS3；標配鋁合金側護欄，其他護欄版本規格不同。"],["還沒查到","床底淨空、最大載重，請向廠商確認"],["申請提醒","床面升降與電動升降是不同附加功能；身障床高附加功能只能擇一，兩制度不得重複給付。"],["功能與規格核對","原廠三功能手控器、標配護欄及34公分行程；照片未核實床板分段，兩制度附加不得脫離本體。"],["規格出處","真廣同型號 CK835 原廠資料與政府 EAL-WS3 對照；2026-12-30查核。"],["背部與膝部角度","背0–75°、膝0–35°（原廠±5%）；加大版配置需另外核對。"]],"亞護開發::【亞護】三馬達電動養護床 (塑鋼床面+外罩輪) BL-BH62":[["床體外徑（長 × 寬）","211 × 100 公分（政府同款廠商登錄，±5%）"],["床面高度","32–67 公分（政府登錄「床體升降」，±5%）"],["升降行程","標稱35公分（依政府登錄32–67公分差值；±5%，實際行程待核）"],["床底淨空","同配置數值還沒查到，請向廠商確認；床面高度或床腳高不能代替。"],["最大使用者體重","還沒查到，請向廠商確認。"],["安全工作負荷／床體承載","政府登錄「最大荷重」180公斤，未說明是否安全工作負荷或最大使用者體重；不得當使用者承重。"],["還沒查到","最大使用者體重、床底淨空與安全工作負荷定義、實配控制器與護欄。"],["型式","三馬達電動照顧床（政府廠商登錄；機能與配備仍需確認）"],["申請提醒","床面升降與電動升降是不同附加功能；身障床高附加功能只能擇一，兩制度不得重複給付。"],["功能與規格核對","政府同款登錄列背0–85°、腿0–40°與床體升降；原廠現行BL-BH系列有BH62三功能床，但塑鋼床面＋外罩輪配置與各馬達是否獨立仍需確認；不升補助判定。"],["規格出處","輔具資源入口網同款廠商登錄；倍愛原廠 BL-BH 系列參考，非完整同配置；2026-12-30查核。"],["床板尺寸","192 × 84 公分（政府登錄塑鋼面板）"],["調整功能","政府登錄背0–85°、腿0–40°、床體升降；獨立控制方式未核。"]],"穩得福::【穩得福】居家照顧床款-四馬達【B2BD4101KHA0000】":[["床體外徑（長 × 寬）","212.5 × 94 公分（政府同款廠商登錄）"],["床面高度","35–70 公分（政府登錄）"],["升降行程","35 公分（政府登錄端點差值，非原廠行程保證）"],["床底淨空","同配置數值還沒查到，請向廠商確認；床面高度或床腳高不能代替。"],["最大使用者體重","還沒查到，請向廠商確認。"],["安全工作負荷／床體承載","政府登錄「承重」200公斤，未說明是否安全工作負荷或最大使用者體重；不能當使用者可承重200公斤。"],["還沒查到","最大使用者體重、床底淨空、安全工作負荷定義、實際控制與護欄。"],["型式","四馬達電動床（政府登錄品名）"],["申請提醒","床面升降與電動升降是不同附加功能；身障床高附加功能只能擇一，兩制度不得重複給付。"],["功能與規格核對","政府登錄床面高度35–70公分、背0–69°與腿0–33°；未找到原廠同配置手冊，不憑四馬達推定背腿獨立或身障高升降資格。"],["規格出處","輔具資源入口網同商品編號 B2BD4101KHA0000 廠商登錄；2026-12-30查核，非原廠規格。"],["床板尺寸","197 × 86 公分（政府登錄）"],["調整功能","政府登錄可調背及腿角、床面高度；控制方式、護欄需核對。"]],"福睿得::三馬達電動床（居家型｜木飾板）":[["床體外徑（長 × 寬）","還沒查到，請向廠商確認。"],["床面高度","還沒查到，請向廠商確認。"],["升降行程","還沒查到，請向廠商確認。"],["床底淨空","同配置數值還沒查到，請向廠商確認；床面高度或床腳高不能代替。"],["最大使用者體重","還沒查到，請向廠商確認。"],["安全工作負荷／床體承載","還沒查到，請向廠商確認。"],["還沒查到","尺寸、載重及配備，請向廠商確認"],["申請提醒","床面升降與電動升降是不同附加功能；身障床高附加功能只能擇一，兩制度不得重複給付。"],["功能與規格核對","政府登錄明列頭、腳、床身可獨立操作；沒有同型號原廠控制／完整配置與床面結構證明，補助維持查不到。"],["規格出處","輔具資源入口網同品名廠商登錄，未列明確型號；2026-12-30查核。"],["調整功能","政府廠商登錄：頭、腳部及床身獨立操作；並非原廠規格核定。"]],"真廣工業::640H2 (M4P-HA3)三搖桿手搖床":[["床體外徑（長 × 寬）","215 × 99 公分，含護欄103.5公分（舊號原廠）"],["床面高度","舊號640H2床高48–75公分；新號M4P-HA3床高47–80公分（原廠兩版均標示±5%）"],["升降行程","舊號27公分；新號33公分（原廠兩版，手搖）"],["床底淨空","同配置數值還沒查到，請向廠商確認；床面高度或床腳高不能代替。"],["最大使用者體重","還沒查到，請向廠商確認。"],["安全工作負荷／床體承載","新號 M4P-HA3 原廠列安全工作負荷180公斤（±5%）；舊號640H2頁未列荷重，不得當舊號最大使用者體重。"],["型式","三搖桿手動照顧床（四片式護欄，床高 48–75 公分）（依原廠資料）"],["原廠資料摘要","手動、床尾三支隱藏搖桿，可調背部 0–75°、膝部 0–35° 和床面高低；床高 48–75 公分；四片式床邊護欄（可降到床側下方，附背角顯示）；長 215 × 寬 99 公分（含護欄 103.5 公分）"],["規格出處","原廠兩個對照型號產品頁及政府登錄；2026-12-30查核。"],["還沒查到","舊號安全工作負荷、最大使用者體重、床底淨空及實配床板；請向廠商確認。"],["申請提醒","床面升降與電動升降是不同附加功能；身障床高附加功能只能擇一，兩制度不得重複給付。"],["功能與規格核對","原廠640H2、M4P-HA3頁的床高及升降行程不同；不要將新號33公分或180公斤當舊號規格。三搖桿可調姿勢與高度；不列EH03。"]],"惠祥貿易::日本FranceBed曲背式電動床":[["床體外徑（長 × 寬）","210 × 97.5 公分（政府登錄）"],["床面高度","25–59 公分（政府登錄）"],["升降行程","34 公分（政府登錄；原廠未核）"],["床底淨空","同配置數值還沒查到，請向廠商確認；床面高度或床腳高不能代替。"],["最大使用者體重","還沒查到，請向廠商確認。"],["安全工作負荷／床體承載","政府廠商登錄「安全使用附載」1700 N（牛頓），未取得同型號原廠定義，不換算或視為最大使用者公斤數。"],["入口網登錄資料摘要","210×97.5 公分；床高 25–59（行程 34 公分）；背 72 度、膝 20 度"],["還沒查到","同型號最大使用者體重、床底淨空、獨立控制與實配護欄。"],["型式","電動照顧床（政府同型號登錄；背膝控制方式待確認）"],["申請提醒","床面升降與電動升降是不同附加功能；身障床高附加功能只能擇一，兩制度不得重複給付。"],["功能與規格核對","政府同型登錄列床高25–59與背膝抬升，但未有精確原廠款號，背腿是否可獨立及床板結構未證，不列124。"],["規格出處","輔具資源入口網同品名廠商登錄；日本 FranceBed 原廠背升側向包覆功能系列說明，未核對完整款號；2026-12-30。"]],"真廣工業::530H1 (MAL-HS3)三搖桿手搖床":[["床體外徑（長 × 寬）","214 × 101 公分（原廠）"],["床面高度","41–75 公分（原廠）"],["升降行程","34 公分（手搖）"],["床底淨空","同配置數值還沒查到，請向廠商確認；床面高度或床腳高不能代替。"],["最大使用者體重","還沒查到，請向廠商確認。"],["安全工作負荷／床體承載","MAL-HS3 原廠規格安全工作負荷180公斤（±5%）；530H1舊號專頁未列安全工作負荷，實際配置須確認。"],["型式","三搖桿手動照顧床（背、膝、床面高度手搖）（依原廠資料）"],["原廠資料摘要","530H1 專頁列三支搖桿調整背、膝及床高41–75公分（±5%）、鋁合金護欄；MAL-HS3 對照頁列床面194×85公分、床面至護欄頂36公分、標稱行程34公分，尺寸表只列單一整體高48.5公分。勿合併兩版高度。"],["還沒查到","床底淨空，請向廠商確認"],["申請提醒","床面升降與電動升降是不同附加功能；身障床高附加功能只能擇一，兩制度不得重複給付。"],["功能與規格核對","原廠三隱藏搖桿調整高低、背與膝，34公分行程；照片未能可靠確認床板分段；四段確認前身障本體及附加仍可能。"],["規格出處","530H1 舊號及 MAL-HS3 對照型號原廠頁；2026-12-30查核。"]],"真廣工業::535H1 (EAL-HS3)三馬達電動床":[["床體外徑（長 × 寬）","214 × 101 公分（原廠）"],["床面高度","41–75 公分（原廠）"],["升降行程","34 公分（原廠標稱）"],["床底淨空","同配置數值還沒查到，請向廠商確認；床面高度或床腳高不能代替。"],["最大使用者體重","還沒查到，請向廠商確認。"],["安全工作負荷／床體承載","EAL-HS3 原廠列安全工作負荷200公斤（±5%）；535H1舊號專頁未列安全工作負荷，實配須確認。"],["型式","三馬達電動照顧床（背、腿、床面高度電動）（依原廠資料）"],["原廠資料摘要","原廠535H1 與EAL-HS3兩頁外徑214×101公分、床高41–75公分（±5%）；EAL-HS3列三功能手控器調背0–75°、腿0–35°與整床升降34公分、床面194×85公分、安全工作負荷200公斤（±5%），不同護欄及配置須核對。"],["還沒查到","床底淨空，請向廠商確認"],["申請提醒","床面升降與電動升降是不同附加功能；身障床高附加功能只能擇一，兩制度不得重複給付。"],["功能與規格核對","原廠EAL-HS3明列三功能手控器獨立調背、腿與整床高低、標稱34公分及側護欄；床板分段仍未確認。"],["規格出處","535H1 舊號及 EAL-HS3 對照型號原廠頁；2026-12-30查核。"]],"強生醫療儀器::Latera 側翻功能電動病床":[["床體外徑（長 × 寬）","219 × 102.5 公分（政府登錄）；國際原廠Acute為219×98.5公分"],["床面高度","43–81 公分（政府登錄）"],["升降行程","38 公分（政府登錄）"],["床底淨空","同配置數值還沒查到，請向廠商確認；床面高度或床腳高不能代替。"],["最大使用者體重","還沒查到，請向廠商確認。"],["安全工作負荷／床體承載","200 公斤（政府登錄；國際Acute同值，配置不同）"],["登錄規格摘要","政府登錄：四段式床面、三電機柱、電動側翻±15°、頭低／腳高 ±16°、床面43–81公分、安全工作負荷200公斤、外徑219×102.5公分、床面 208 × 86 公分。"],["規格出處","輔具資源入口網同型號廠商登錄（非原廠規格、非個人補助核定）"],["國際原廠系列（非臺灣規格）","Latera Thema 國際原廠外徑219×102.5公分、Acute為219×98.5公分；兩者床面均200×86公分，政府登錄床面208×86公分。兩款國際原廠安全工作負荷200公斤、最大使用者體重160公斤；不得套至臺灣未列後綴登錄。"],["仍需確認","臺灣政府登錄未列完整後綴；床面尺寸不同，側護欄、實配與最大使用者體重請向廠商確認。"],["申請提醒","床面升降與電動升降是不同附加功能；身障床高附加功能只能擇一，兩制度不得重複給付。"],["功能與規格核對","政府登錄Latera與LINET國際系列外寬與床面不同；政府列四段床面、38公分行程及側翻，背腿獨立未明。不能混用Latera Acute與Thema款。"]]};
const v103BedGovNameOnly=new Set(["穩得福::【穩得福】居家照顧床款-四馬達【B2BD4101KHA0000】","福睿得::三馬達電動床（居家型｜木飾板）","惠祥貿易::日本FranceBed曲背式電動床","強生醫療儀器::Latera 側翻功能電動病床","嘉南儀器::三馬達電動護理床(塑鋼/木質)","Paramount::Paramount-電動病床 CLIO"]);
const v103BedShort={"亞護開發::【亞護】三馬達電動養護床 (塑鋼床面+外罩輪) BL-BH62":"電動床｜政府登錄床體高度32–67公分（±5%）","穩得福::【穩得福】居家照顧床款-四馬達【B2BD4101KHA0000】":"電動床｜政府登錄床高35–70公分","福睿得::三馬達電動床（居家型｜木飾板）":"政府登錄頭、腳、床身獨立操作；型號需確認"};
const v104CushionOriginal={"宏達益企業::複合型液態凝膠減壓坐墊":{"kind":"series","url":"https://www.welllands.com/product/342","note":"宏達益同許可證及同名稱登錄，原廠 GEL-SEAT-026 寬深與登錄一致；本登錄未寫完整料號，厚度須確認實際版本。","extra":[]},"居家企業::複合型液態凝膠減壓座墊(16吋/18吋)":{"kind":"exact","url":"https://www.welllands.com/product/342","note":"政府登錄 GEL-SEAT-026 與宏達益原廠料號一致。原廠列 16、18 吋寬深；登錄18吋單位異常，以原廠尺寸表為參考，厚度依版本核對。","extra":[]},"Geltron::Geltron 超柔舒壓防褥瘡凝膠坐墊":{"kind":"series","url":"https://pacificwave.co.jp/product/","note":"日本製造商 Pacific Wave 的 Geltron 系列介紹；政府登錄40×38×6.5公分，無精確料號，不能拿其他 Double Soft 版本尺寸替代。 政府原登錄所載衛部醫器輸壹字第017509號已註銷（2024-04-12）；未核得同型號有效字號，請先向廠商及輔具中心確認，不可只憑舊登錄採購或申請。","extra":[]},"優能福祉::貓頭鷹坐墊－輪椅坐墊，減壓坐墊":{"kind":"series","url":"https://exgel.jp/en/owl-reha/","note":"日本原廠 EXGEL OWL REHA 系列有六種款型；臺灣登錄僅四種，沒有各款料號，不套用日本厚度、配置或給付。","extra":[]},"惠生::HS-007 晶體凝膠減壓坐墊18”":{"kind":"series","url":"https://www.hueishen.com/en/productDetail.php?pId=154","note":"惠生原廠 HS-007 英文頁只有40×40×3公分；本款18吋政府登錄45×40×3公分，另有3公分泡棉。不可直接套用英文頁尺寸、總厚度或重量。","extra":[]},"惠生::HS-007 晶體凝膠減壓坐墊16”":{"kind":"series","url":"https://www.hueishen.com/en/productDetail.php?pId=154","note":"惠生原廠 HS-007 英文頁列40×40×3公分；16吋政府登錄40×40×4公分且另述3公分泡棉。整墊總厚未核，不相加或擇一。","extra":[]},"惠生::HS017-16臀型凝膠座墊16” 與 HS017-18臀型凝膠座墊":{"kind":"series","url":"https://www.hueishen.com/en/productDetail.php?pId=159","note":"原廠英文列 HS017-16／18 半流體凝膠，簡中原廠頁卻標 D 款；18吋政府登錄高7公分、英文原廠高8公分。材質、版本與補助須重新確認。","extra":[{"url":"https://www.hueishen.com/cn/productDetail.php?pId=112","label":"看原廠中文舊版說明（材質／補助標示需核對）"}]},"Action Pro::PBL專業複合式珍珠型脂肪墊(附底座)":{"kind":"series","url":"https://www.actionproducts.com/wp-content/uploads/2022/11/M1007_Action-DME-Catalog_LR.pdf","note":"美國 Action 原廠居家型錄說明 Akton 聚合物、多款墊面與泡棉底座；未列臺灣 PBL 完整料號。不以通用測試600公斤或2.2公分當規格。","extra":[]},"Action Pro::SOY顆粒式減壓墊(附底座)":{"kind":"series","url":"https://www.actionproducts.com/wp-content/uploads/2022/11/M1007_Action-DME-Catalog_LR.pdf","note":"美國 Action 原廠居家型錄僅提供多種墊面系列，未列臺灣 SOY 完整料號及底座；不可把通用測試當本款使用者載重。","extra":[]}};
const v104CushionNoSource={"吉福型::美樂克-立體方格凝膠減壓坐墊【吉福型】":"政府登錄吉福型，外連代理產品頁本次無法讀取；沒有可確認同型號的原廠資料，不把蜂巢／方格結構當作連續凝膠。 政府原登錄所載衛部醫器製壹字第007864號已註銷（2026-07-28）；未核得同型號有效字號，請先向廠商及輔具中心確認，不可只憑舊登錄採購或申請。","捷成興業::阿摩威達浮動坐墊":"政府登錄明列 AV 400；既有代理舊連結無法開啟，未找到原廠 AV 400 同型號頁，不使用 Motion Comfort+ 等不同型號。","豐康國際企業::液態凝膠座墊":"政府登錄品名、雙區凝膠與外罩，未列完整料號或尺寸；未找到非交易型同款原廠文件。","豐康國際企業::浮動坐墊(未滅菌)":"政府登錄本款雙氣閥、橡膠材質與整墊尺寸，未列完整料號；雙氣閥不證明全區連通與分區切換。","豐康國際企業::JP-855 固態凝膠座墊":"政府登錄明列 JP-855、40×40×5公分與最大載重120公斤；目前找到的同名通路頁許可證不同，不用來補規格。","優立可橡膠::禾康浮動坐墊":"政府登錄 9×8 共72顆、橡膠氣囊高2英吋；未找到此許可證與料號的原廠資料，不能將其他禾康分區款規格套用。 政府原登錄所載衛部醫器製壹字第005558號已註銷（2018-01-25）；未核得同型號有效字號，請先向廠商及輔具中心確認，不可只憑舊登錄採購或申請。","漢翔航太興業::3D適形坐墊":"政府登錄寫個別需求取模、量身訂做；未列完整料號、泡棉分層密度厚度、承重或原廠型錄。 政府原登錄所載衛署醫器製壹字第001500號已廢止（2026-04-15）；未核得同型號有效字號，請先向廠商及輔具中心確認，不可只憑舊登錄採購或申請。"};
const v104CushionRefs={"宏達益企業::複合型液態凝膠減壓坐墊":[{"url":"https://www.welllands.com/tw/aboutus","label":"看製造商品牌資料（非同型號規格）"}],"吉福型::美樂克-立體方格凝膠減壓坐墊【吉福型】":[{"url":"https://data.gov.tw/dataset/9576","label":"查食藥署醫材許可證資料集（舊字號狀態，非本款規格）"}],"Geltron::Geltron 超柔舒壓防褥瘡凝膠坐墊":[{"url":"https://data.gov.tw/dataset/9576","label":"查食藥署醫材許可證資料集（舊字號狀態，非本款規格）"}],"優能福祉::貓頭鷹坐墊－輪椅坐墊，減壓坐墊":[{"url":"https://www.abilities.com.tw/product_d.php?lang=tw&tb=1&id=450","label":"看臺灣代理系列資料（非同型號規格證明）"}],"優立可橡膠::禾康浮動坐墊":[{"url":"https://data.gov.tw/dataset/9576","label":"查食藥署醫材許可證資料集（舊字號狀態，非本款規格）"}],"漢翔航太興業::3D適形坐墊":[{"url":"https://data.gov.tw/dataset/9576","label":"查食藥署醫材許可證資料集（舊字號狀態，非本款規格）"}]};
const v104CushionGovNameOnly=new Set(["宏達益企業::複合型液態凝膠減壓坐墊","吉福型::美樂克-立體方格凝膠減壓坐墊【吉福型】","豐康國際企業::液態凝膠座墊","豐康國際企業::浮動坐墊(未滅菌)","Geltron::Geltron 超柔舒壓防褥瘡凝膠坐墊","優能福祉::貓頭鷹坐墊－輪椅坐墊，減壓坐墊","優立可橡膠::禾康浮動坐墊","Action Pro::PBL專業複合式珍珠型脂肪墊(附底座)","Action Pro::SOY顆粒式減壓墊(附底座)","漢翔航太興業::3D適形坐墊"]);
function pageFacts(k,p){
 if(k==='bed'&&v103BedFacts[p.id])return v103BedFacts[p.id];
 if(k==='smart'&&v102SmartFacts[p.id])return v102SmartFacts[p.id];
 if(k==='power'&&v101PowerFacts[p.id])return v101PowerFacts[p.id];
 if(k==='walker'&&p.id==='光星 NOVA::4030 搖擺型助行器')return [
  ['型式','搖擺型（前後交互擺動）四腳助行器，鋁合金（依原廠資料）'],
  ['展開整車高度','74–84 公分（不是握把高度）'],
  ['展開整車寬／深','52 × 45 公分（寬 × 深）'],
  ['扶手內寬／外寬','45.5／54 公分'],
  ['調整方式','五段調整，共 10 公分；可收折'],
  ['最大載重','100 公斤'],
  ['適用身高','150–170 公分（不是握把高度）'],
  ['規格出處','光星 NOVA 4030 原廠使用說明書第 1 頁；2026-12-30 查核'],
  ['還沒查到','握把高度、產品重量、收折後尺寸，請向廠商確認']
 ];
 const mob=k==='walker'&&DM.walkReview(p),cane=k==='walker'&&DM.caneReview(p);return GAP.facts(mob?DM.walkFields(p):cane?DM.comparisonFacts(k,p):DM.facts(k,p),p,k).map(([key,value])=>[key,key==='還沒查到'?String(value).replace(/[（(][^）)]*(?:查過|線上打不開|網路搜尋型號|讀不到原廠資料)[^）)]*[）)]/g,''):value]);}
const SUBROW=/^補助項目$/;
function specFacts(k,p){return pageFacts(k,p).filter(([key,v])=>!SUBROW.test(key)&&String((GAP.words||String)(String(v??''))).replace(/[\s。；，、]/g,''));}
function subSummary(k,p){const v=VDn(p);return GAP.summary(k,p,v);}
function VDn(p){return window.AT_VERIFY_DEC18?.note?.(p)||'請帶型號問輔具中心';}
function subRows(k,p,rows){const r=GAP.sub(p,rows,k).filter(([label])=>label!=='查過的地方');if(k==='smart'&&p.id==='ltcat::00001-000001'){for(const row of r){if(row[0]==='還要確認')row[1]=row[1].replace('最大100公斤','政府登錄100公斤；原廠核定本限制為體重低於100公斤（非包含100公斤）');}}const lic=GAP.license?.(k,p);if(lic?.downgrade){
  for(const row of r){if(/^(長照|身障)/.test(row[0])&&!/可能符合|還要確認|沒有可確認|還沒查到|不屬|不適用|無直接|限租賃/.test(row[1])&&/E[A-J]\d\d|項次 ?\d+|項目對照 ?\d+/.test(row[1]))row[1]='可能符合：'+row[1].replace(/；仍須評估(?:及)?核定。?/g,'')+'；醫材字號需再確認。';}
  const note=r.find(row=>row[0]==='還要確認');if(note)note[1]+=' '+lic.short+'，請核對實品字號。';else r.push(['還要確認',lic.short+'，請核對實品字號。']);
 }return GAP.bucket?.(k,p)?[['補助項目',subSummary(k,p)]].concat(r):r;}
function compareButton(id){
 return '<button type="button" data-dm-lookup aria-pressed="false" data-dm-add="'+esc(id)+'">加入比較</button>';
}
const brandOrder=(()=>{try{return new Intl.Collator('zh-Hant-TW').compare}catch{return (x,y)=>String(x).localeCompare(String(y))}})();
const subsidyIds=codeChoices?[...(codeChoices.ltc||[]),...(codeChoices.ltcAdd||[]),...(codeChoices.dis||[]),...(codeChoices.disAdd||[])].map(([id])=>id):[];
function subsidyRank(k,p){
 if(k==='power'){const v=GAP.powerProof?.(p);if(v)return v.c.includes('14')?0:v.c.includes('15')?1:2;const x=PP.get(p);return x?.code==='14'?0:x?.code==='15'?1:2;}
 if(k==='smart'){const keys=Object.keys(S.classes),hits=(p.codes||[]).map(c=>keys.indexOf(c)).filter(i=>i>=0);return hits.length?Math.min(...hits):keys.length;}
 const i=subsidyIds.findIndex(id=>matchCode(k,p,id));return i<0?subsidyIds.length:i;
}

function brandSort(group){
 const by=new Map();
 group.slice().sort((a,b)=>brandOrder(brandOf(a.x.p),brandOf(b.x.p))||brandOrder(dmName(a.x.p),dmName(b.x.p))||a.i-b.i).forEach(g=>{const b=brandOf(g.x.p);if(!by.has(b))by.set(b,[]);by.get(b).push(g);});
 const lists=[...by.values()],out=[];
 for(let n=0;out.length<group.length;n++)lists.forEach(l=>{if(l[n])out.push(l[n]);});
 return out;
}

const pending=(k,p)=>{const b=GAP.bucket?.(k,p);if(b)return b==='confirmed'?0:b==='possible'?1:2;const r=window.AT_VERIFY_DEC18?.get(p);return r&&r.s!=='確認'?1:0;};

const subsidyPicked=!!(filters.policy.length||filters.scheme.length||filters.part.length||filters.ei.length);
const selectedPending=(k,p)=>filters.policy.length?(policiesMatch(k,p,filters.policy,true)?0:1):powerMode&&(filters.scheme.length||filters.part.length)?(powerSetMatch(p,filters,true)?0:1):pending(k,p);
function tiered(rows){return [0,1,2].flatMap(t=>brandSort(rows.filter(g=>pending(g.x.k,g.x.p)===t)));}
function subsidySort(rows){
 const groups=new Map();
 rows.map((x,i)=>({x,i,r:subsidyRank(x.k,x.p)*3+selectedPending(x.k,x.p)})).forEach(g=>{if(!groups.has(g.r))groups.set(g.r,[]);groups.get(g.r).push(g);});
 return [...groups.keys()].sort((a,b)=>a-b).flatMap(r=>brandSort(groups.get(r))).map(({x})=>x);
}
const sortNote=q?'搜尋結果依型號相符的程度排列，不是推薦順序。':!subsidyPicked&&(powerMode||smartMode||subsidyIds.length)?'排序不是推薦，也不代表補助一定通過。各品牌輪流排（每輪依品牌名稱筆畫；其他品牌排完後，款數較多的品牌會連續出現），補助項目還要確認的款式排在已確認的後面，查不到補助資料的排在最後。選了上方的補助項目，會改成依項目分段。':(powerMode||smartMode||subsidyIds.length)?'列表依補助項目排列：'+(powerMode?'先身障基礎型（14），再進階型（15）':smartMode?'依長照輔具類別（EI）的順序':'先長照給付項目，再身障補助項目，順序和上方按鈕相同')+'；同一項目內各品牌輪流排（每輪依品牌名稱筆畫；其他品牌排完後，款數較多的品牌會連續出現）。選了補助項目時，只列出原廠資料寫明或可能符合所選條件的款式，還要確認的排在後面；其他款式請按「清除補助項目條件」查看。排序不是推薦，也不代表補助一定通過。':'排序不是推薦。各品牌輪流排（每輪依品牌名稱筆畫；其他品牌排完後，款數較多的品牌會連續出現），補助項目還要確認的款式排在已確認的後面，查不到補助資料的排在最後。';
function list(){
 const found=rowsFor();
 const results=q?found:subsidyPicked?subsidySort(found):tiered(found.map((x,i)=>({x,i}))).map(({x})=>x);
 const limit=Math.max(16,Math.min(1000,Number(get('limit'))||16));
 let body='<p role="status" id="dm-count" tabindex="-1">'+(q?'「'+esc(q)+'」找到 ':'共 ')+results.length+' 款'+(results.length>limit?'（顯示前 '+limit+' 款）':'')+'</p>';
 if(results.length>1)body+='<details class="dm-sort-note"><summary>排序與補助說明</summary><p class="muted">'+esc(sortNote)+'</p></details>';
 if(!results.length)return body+'<p>目前沒有符合這些條件的款式。'+(powerMode&&(powerType||powerPart)?'這個補助項目目前沒有原廠資料已確認的款式，可以看「還不能確定」的款式，或撥 089-232263 問臺東輔具中心。':(cat==='wheelchair'||caneMode||mobilityMode)?'請清除條件，或試別的功能。':feat?'可按「不限」看同類全部款式。':'試試少打幾個字，或換一個種類。')+'</p>';
 body+='<ul class="product-list">'+results.slice(0,limit).map(({k,p})=>{
  const c=k==='walker'&&DM.caneReview(p), m=k==='walker'&&DM.walkReview(p);
  const d=specFacts(k,p).filter(x=>!/^尚未核對/.test(x[1]));
  const model=mdl(p)&&dmName(p).indexOf(mdl(p))<0?' · '+mdl(p):'';
  const priorFact=DM.listFact(k,p,feat);const t0=(priorFact&&d.find(x=>x[0]===priorFact[0]))||d.find(x=>/載重|承重/.test(x[0]))||d.find(x=>!/還沒查到|規格出處|型式|提醒/.test(x[0]));

  const t=t0&&[t0[0],(v=>{const keep=String(v).split('；').filter(x=>!/^[^，、；：]{1,8}(?:待確認|還沒查到|還要確認|尚未核對|未列|未寫|未標示?)$/.test(x.trim()));return keep.length?keep.join('；'):v;})(t0[1])];
  const note0=k==='cushion'&&GAP.cushionProof?.(p)?GAP.cushionProof(p).facts.find(([k])=>k==='座墊寬 × 深')?.[1]:k==='mattress'&&GAP.mattressProof?.(p)?GAP.mattressProof(p).short:k==='bed'&&GAP.bedProof?.(p)?(v103BedShort[p.id]||GAP.bedProof(p).short):p.portal8?(GAP.bucket?.(k,p)?'':GAP.summary(k,p,GAP.note(p,window.AT_VERIFY_DEC18?.note(p)||'只查到入口網登錄；型式依品名暫分，規格與補助項目還要確認'))):k==='scooter'?(SC.get(p).regOnly?'':scooterH==='fold'||scooterH==='separate'||scooterH==='battery'?SC.facts(p)[2][1]:scooterH==='turn'?SC.get(p).turn:SC.get(p).dim+'｜載重 '+SC.get(p).load+' 公斤'):k==='cushion'?U.facts(p)[1][1]:k==='mattress'?A.facts(p).slice(1,3).map(([key,v],i)=>i===0&&!v.startsWith('尚未')?'床墊 '+v+(/公分/.test((GAP.words||String)(String(v)))?'':' 公分'):v).join('｜'):k==='bed'?CBed.facts(p).slice(0,3).map(([key,v],i)=>i?v:String(v).split('；').filter(z=>z!==CBed.label(CBed.get(p))).join('；')).filter(Boolean).join('｜'):k==='smart'?(GAP.smartProof?.(p)?.short||p.publicDifference):k==='transfer'?(GAP.transferHoistProof?.(p)?.short||[T.get(p).detail,T.get(p).size].filter(Boolean).join('；')):k==='hoist'&&GAP.transferHoistProof?.(p)?.short?GAP.transferHoistProof(p).short:k==='hoist'?(H.get(p).flag==='pair'?'原廠明列配對｜':'')+H.get(p).detail:k==='bath'?B.useLabel(p)+'（'+B.useNote(p)+'）；'+(B.info(p).wheel==='none'?'無輪':B.info(p).wheel==='wheeled'?'有輪':'輪具請確認')+'。'+(B.review(p)?.detail||''):k==='power'?(v101PowerShort[p.id]|| (DM.hasSpecs(k,p)?(d[0]?.[1]||'看此款配置'):GAP.filled?.(p)?'已補查原廠規格，請看產品頁':'只查到同型號登錄，還沒查到規格')):m?((feat&&t)?t[0]+'：'+t[1]:m.note):c&&!feat?c.note:t?t[0]+'：'+t[1]:k==='wheelchair'&&DM.wheelReview(p)?.k!=='unknown'&&DM.wheelReview(p)?.note||cardFact(k,p);

  const note=(()=>{if(GAP.withdrawn?.(p)&&!GAP.cushionProof?.(p))return '原廠同型號的完整規格請向廠商確認';let n=(GAP.words||String)(String(note0||''));

   n=n.replace(/[（(][^（）()0-9]{1,10}(?:還沒查到|未寫|未標示?|未列)[）)]/g,'');
   {const MISSX=/^[^，、；：]{1,10}(?:待確認|還沒查到|還要確認|尚未核對|未列|未寫|未標示?|未核實|未核到)。?$|^(?:原表|原廠規格表|原廠頁|原廠|此頁)?(?:未列|未核到|未找到|未查到|還沒查到)[^，、；：]{1,14}。?$|^[^：]{1,14}：$/,seen=new Set();
    n=n.replace(/[，,][^，,；｜。]{1,12}(?:還沒查到|未核實|未寫|未列|未標示?)(?=[。；｜]|$)/g,'');
    n=n.split('｜').map(seg=>seg.split('；').map(x=>x.trim()).filter(x=>{if(!x||MISSX.test(x)||/^[^；｜]{1,16}：(?:還沒查到|待確認|尚未核對|還要確認)(?:[（(][^）)]*[）)])?。?$/.test(x)||/^床墊尺寸不等於床體外徑。?$/.test(x))return false;const key=x.replace(/^[^：]{1,14}：/,'').replace(/[。\s]/g,'');if(seen.has(key))return false;seen.add(key);return true;}).join('；')).filter(Boolean).join('｜')||n;}if(n.length>70){const cut=n.slice(0,70);let c2=cut.replace(/[；，、｜][^；，、｜]*$/,'');if(c2.replace(/^[^：]{0,12}：/,'').length<20)c2=cut.slice(0,66);n=c2+'…';}if(/還沒查到規格/.test(n))return n;if(k==='smart'||k==='power'||k==='scooter'||(k==='bed'&&n)||/\d\s*(?:公分|公斤|吋|cm|kg|段|分鐘|公釐|mm)/.test(n))return n;const f=cardFact(k,p);if(f&&n&&(n.includes(f)||f.includes(n)))return n.length>=f.length?n:f;if(f&&n){const fv=f.replace(/^[^：]{1,20}：/,'').replace(/…$/,'').replace(/\s*公分$/,'').replace(/[。\s]/g,'');if(fv&&n.replace(/\s/g,'').includes(fv))return n;}return [n,f].filter(Boolean).join('｜');})();
  const canonMeasure=x=>String(x).replace(/\s/g,'').toLowerCase().replace(/kg/g,'公斤').replace(/cm/g,'公分').replace(/mm/g,'公釐').replace(/～|~/g,'–');
  const measureRE=/\d+(?:\.\d+)?(?:\s*[–~～-]\s*\d+(?:\.\d+)?)?\s*(?:公分|公斤|吋|公釐|毫米|公克|公里|cm|kg|mm|g)(?![a-z])/gi;
  const currentMeasures=canonMeasure(d.map(r=>r.join('：')).join('｜'));
  const noteChecked=([...note.matchAll(measureRE)].some(m=>!currentMeasures.includes(canonMeasure(m[0])))?cardFact(k,p):note).replace(/(最大載重|最大承重|載重|承重)[：:]\s*\1(?:[：:]\s*|\s+)/g,'$1：');
  const map=filters.policy.filter(id=>matchAny(k,p,id)).map(id=>(id.startsWith('E')?'長照 ':'身障 ')+id.replace(/^0/,'')+' 項目對照'+(!matchCode(k,p,id)?'：可能符合，還要確認':'')).join('；');
  const proof=GAP.license?.(k,p)?.sourceURL?' · 有原廠同型號資料':k==='cushion'&&(v104CushionOriginal[p.id]||v104CushionNoSource[p.id])?(v104CushionOriginal[p.id]?.kind==='exact'?' · 有原廠同型號資料':v104CushionOriginal[p.id]?' · 原廠系列參考':' · 原廠規格待確認'):k==='bed'&&(v103BedOriginal[p.id]||v103BedNoSource[p.id])?(v103BedOriginal[p.id]?.kind==='exact'?' · 有原廠同型號資料':v103BedOriginal[p.id]?' · 原廠系列參考':' · 原廠規格待確認'):k==='smart'?' · 政府登錄資料':k==='mattress'&&GAP.mattressProof?.(p)?(GAP.mattressProof(p).original?' · 有原廠資料':' · 原廠規格待確認'):GAP.withdrawn?.(p)?' · 完整規格還沒查到':(k==='scooter'||k==='power')?(specOK(k,p)?' · 有原廠規格':k==='power'&&v101PowerShort[p.id]&&p.id.includes('P200 豪華行')?' · 政府登錄／版本需確認':' · 只查到政府登錄'):m?(m.url||m.basis==='family'?' · 有原廠資料':m.basis==='photo'?'':DM.hasSpecs(k,p)?' · 有原廠規格':' · 原廠規格還沒查到'):DM.hasSpecs(k,p)?' · 有原廠規格':'';
  return '<li class="catalog-row"><a class="product-link" href="'+esc(itemHref(k,p))+'"><span class="muted">'+esc(brandOf(p)+model+proof)+'</span><strong>'+esc(dmName(p))+'</strong><span class="muted">'+esc([(k==='wheelchair'?DM.wheelTypeLabel(p):k==='bath'?'浴廁輔具':k==='hoist'?H.label(H.get(p)):k==='transfer'?T.label(T.get(p)):k==='bed'?CBed.label(CBed.get(p)):k==='mattress'?(GAP.mattressProof?.(p)?.label||A.label(A.get(p))):k==='cushion'?(GAP.cushionProof?.(p)?.label||U.label(U.get(p))):k==='scooter'?SC.label(SC.get(p)):m?DM.mobilityLabel(p):type(p)),noteChecked].map(x=>String(x||'')).filter((x,i,arr)=>x&&!/^型式(待核對|還要確認)$/.test(x)&&!(i===0&&arr[1]&&String(arr[1]).split(/[｜；]/).some(seg=>seg.trim().startsWith(x)))).join('｜'))+(p.govOnly?'｜舊資料':'')+'</span>'+(map?'<span class="muted">'+esc(map)+'</span>':'')+(GAP.bucket?.(k,p)?'<span class="muted">補助：'+esc((GAP.words||String)(subSummary(k,p)).replace(/^已確認：/,'已確認 '))+'</span>':'')+(GAP.license?.(k,p)?'<span class="muted dm-license-badge">'+esc(GAP.license(k,p).short)+'</span>':'')+(k==='smart'?'<span class="muted">'+esc([S.classify(p),S.official(p)].filter(Boolean).join('｜'))+'</span>':'')+(k==='power'&&powerLabel(k,p)?'<span class="muted">'+esc(powerLabel(k,p))+'</span>':'')+(k==='wheelchair'&&DM.wheelAddLabel(p)?'<span class="muted">附加功能：'+esc(DM.wheelAddLabel(p))+'</span>':'')+'</a>'+compareButton(p.id)+'</li>';
 }).join('')+'</ul>';
 if(results.length>limit)body+='<p><a class="action" href="'+esc(link({cat,q,group:catGroup,body:filters.body,feat:filters.feat,evidence:verified,...powerParams(),limit:limit+16}))+'">再看 '+Math.min(results.length-limit,16)+' 款</a></p>';
 return body;
}
function dealers(k,p){

 const a=DM.dealer(p),contact=DM.exact[p.id]?.contact;
 let inside='<p>想看實品或問哪裡買得到，可以撥 <a href="tel:089232263">089-232263</a> 問臺東輔具中心，或向原廠詢問臺東的經銷。</p>';
 if(a?.url)inside+='<a class="line-link" href="'+esc(a.url)+'">看原廠公布的經銷據點</a>';
 else if(contact)inside+='<a class="line-link" href="'+esc(contact)+'">向原廠詢問臺東經銷</a>';
 return '<section class="callout" id="taitung-stock" aria-labelledby="stores-heading"><h2 id="stores-heading" tabindex="-1">在臺東可以問誰？</h2>'+SR.markup(k,'legacy',k==='walker'&&/購物車/.test(DM.mobilityLabel(p)||'')?'shopping':k==='hoist'&&H.get(p)?.kind==='sling'?'sling':k==='smart'?p.statusGroup:'')+'<h3>只想問產品或試看實品</h3>'+inside+'</section>';
}
function sourceLinks(k,p){
 const {brand,gov,other,unavailable}=sourceGroups(k,p);
 return sourceMarkup(k,p,brand,gov,other,unavailable);
}

const NOTMAKER=/(^|\.)(wheelchair\.com\.tw|gothe\.tw|ezcare2525\.com\.tw|shopify\.com|fliphtml5\.com|yaozh\.com|neww\.tw|amazonaws\.com|line\.me|medicalexpo\.com|webnode\.tw|webnode\.page|just4u\.tw|ez66\.com\.tw|ez66\.com|momoshop\.com\.tw|pchome\.com\.tw|shopee\.tw|rakuten\.com\.tw)$|^shop\.(?!mayo-care\.)/;
// v94 link safety: confirmed browser certificate failures, never bypass TLS.
const v94UnsafeLinks=new Set([
 'https://www.eurovema.se/wp-content/uploads/2024/05/user-manual-volaris-compact-en.pdf',
 'https://www.eurovema.se/wp-content/uploads/2024/05/manuale-volaris-smart-discovery-patrol-en.pdf',
 'https://www.sunupcare.com.tw/userfiles/files/2024-%E9%95%B7%E7%85%A7%E8%BC%94%E5%85%B7%E7%9B%AE%E9%8C%84A4_compressed.pdf#page=7'
]);
function v94SafeHtml(h){return String(h).replace(/<a\b([^>]*?)href="([^"]+)"([^>]*?)>([\s\S]*?)<\/a>/gi,(all,b,url,c,label)=>v94UnsafeLinks.has(url.replace(/&amp;/g,'&'))?' <span class="muted">'+label+'（連結暫停，網站安全憑證異常）</span>':all);}
// v98: model-specific manufacturer source evidence; exact local and overseas/series references are deliberately separate.
const v98Original={"光星 NOVA::R82 Mustang 軀幹支撐型步態訓練器":{"kind":"international","url":"https://www.etac.com/products/paediatrics/walking-aids/r82-mustang/"},"安德貿易（Gemino／Trust Care）::Let's Go Out 輕便型戶外散步助行器（Trust Care）":{"kind":"international","url":"https://www.trustcare.se/media/xsibdd2o/let-s_go_out_user_manual_rev002_23072019.pdf#page=7"},"步態訓練專門代理品牌::上和勤 Ormesa GRILLO 軀幹支撐型步態訓練器":{"kind":"international","url":"https://www.ormesa.com/en/_grillo/"},"步態訓練專門代理品牌::上和勤 Ormesa Dynamico 輕便活動健步車":{"kind":"international","url":"https://www.ormesa.com/en/_dynamico/"},"步態訓練專門代理品牌::沛得適 Leckey MyWay+ 步態訓練器":{"kind":"international","url":"https://www.leckey.com/products/mywayplus"},"步態訓練專門代理品牌::普達康 TOPRO Taurus 機械式助行器（前臂支撐型）":{"kind":"series","url":"https://topromobility.com/en/products/walkers/"},"台灣製造與其他入口網品牌::祥巽 TR-01 帶輪助步車":{"kind":"exact","url":"https://sanction.com.tw/products/tr-01"},"康揚::輕便拐（KARMA Cane 03）":{"kind":"exact","url":"https://www.karma.com.tw/featured_item/karma-cane-03/"},"光星 NOVA::5610 大底座四點手杖":{"kind":"exact","url":"https://www.novaortho.com.tw/uploads/jNyodoFwlxseHHDL.pdf"},"光星 NOVA::GT-1012 腋下拐杖（S／M／L尺寸家族）":{"kind":"exact","url":"https://www.novaortho.com.tw/uploads/HxVMXOVueGogajuG.pdf#page=1"},"TacaoF::【TacaoF】日本幸和標準型助步車 KSIST02":{"kind":"series","url":"https://kowa-seisakusho.co.jp/tacaof/products/category/product/?id=458"},"光星 NOVA::4030 搖擺型助行器":{"kind":"exact","url":"https://www.novaortho.com.tw/uploads/lzkKVcbHBMoequkz.pdf#page=1"},"Sinano::【Sinano】新古典伸縮杖":{"kind":"series","url":"https://kainos.jp/adjustment/neoclassical_adjust.php"},"恆伸::ER2057鋁合金Ｋ型四腳拐杖-U型握把中爪款":{"kind":"series","url":"https://www.hengshen-tw.com/product_1406301.html"},"健樂福::SINANO日本製高級真田紐手杖-男款":{"kind":"series","url":"https://sinano.co.jp/english/cane_japantradition.php"},"健樂福::SINANO日本製高級真田紐手杖-女款":{"kind":"series","url":"https://sinano.co.jp/english/cane_japantradition.php"},"健樂福::SINANO日本製自由自在伸縮手杖":{"kind":"series","url":"https://www.kainos.jp/adjustment/free.html"},"健樂福::SINANO日本製新古典伸縮杖(柔軟握把)":{"kind":"series","url":"https://kainos.jp/adjustment/neoclassical_adjust.php"},"健樂福::SINANO抗菌樂折疊手杖":{"kind":"historical","url":"https://kainos.jp/folding/rakuda_tw.php"},"健樂福::Sinano日製抗菌折疊杖":{"kind":"historical","url":"https://kainos.jp/folding/rakuda_jp.html"},"健樂福::日本Sinano自在伸縮手杖(咖)":{"kind":"series","url":"https://www.kainos.jp/adjustment/free.html"}};
// v99: model-specific wheelchair source audit. Do not import overseas or brand-series dimensions.
const v99Original={"康揚::樂弧 (KM-9000)":{"kind":"exact","url":"https://www.karma.com.tw/featured_item/km-9000/"},"康揚::KM-AT20":{"kind":"exact","url":"https://www.karma.com.tw/featured_item/km-at20/"},"康揚::KM-AT60":{"kind":"exact","url":"https://www.karma.com.tw/featured_item/km-at60/"},"康揚::舒弧115 鋁合金輪椅 (KM-1510.3)":{"kind":"series","url":"https://www.karma.com.tw/karma-academy/s115-howtoprepare/","note":"原廠教學為舒弧115；先前14／24吋後輪配置未確認為臺灣現行版，請核對完整型號。"},"康揚::舒弧125 (KM-1520.3) S曲面移位型":{"kind":"exact","url":"https://www.karma.com.tw/featured_item/km-1520.3/"},"康揚::KM-1505":{"kind":"manual_entry","url":"https://www.karma.com.tw/download/manual_km-1505/","note":"官方手冊下載頁列 KM-1505／KM-1510；內文未核對。"},"康揚::變形金剛 標準款 (KM-8522 STD)":{"kind":"exact","url":"https://www.karma.com.tw/featured_item/km-8522-std/"},"康揚::SM-100.2 輕量化鋁合金輪椅":{"kind":"instruction","url":"https://www.karma.com.tw/karma-academy/sm100-2-iv-holder/","note":"只提供 SM-100.2 點滴架組裝教學，非產品型錄。"},"康揚::飆捷 Progeo Exelle Vario 高活動型":{"kind":"international","url":"https://www.permobil.com/products/manual-wheelchairs/progeo-exelle-vario"},"康揚::飆捷 Progeo Exelle 高活動型":{"kind":"international","url":"https://www.permobil.com/products/manual-wheelchairs/progeo-exelle"},"康揚::飆捷 Progeo Joker Energy 高活動型":{"kind":"international","url":"https://www.permobil.com/products/manual-wheelchairs/progeo-joker-energy"},"康揚::飆捷 Progeo Ego 高活動型":{"kind":"international","url":"https://www.permobil.com/en-gb/products/manual-wheelchairs/progeo-ego"},"祥巽::9D20":{"kind":"exact","url":"https://sanction.com.tw/products/luxury-wheelchair-9d20"},"祥巽::9D16":{"kind":"exact","url":"https://sanction.com.tw/products/luxury-wheelchair-9d16"},"祥巽::9DE1-22":{"kind":"exact","url":"https://sanction.com.tw/products/wheelchair-9de1-22"},"祥巽::SC-2316A-AB":{"kind":"exact","url":"https://sanction.com.tw/products/sc-2316"},"祥巽::M322A-AB":{"kind":"series","url":"https://sanction.com.tw/products/wheelchair-m322a-ab","note":"原廠頁含 MF／SC 前綴，登錄未列，型號版本須核對。"},"祥巽::9DE1-16":{"kind":"exact","url":"https://sanction.com.tw/products/wheelchair-9de1-16"},"頤辰::YC-615 中輪輪椅":{"kind":"exact","url":"https://yichen-tw.com/dm.php?c=2&f=YC-615R.jpg&i=1"},"頤辰::YC-800 小輪輪椅":{"kind":"exact","url":"https://yichen-tw.com/dm.php?c=2&f=YC-800R.jpg&i=6"},"光星 NOVA::Caneo XL 高荷重調整移位型手動輪椅":{"kind":"exact","url":"https://www.novaortho.com.tw/product/78"},"光星 NOVA::Caneo E 調整移位型手動輪椅(鼓剎版)":{"kind":"exact","url":"https://www.novaortho.com.tw/product/41"},"光星 NOVA::AS-RF 調整活動型手動輪椅":{"kind":"exact","url":"https://www.novaortho.com.tw/product/106"},"光星 NOVA::AS(01) 調整活動型手動輪椅":{"kind":"exact","url":"https://www.novaortho.com.tw/product/4"},"富士康::輪椅 躺款 16吋介護輪":{"kind":"brand_series","url":"https://www.fuzikon.url.tw/product_cg155340.html","note":"富致康型錄列多款 AB 系列；須確認實際完整型號和座寬。"},"富士康::輪椅 躺款 20吋自推輪":{"kind":"brand_series","url":"https://www.fuzikon.url.tw/product_cg155340.html","note":"富致康型錄列多款 AB 系列；須確認實際完整型號和座寬。"},"富士康::輪椅 仰款 16吋介護輪":{"kind":"brand_series","url":"https://www.fuzikon.url.tw/product_cg155340.html","note":"富致康型錄列多款 AC 系列；須確認實際完整型號和座寬。"},"富士康::輪椅 仰款 20吋自推輪":{"kind":"brand_series","url":"https://www.fuzikon.url.tw/product_cg155340.html","note":"富致康型錄列多款 AC 系列；須確認實際完整型號和座寬。"},"上和勤::Juditta全照護特製輪椅":{"kind":"international","url":"https://www.ormesa.com/en/_juditta/"},"光星 NOVA::Venus介護型休閒輪椅 紅色":{"kind":"series","url":"https://www.novaortho.com.tw/uploads/FdXREzfsNGjUolHy.pdf#page=2","note":"原廠 Venus 保固卡未區分顏色或完整規格。"},"沛得適::功能型擺位椅(KIT Seating System)":{"kind":"international","url":"https://www.leckey.com/media/2747/25346-leckey-kit-user-manual-multi-lang-new-ls243-02.pdf#page=1","note":"本手冊是 KIT 擺位座椅系統；輪椅底座及整組承重須另核。"},"強生::FR-31TR－尊爵７４７特輪(移動式沙發)":{"kind":"international","url":"https://www.matsunaga-w.co.jp/manual/pdf/fr31tr_2106.pdf","note":"日本原廠2021年手冊；臺灣實配及後續版本須確認。"},"均佳::JW-150 鋁合金輪椅(便利型)":{"kind":"manual_entry","url":"https://jinjia.com.tw/result.php?id=wheel-a2","note":"原廠選型頁列 JW-150；型錄圖明細尚未核對。"}};
// v100: bath chair exact / international / historical / related original source audit.
const v100Original={"中化銀髮事業::FZK4301便椅/便盆椅(附輪)":{"kind":"international","url":"https://fuzikon.com/index.php/product/index/g/e/id/6.html","note":"國際原廠同型號 FZK-4301，臺灣實際配置、尺寸與補助條件仍需確認；未採用已撤回的臺灣販售頁。"},"日華國際 感恩使者::T0821安壽隱藏式木製馬桶椅(日本製)":{"kind":"international","url":"https://anju.aronkasei.co.jp/catalog/digital/pdf/34.pdf#page=1","note":"日本型錄 533-062；T0821 是臺灣登錄名稱，實際配置及保固須確認。"},"安壽::【安壽】淋浴洗澡椅 536-30":{"kind":"international","url":"https://anju.aronkasei.co.jp/wp-content/themes/anju_theme/media/hoken/02nyuuyoku/onyoku_hp_hoken2.pdf#page=1","note":"536-30是臺灣縮寫；日本原廠紅536-306／藍536-307，非536-300；臺灣實品配備與水管相容性仍須確認。"},"RICHELL::可摺疊附扶手大洗澡椅-R型":{"kind":"historical","url":"https://www.richell.co.jp/ca/discontinued/item/?sid=047981","note":"日本原廠列扶手型048061／048062／048066 已停止生產；臺灣配備、庫存與供應需確認，不把無扶手版規格混入。"},"富士康::【富士康】洗澡椅/便盆椅 - 淺綠 FZK-4542":{"kind":"international","url":"https://fuzikon.com/index.php/product/index/g/e/id/10.html","note":"國際原廠同型號 FZK-4542，臺灣實際配置、尺寸與補助條件仍需確認；未採用已撤回的臺灣販售頁。"},"恆伸::ER5004鋁合金扶手可拆式洗澡椅":{"kind":"series","url":"https://www.hengshen-tw.com/product_1406270.html","note":"原廠頁為 ER5004 小背板-CN；與 ER50004-TW 不同，勿把兩款規格混用。臺灣售出版本需確認。"},"康格斯企業::康格斯Akvo兒童專用擺位洗澡椅":{"kind":"international","url":"https://en.akces-med.com/product/akvosego/","note":"國際原廠 AKVOSEGO 四種尺寸不同承重；75公斤是最大尺寸標示，臺灣實際尺寸及配備須確認。"},"富致康醫療器材::可折收溝槽洗澡椅FZK-185":{"kind":"international","url":"https://fuzikon.com/index.php/product/index/g/e/id/26.html","note":"國際原廠同型號 FZK-185，臺灣實際配置、尺寸與補助條件仍需確認；未採用已撤回的臺灣販售頁。"},"Etac group::「莫比堤」洗澡椅":{"kind":"series","url":"https://www.etac.com/globalassets/inriver/resources/document/usermanual/Hygiejne-juni-20142.pdf#page=17","note":"丹麥舊型 Mobil Tip 80209017 可能對應；原廠座寬48、座高60公分，原登錄座高48公分未確認，不能直接套用。"},"Etac group::浴缸用洗澡椅(Rufus bath chair)":{"kind":"historical","url":"https://www.etac.com/globalassets/0-sweden/support/produktinformation-och-nyheter/samlings-pdfer-produktinformation/pi-samlingsblad-helar-2021-low.pdf#page=34","note":"原廠2021公告列70／74公分浴缸椅停產，不是現貨證明；Rufus Plus 浴板不同款。"}};
const v100ExcludedReasons={"金舒福::三角防滑洗澡椅(浴室牆角專用)":"既有資料明列三角無背洗澡凳；未取得相反的合格同型號資料，先暫移出本項補助型錄。","富士康::【富士康】旋轉洗澡椅 FZK-0035":"既有政府同型號登錄明載無背靠；本款不符合沐浴椅或便盆椅背靠規格。"};
// v101: power source review; government-only references never become maker evidence.
const v101PowerOriginal={"必翔::888WA 電動輪椅":{"kind":"exact","url":"https://lmspiq.fda.gov.tw/api/public/storage/download/2FB8D3B6-758D-40CD-8190-03C36F440F7E","note":"食藥署收錄的臺灣同型號規格表（001520）與國際版的尺寸、承重、續航及充電配置不同，請以實車標籤與現行臺灣說明書核對。","extra":[{"url":"https://www.pihsiang.com/?p=2703","label":"看國際原廠產品與圖片（臺灣配置需確認）"}]},"必翔::888WNLL 電動輪椅":{"kind":"exact","url":"https://lmspiq.fda.gov.tw/api/public/storage/download/2FB8D3B6-758D-40CD-8190-03C36F440F7E","note":"食藥署收錄的臺灣同型號規格表（001520）與國際版的車寬、續航及電池／充電配置不同，須核對實車。","extra":[{"url":"https://www.pihsiang.com/?p=2724","label":"看國際原廠產品與圖片（臺灣配置需確認）"}]},"利遊::JOY RIDER電動輪椅":{"kind":"exact","url":"https://lmspiq.fda.gov.tw/api/public/storage/download/877A5A91-872D-43BD-B3F1-322C09D2E818#page=9","note":"兩筆政府登錄均為 Joy Rider (L)，不是一般版。臺灣核定說明書第9–10頁與國際原廠 L 版的承重、座深及迴轉數值有差異；依購置實車標籤確認。","extra":[{"url":"https://www.dkcity.com/product-detail.php?id=155","label":"看國際原廠 JoyRider L 產品（非臺灣核定規格）"}]},"樂匠::電動輪椅 JoyRider JR05":{"kind":"exact","url":"https://lmspiq.fda.gov.tw/api/public/storage/download/877A5A91-872D-43BD-B3F1-322C09D2E818#page=9","note":"兩筆政府登錄均為 Joy Rider (L)，不是一般版。臺灣核定說明書第9–10頁與國際原廠 L 版的承重、座深及迴轉數值有差異；依購置實車標籤確認。","extra":[{"url":"https://www.dkcity.com/product-detail.php?id=155","label":"看國際原廠 JoyRider L 產品（非臺灣核定規格）"}]},"國睦::多功能可調式電動輪椅 P200 豪華行":{"kind":"historical","url":"https://www.meritshealth.com.tw/components/com_flexicontent/medias/p200---------------------.pdf#page=14","note":"原廠 P200 手冊的承重、車重與續航和政府登錄豪華行不一致；手冊內車體及電控保固一年。不能當目前這款臺灣配置或身障合格證明。","extra":[{"url":"https://www.meritshealth.com.tw/components/com_flexicontent/medias/p200---------------------.pdf#page=33","label":"看 P200 舊手冊保固頁（版本需核對）"},{"url":"https://www.meritshealth.com/power-wheelchairs/rear-wheel-drive/p200-titan","label":"看國際原廠 P200 TITAN（非臺灣實配證明）"}]}};
const v101NoSourceNotes={"維順 Heartway::P23C 電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。 舊版功能或展商數字先不列為本款確定規格。","維順 Heartway::P23R 擺位電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。","維順 Heartway::P16R 擺位電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。","維順 Heartway::P13RT（擺位椅＋Tilt-in-space）電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。","維順 Heartway::P13R 擺位電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。 舊版功能或展商數字先不列為本款確定規格。","維順 Heartway::P13C 電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。","維順 Heartway::P11RT（擺位椅＋Tilt-in-space）電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。","維順 Heartway::P11R（擺位型）電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。","維順 Heartway::P4ASR（擺位型）電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。","維順 Heartway::P4AS 電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。","維順 Heartway::HP9C 動力輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。","維順 Heartway::P15S（輕便型）電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。","維順 Heartway::P17R（擺位型）電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。 舊版功能或展商數字先不列為本款確定規格。","維順 Heartway::P4R 電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。","維順 Heartway::P4F 電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。","維順 Heartway::HP4 電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。","維順 Heartway::P18CL 電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。","維順 Heartway::P12H 電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。","維順 Heartway::HP6S 電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。","維順 Heartway::HP6RT 電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。 舊版功能或展商數字先不列為本款確定規格。","維順 Heartway::HP6R 電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。 舊版功能或展商數字先不列為本款確定規格。","崴鴻::騰雲J / Rocket J":"現有政府同型登錄可查；原廠舊品頁已無法確認，現行官網的騰雲及出雲 J 並非本款，不互用尺寸或功能。","崴鴻::騰雲II 特仕版 / ROCKET PLUS":"現有政府同型登錄可查；原廠舊品頁已無法確認，現行官網的騰雲及出雲 J 並非本款，不互用尺寸或功能。","維順 Heartway::P16RTL(擺位椅+Tilt-in-space+LED燈組)電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。","維順 Heartway::P18RTL(擺位椅+ Tilt-in-space+LED燈)電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。","維順 Heartway::P18RL(擺位椅+LED燈組)電動輪椅":"政府登錄列此型號；食藥署112年7月4日核定規格表沒有本款完整型號。請向原廠確認現行完整型號、規格及有效許可證。","伍氏::伍氏醫療電動輪椅Mambo 3":"政府登錄列 Mambo 3；原廠現行網站僅列 MAMBO 312，不能當作同款。美國 FDA 歷年同型號登錄不代表臺灣配置或補助。"};
const v101PowerRefs={"維順 Heartway::P4AS 電動輪椅":[{"url":"https://www.accessdata.fda.gov/cdrh_docs/pdf6/K063475.pdf#page=3","label":"看美國 FDA 歷年 P4AS 型號資料（非臺灣規格或補助證明）"}],"維順 Heartway::P4R 電動輪椅":[{"url":"https://www.accessdata.fda.gov/cdrh_docs/pdf6/K063307.pdf#page=3","label":"看美國 FDA 歷年 P4R 型號資料（非臺灣規格或補助證明）"}],"伍氏::伍氏醫療電動輪椅Mambo 3":[{"url":"https://www.accessdata.fda.gov/cdrh_docs/pdf3/K030707.pdf#page=3","label":"看美國 FDA 歷年 Mambo 3 型號資料（非臺灣規格或補助證明）"}]};
// v102: smart device original / component / service source evidence, never proof of full rental package.
const v102SmartOriginal={"ltcat::00013-000003":{"kind":"series","url":"https://www.50home.com.tw/","note":"原廠服務總覽含不同感測器與守護中心；本款 B 版是臥床偵測組，具體設備以政府登錄為準。","extra":[]},"ltcat::00016-000001":{"kind":"series","url":"https://www.sks.com.tw/SmartHome/Care","note":"原廠安心照護服務總覽有多種機器或方案；未列 SKH-7210 完整型號，不把其他服務或臺東到宅服務當作本組已包含。","extra":[]},"ltcat::00010-000004":{"kind":"component","url":"https://lmspiq.fda.gov.tw/api/public/storage/download/4F8C1295-5725-4ED5-B8EC-49CBF13F41C7#page=3","note":"食藥署核定 BestShape Go 雙用代步助行器及 Go PW 電動輪椅的兩份原廠手冊；本款專業版 App 服務依 LTCAT 登錄，不由硬體手冊推定。","extra":[{"url":"https://lmspiq.fda.gov.tw/api/public/storage/download/B3DA79DF-91BD-4F84-9E2A-24293D7C295B#page=3","label":"看 Go PW 電動輪椅原廠核定使用說明"}]},"ltcat::00007-000003":{"kind":"series","url":"https://www.foreaider.com/product/category/smart-sensing-pad","note":"原廠氣墊不同版本比較；家庭版 Std-RM 100C 另含血壓、血氧、額溫量測及家庭版 App，原廠此頁未列全套組合。","extra":[]},"ltcat::00006-000001":{"kind":"series","url":"https://www.ahoku.com.tw/zh-TW/news/AHOKU-news-2025-005.html","note":"歐格原廠發布 ANT 小安照顧助理的功能與照片；未列 ANT One 型號與本款配置，勿套用其他量測組。","extra":[]},"ltcat::00011-000001":{"kind":"exact","url":"https://lmspiq.fda.gov.tw/api/public/storage/download/C1654225-916A-4CC3-AED0-CD9CA7AA2EF7#page=1","note":"原廠核定說明書明列 HIME-001-A；同系列另有 B、C、D，感應區尺寸與整體尺寸不同。先確認適用成人體重、放置位置及校正。","extra":[]},"ltcat::00008-000001":{"kind":"series","url":"https://www.ptcom.com.tw/otcare/","note":"原廠同名伊鍵通 Ai+ 服務頁含通話主機、體動感測與備援，但未列 OT Guard 型號；原廠列臺東東美，與115/10/19政府智慧租賃名冊不一致，需向承辦確認。","extra":[]},"ltcat::00009-000001":{"kind":"series","url":"https://www.seda-gtech.com.tw/whizpad","note":"原廠 WhizPad 安心臥智慧床墊說明未列 SP-600 料號；薄墊與厚墊版本、系統配備仍以本型號登錄及實品為準。","extra":[]},"ltcat::00002-000001":{"kind":"instruction","url":"https://humetrics.ai/wp-content/uploads/2026/07/%E5%B1%85%E5%AE%B6%E8%AA%AA%E6%98%8E%E6%9B%B8_Print260410.pdf","note":"原廠居家 iCue 安裝說明書介紹感測墊及網路設定，未明列 SM_N01/iCue_Hah 完整組合；生理量測設備依政府登錄並各按說明書使用。","extra":[]},"ltcat::00005-000001":{"kind":"series","url":"https://www.solonic.tw/products_detail/62","note":"原廠同名全自動排泄處理機說明有自動抽吸、沖洗及烘乾，未明列 SL-EEI02M 字號，實際包褲、禁忌與清潔方式依本款登錄和說明。","extra":[]},"ltcat::00001-000002":{"kind":"series","url":"https://www.freebionics.com.tw/en/news/articles/Exhibitions/FREE-Bionics-Showcases-Taiwans-Smart-Exoskeleton-Technology-at-MEDICA-2026","note":"原廠展會資訊有 HipBO 動力髖輔具，但沒有明列 HB-PR-01；勿將新款活動用版本、HB-PR-02 或其他外骨骼規格套到本款。","extra":[]},"ltcat::00013-000002":{"kind":"series","url":"https://www.50home.com.tw/","note":"原廠服務總覽含多種感測與守護中心；本款 C 版含血糖血壓量測，勿與 A/B 版或其他設備混為一套。","extra":[]},"ltcat::00007-000001":{"kind":"series","url":"https://www.foreaider.com/product/smart-sensing-pad/smart-sensing-pad","note":"原廠 ForeAider Z 進階版有生理趨勢監測；未明列 Std-V101 型號。政府登錄承重至少220公斤，原廠頁建議總重30–150公斤（含床墊與所有物品），不可當成使用者可承重220公斤。","extra":[]},"ltcat::00002-000002":{"kind":"instruction","url":"https://humetrics.ai/wp-content/uploads/2026/07/%E5%B1%85%E5%AE%B6%E8%AA%AA%E6%98%8E%E6%9B%B8_Print260410.pdf","note":"原廠居家 iCue 安裝說明書，未明列 SM_N01 型號；本款為感測墊組而非含生理量測設備的98款。","extra":[]},"ltcat::00005-000002":{"kind":"series","url":"https://www.solonic.tw/products_detail/64","note":"原廠公開 AIoT 智慧翻身輔助器 EX 說明；此頁未明列 SL-BBI00M-EX 料號，實際搭配床墊、感測及照護方案以政府登錄和實機說明為準。","extra":[]},"ltcat::00001-000001":{"kind":"exact","url":"https://lmspiq.fda.gov.tw/api/public/storage/download/F46041E0-69D8-48E4-B5F5-4554935961FF#page=1","note":"食藥署核定原廠手冊明列 FW-PR-01/02；適用身高約150–190公分、體重低於100公斤，必須經專業評估訓練、合格陪同和適用輔具協助。","extra":[]},"ltcat::00013-000001":{"kind":"series","url":"https://www.50home.com.tw/","note":"原廠服務總覽有多種感測與照護功能；50home A 版只依政府列出的組合，不能把 B/C 版的臥床或生理量測套進來。","extra":[]},"ltcat::00010-000002":{"kind":"component","url":"https://lmspiq.fda.gov.tw/api/public/storage/download/2821CF96-B650-4232-92BD-DCBBF184B4D7#page=2","note":"食藥署核定 VS 感測器及 SleepTest 軟體說明書均對應登錄者；兩份手冊不證明本租賃方案的 LINE 與雲端配備，心律調節器使用者不適用；SleepTest 須由醫事人員判讀。","extra":[{"url":"https://lmspiq.fda.gov.tw/api/public/storage/download/9501ACEA-0194-407C-9CA1-3933096801B2#page=1","label":"看 SleepTest 軟體原廠核定說明書"}]},"ltcat::00007-000002":{"kind":"series","url":"https://www.foreaider.com/product/smart-sensing-pad--1","note":"原廠 Z Lite 版不含生理監測，未明列 Lite-V101 型號。政府登錄承重至少220公斤，原廠頁建議總重30–150公斤（含床墊與所有物品），不可視為使用者可承重220公斤。","extra":[]},"ltcat::00010-000003":{"kind":"component","url":"https://lmspiq.fda.gov.tw/api/public/storage/download/4F8C1295-5725-4ED5-B8EC-49CBF13F41C7#page=3","note":"BestShape Go 與 Go PW 兩份核定本對應登錄基本車體；一般版登錄未列 App 服務，不因手冊可搭配 App 就推定含專業版服務。","extra":[{"url":"https://lmspiq.fda.gov.tw/api/public/storage/download/B3DA79DF-91BD-4F84-9E2A-24293D7C295B#page=3","label":"看 Go PW 電動輪椅原廠核定使用說明"}]},"ltcat::00019-000003":{"kind":"component","url":"https://www.rollz.com/wp-content/uploads/2026/08/User-Guide-RM-RMP_NL_DE_EN_FR_2026_web.pdf","note":"國際原廠 Rollz Motion 系列雙用車體手冊；臺灣登錄未列 Motion 具體版本，此文件不含 JUST4U 感測套件。座椅等配置以本款實車與政府登錄為準。","extra":[]},"ltcat::00019-000002":{"kind":"component","url":"https://www.rollz.com/wp-content/uploads/2025/09/User-Guide-Rollz-Air-EN_NL_DE_FR_2025.02.pdf","note":"國際原廠 Rollz Air 車體手冊對應登錄所列基礎車型；手冊依尺寸列不同重量，沒有臺灣 JUST4U 感測套件，不套海外總重。","extra":[]},"ltcat::00019-000001":{"kind":"component","url":"https://saljol.ch/wp-content/uploads/2025/07/wr-ba-2025-01-de-en-web-2-3.pdf","note":"SALJOL 原廠室內助行車手冊列 WR43/50/53/56，登錄未列具體 WR 料號；木座及車體配件、臺灣智慧套件依本款配置確認。","extra":[]},"ltcat::00004-000003":{"kind":"series","url":"https://ultra-tag.com/home-shoe/","note":"有創原廠 UltraTag 智慧休閒鞋系列說明未列 UT-SNK01，原廠系列標示 BLE5.0、登錄款 BLE5.2，不能視為同版本；定位並非連續GPS。","extra":[]},"ltcat::00004-000001":{"kind":"series","url":"https://ultra-tag.com/file/AI%E6%99%BA%E6%85%A7%E5%AE%9A%E4%BD%8D%E9%9E%8B%E5%A2%8Av1.pdf","note":"原廠型錄同名 AI 智慧定位鞋墊，列 BLE、S/M/L 與 App；政府未列型號，型錄上的定位元件料號不等於整套政府登錄型號，不是連續 GPS。","extra":[]}};
const v102SmartNoSource={"ltcat::00019-000007":"政府登錄是動態懸吊助行車及感測套件；未找到同套件原廠文件。先確認車體版本、感測套件及外接電源。","ltcat::00018-000001":"未找到 LM-TF333 同型號原廠文件。床架、壓力感測墊與另加通訊卡的租賃配置請分開確認。","ltcat::00014-000001":"未取得 C4U S-1000 同型號原廠產品或說明書。以政府同配置登錄查感測器、呼叫器及推播條件。","ltcat::00015-000001":"未取得 YM-TTDC-B001-00 非交易型原廠資料。政府登錄的單組接收器、感測器與室內定位範圍請依實際配置。","ltcat::00003-000001":"MW-111-1 的起立訓練與感測配置須按本款核對，未找到同尾碼原廠手冊。","ltcat::00019-000006":"未找到 Let’s Go-6 完整智慧復能組原廠文件；務必確認軀幹支撐、用戶尺寸及外接感測電源。","ltcat::00010-000001":"未找到 BestShape Care 同型號可開啟的原廠資料；政府登錄為安全看視設備，不應借用 VS 或 SleepTest 的醫材說明書。","ltcat::00003-000002":"未找到 MW-113-1 同尾碼原廠手冊；其他 MW 站立訓練產品不作為本款步態感測規格。","ltcat::00011-000002":"原廠網站只有 nFOPT 光纖技術總覽，無 USC-003B-10 同型號坐墊規格；以政府登錄查詢，不將薄墊或減壓坐墊規格直接套用。","ltcat::00019-000005":"未找到 Let’s Go-5 同配置非交易型原廠資料；前臂支撐、身形調整與感測電源依本款政府登錄。","ltcat::00011-000003":"原廠網站只有 nFOPT 技術總覽，未找到 HIME-001-E 產品文件；食藥署 HIME-001-A/B/C/D 手冊不含 E，不套用。","ltcat::00019-000004":"未找到 Let’s Go-4 完整智慧復能組原廠文件；車體、握把／坐墊配置及感測套件要分開核對。","ltcat::00004-000002":"原廠找到智慧休閒鞋與鞋墊系列，但未找到 UT-SLP01 防護拖鞋具體型號。保留政府登錄，不混用鞋款尺寸或功能。","sfaa-smart::4bc1e2b49ff927f601a031c8a29302da":"原廠沖澡款頁含購物流程；未找到無交易流程的同型號使用手冊。政府登錄僅供一般參考，手錶不是 EI05 智慧看視給付品項。"};
const v102SmartFacts={"ltcat::00007-000002":[["主要功能","Lite基礎版床下感測，離床、臥床提醒。"],["感測／使用方式","床墊下感知氣墊（壓力／重量感測）偵測在床、離床與離床過久，App 推播給照顧者"],["登錄組合（不同版本勿混用）","1.智慧感知氣墊 LITE 版1(張)；2.感測主機1(臺)；備註：方案包含App服務"],["產品尺寸","長：39-78公分、寬：23-46公分、高：0.1公分-1.5公分（政府登錄；原廠 Z 系列頁另有710×460×9毫米，版本待核對）"],["產品重量","0.9公斤（政府登錄；原廠 Z 系列頁約80公克，可能不同配置）"],["承重／適用體重","LTCAT 登錄載「至少220公斤」；原廠現行Z Lite建議承載總重30–150公斤（含床墊及床上物品）。同型號及承重定義未證實一致；不能當作使用者可承重220公斤。使用前請向廠商確認。"],["通訊方式","Wi-Fi"],["警示與回饋","離床/床沿活動警示；夜間作息狀態紀錄"],["通知誰／如何查看","離床、床沿活動或離床超過設定時間時，App 推播通知照顧者，可遠端調整設定；登錄資料沒寫有人員回應服務"],["環境與使用限制","不含標準版心率／呼吸量測功能；確認床墊與通知方案。 原廠說明需穩定 Wi-Fi，斷網無法發通知且沒有本機離床警報；實際方案請確認備援。"],["資料類型、補助代碼與配置","長照輔具平台登錄：限租賃｜EI04 居家照顧床類／EI05 安全看視類｜平台編號 00007-000002"],["臺東服務","臺東115年度公開名冊未列此型號的供應／備查配置；先向所在地承辦確認。"],["規格出處","衛福部長照輔具平台同配置登錄；更新 2026-12-23 16:45；2026-12-29 查證，非地方供應或個人核定。 原廠 Z 系列產品資訊（版本與載重定義需確認）；2026-12-30查核。"]],"ltcat::00007-000001":[["主要功能","標準版床下感測，離床、臥床、心率及呼吸趨勢。"],["感測／使用方式","床墊下感知氣墊（壓力／重量感測）偵測離床、坐起、心率與呼吸趨勢，Wi-Fi 傳輸"],["登錄組合（不同版本勿混用）","1.智慧感知氣墊標準版1(張)；2.感測主機1(臺)；備註：方案包含App服務"],["產品尺寸","長：39-78公分、寬：23-46公分、高：0.1公分-1.5公分（政府登錄；原廠 Z 系列頁另有710×460×9毫米，版本待核對）"],["產品重量","0.9公斤（政府登錄；原廠 Z 系列頁約80公克，可能不同配置）"],["承重／適用體重","LTCAT 登錄載「至少220公斤」；原廠現行Z進階版建議承載總重30–150公斤（含床墊及床上物品）。同型號及承重定義未證實一致；不能當作使用者可承重220公斤。使用前請向廠商確認。"],["通訊方式","Wi-Fi"],["警示與回饋","行為/活動模式異常警示；久臥/未翻身提醒；離床/床緣活動警示；生理徵象異常警示"],["通知誰／如何查看","行為異常、久臥未翻身、離床或床緣活動、心率呼吸異常時發警示，經 Wi-Fi 傳到 App 通知照顧者，可遠端看紀錄、調整參數；登錄資料沒寫有人員回應服務"],["環境與使用限制","床墊厚度不超過30公分，防潑水不等於可浸水；異常趨勢不可取代醫療診斷。 原廠說明需穩定 Wi-Fi，斷網無法發通知且沒有本機離床警報；實際方案請確認備援。"],["資料類型、補助代碼與配置","長照輔具平台登錄：限租賃｜EI04 居家照顧床類／EI05 安全看視類｜平台編號 00007-000001"],["臺東服務","臺東115年度公開名冊未列此型號的供應／備查配置；先向所在地承辦確認。"],["規格出處","衛福部長照輔具平台同配置登錄；更新 2026-12-23 16:45；2026-12-29 查證，非地方供應或個人核定。 原廠 Z 系列產品資訊（版本與載重定義需確認）；2026-12-30查核。"]],"ltcat::00011-000001":[["主要功能","非穿戴光纖床邊感測；用於床緣、離床與久臥提醒。"],["感測／使用方式","非穿戴光纖薄墊，可看床緣、離床、久臥。"],["登錄組合（不同版本勿混用）","1.智慧光纖薄墊監視器1(組)"],["產品尺寸","政府登錄整體93×19.7×1.65公分；原廠核定 HIME-001-A 光纖感應區75×19.2公分，兩者尺寸定義不同。"],["產品重量","0.4公斤"],["承重／適用體重","LTCAT 登錄承重250公斤；食藥署同型號核定說明書適用45公斤以上成人。250公斤不等於已證實的安全使用者體重上限；如超出感測範圍應停止使用並確認。"],["通訊方式","藍牙、可接gateway延伸Wi-Fi、有線網路、4G/5G"],["警示與回饋","行為/活動模式異常警示；久臥/未翻身提醒；離床/床緣活動警示；生理徵象異常警示；設備異常警示"],["通知誰／如何查看","依租用方案確認接收裝置與通知人。"],["環境與使用限制","需平整放置、初裝或更換床墊時無人離床校正。原廠核定本列適用45公斤以上成人；持續性抖動的帕金森氏症患者不適用，姿勢、震動與墊材會影響量測。數據須由合格醫師判讀；不要替代診斷。"],["資料類型、補助代碼與配置","長照輔具平台登錄：限租賃｜EI04 居家照顧床類／EI05 安全看視類｜平台編號 00011-000001"],["臺東服務","臺東115年度公開名冊未列此型號的供應／備查配置；先向所在地承辦確認。"],["規格出處","政府登錄及食藥署核定原廠 HIME-001-A 說明書（008158，第1、4頁）；2026-12-30查核，非地方供應或個人核定。 政府登錄更新 2026-12-23 16:57。"]],"ltcat::00010-000002":[["主要功能","毫米波非影像生理及活動感測，LINE提示。"],["感測／使用方式","毫米波非接觸感測動作、心率、呼吸，不用影像；Wi-Fi 傳輸，可 LINE 推播"],["登錄組合（不同版本勿混用）","1.主機1(臺)；2.電源插座1(個)；備註：含網路wifi環境"],["產品尺寸","長：12公分、寬：8公分、高：3.6公分"],["產品重量","0.12 公斤"],["承重／適用體重","不適用"],["通訊方式","Wi-Fi"],["警示與回饋","離床/床緣活動警示；生理徵象異常警示"],["通知誰／如何查看","平台登錄的警示：離床／床緣活動、生理徵象異常；可自訂警訊、用 LINE 推播，另有 Dashboard 顯示離床過久警示。需 Wi-Fi 和插座；收通知的人和到場處理方式平台沒寫"],["環境與使用限制","不是107款跌倒感測器。食藥署 VS 與 SleepTest 核定本均列心律調節器使用者不適用；SleepTest 用於22歲以上有潛在睡眠障礙成人，需醫事人員判讀。VS 需外部電源及相容 Wi-Fi，核定本列不支援5GHz、限院內或區域網路；居家 LINE 通報屬另行服務配置，請由原廠確認。"],["資料類型、補助代碼與配置","長照輔具平台登錄：限租賃｜EI05 安全看視類｜平台編號 00010-000002"],["臺東服務","臺東115年度公開名冊未列此型號的供應／備查配置；先向所在地承辦確認。"],["規格出處","政府登錄及食藥署原廠 VS（007955，第2–4頁）、SleepTest（008162，第1頁）核定本；服務組合仍按 LTCAT 登錄，2026-12-30查核。 政府登錄更新 2026-12-04 19:23。"]],"ltcat::00001-000001":[["主要功能","FREE Walk 外骨骼，FW-PR-01／FW-PR-02 同一登錄。"],["感測／使用方式","慣性感測偵測動作與姿勢，藍牙傳到 App 記錄步行資料"],["登錄組合（不同版本勿混用）","1.自立行外骨骼輔助機器人1(臺)；備註：方案包含App服務"],["產品尺寸","長：44-59公分、寬：36公分、高：75-106公分"],["產品重量","20公斤"],["承重／適用體重","LTCAT 登錄承重100公斤；原廠核定本使用限制為體重低於100公斤（非包含100公斤），適用身高約150–190公分。"],["通訊方式","藍牙"],["警示與回饋","行為/活動模式異常警示；設備異常警示"],["通知誰／如何查看","有異常時可透過 App（FREE Drive）通報；警示類型為活動模式異常、設備異常；用藍牙連線。平台沒有寫通報送給誰、由誰回應"],["環境與使用限制","原廠核定本列身高約150–190公分、體重低於100公斤，需有上肢操作助行輔具的能力與坐姿軀幹穩定；須醫師及專業人員評估、合格訓練與受訓陪同者，非供無人看護自行走路。依適應症及禁忌症評估，勿僅憑疾病名稱決定。"],["資料類型、補助代碼與配置","長照輔具平台登錄：限租賃｜EI02 移動類｜平台編號 00001-000001"],["臺東服務","115年度臺東名冊列福寶科技 EI02 租賃；未證明這一型號的地方備查或現貨。"],["規格出處","政府登錄及食藥署核定原廠 FW-PR-01/FW-PR-02 手冊（006379，第1、3頁）；2026-12-30查核，非地方供應或個人核定。 政府登錄更新 2026-12-23 15:20。"]],"ltcat::00008-000001":[["主要功能","居家求救、不活動感測及穿戴按鈕。"],["感測／使用方式","Ai+ 體動感測器（光學感測）偵測活動異常；單鍵通話主機與隨身按鈕可呼叫家屬，監控中心備援"],["登錄組合（不同版本勿混用）","1.單鍵通話主機1(台)；2.Ai+體動感測器1(台)；3.隨身按鈕1(個)；備註：24小時備援接聽服務；家屬專用手機應用程式；方案包含App服務"],["產品尺寸","長：5-8公分、寬：5-8公分、高：1-2公分"],["產品重量","1公斤內"],["承重／適用體重","不適用"],["通訊方式","Wi-Fi、藍牙"],["警示與回饋","行為模式異常警示；電子圍籬警示；設備異常警示；自行觸發通報"],["通知誰／如何查看","按通話主機或隨身按鈕可一次撥給最多 20 位親屬並雙向通話；體動感測器發現異常活動會主動預警；家屬沒空處理時，由 24 小時中心備援接聽，並用語音摘要回報給家屬群；附家屬專用手機 App。需要手機和 Wi-Fi"],["環境與使用限制","確認最多20位聯絡對象、24小時備援接聽服務及2.4GHz Wi-Fi（或持續開啟之相容熱點）；原廠網站列臺東東美，但115/10/19政府智慧租賃名冊未列東美 EI05，實際受理與備查配置請向承辦確認。"],["資料類型、補助代碼與配置","長照輔具平台登錄：限租賃｜EI05 安全看視類｜平台編號 00008-000001"],["臺東服務","臺東115年度公開名冊未列此型號的供應／備查配置；先向所在地承辦確認。"],["規格出處","衛福部長照輔具平台同配置登錄；更新 2026-12-23 16:52；2026-12-29 查證，非地方供應或個人核定。"]],"ltcat::00007-000003":[["主要功能","臥床感測墊及血壓、血氧、額溫量測組。"],["感測／使用方式","免穿戴感知氣墊偵測壓力、心率、呼吸；另附藍牙血壓計、血氧機、額溫槍，經 Wi-Fi 上傳"],["登錄組合（不同版本勿混用）","1.智慧感知氣墊1(張)；2.傳輸型血壓計1(個)；3.傳輸型血氧濃度計1(個)；4.傳輸型額溫槍1(個)；5.行動醫療箱1(個)；備註：方案包含家庭版App 服務"],["產品尺寸","長：30公分、寬：40公分、高：9公分"],["產品重量","3.4公斤"],["承重／適用體重","還沒查到，請向廠商確認"],["通訊方式","Wi-Fi、藍牙"],["警示與回饋","久臥/未翻身提醒；離床/床緣活動警示；生理徵象異常警示：心率、呼吸率"],["通知誰／如何查看","久臥未翻身、離床或床緣活動、心率或呼吸率超出設定範圍時，經 Wi-Fi 或藍牙傳到雲端，家庭版 App 即時通知照顧者；登錄資料沒寫有人員回應服務"],["環境與使用限制","家庭組合與 Lite 不同；量測包未列血糖機，異常通知不取代醫護判斷。原廠氣墊系列需穩定 Wi-Fi；本家庭組是否有斷網備援及照護員回應服務未確認。"],["資料類型、補助代碼與配置","長照輔具平台登錄：限租賃｜EI04 居家照顧床類／EI05 安全看視類｜平台編號 00007-000003"],["臺東服務","臺東115年度公開名冊未列此型號的供應／備查配置；先向所在地承辦確認。"],["規格出處","衛福部長照輔具平台同配置登錄；更新 2026-12-23 16:36；2026-12-29 查證，非地方供應或個人核定。"]]};
function sourceGroups(k,p){
 const mobility=k==='walker'&&DM.walkReview(p),review=k==='wheelchair'&&DM.wheelReview(p),sourceType=k==='wheelchair'&&DM.typeSource(p);
 const raw=(mobility?[]:DM.sources(k,p)).filter(x=>x.url!==review?.replaceUrl);
 if(GAP.foreign?.(p)){const direct=GAP.foreignLinks(p);raw.unshift(...direct);}
 if(GAP.roleLinks)raw.unshift(...GAP.roleLinks(p));
 if(GAP.transferHoistProof?.(p))raw.unshift(...GAP.transferHoistProof(p).add);
 if(GAP.bedProof?.(p))raw.unshift(...GAP.bedProof(p).add);
 if(GAP.mattressProof?.(p))raw.unshift(...GAP.mattressProof(p).add);
 if(GAP.cushionProof?.(p))raw.unshift(...GAP.cushionProof(p).add);
 if(GAP.smartProof?.(p))raw.unshift(...GAP.smartProof(p).add);
 if(mobility?.url)raw.unshift({label:mobility.label,url:mobility.url});
 if(mobility?.second)raw.push({label:mobility.second[1],url:mobility.second[0]});
 if(sourceType&&!raw.some(x=>x.url===sourceType))raw.unshift({label:'看原廠同型號產品頁',url:sourceType});
 if(review?.url&&!raw.some(x=>x.url===review.url))raw.push({label:review.source,url:review.url});
 if(review?.secondUrl)raw.push({label:'看獲獎作品的功能與照片',url:review.secondUrl});
 const licSource=GAP.license?.(k,p);
 const verifiedOriginal=(licSource?.sourceURL&&{kind:'exact',url:licSource.sourceURL,note:licSource.sourceNote})||(k==='walker'&&v98Original[p.id])||(k==='wheelchair'&&v99Original[p.id])||(k==='bath'&&v100Original[p.id])||(k==='power'&&v101PowerOriginal[p.id])||(k==='smart'&&v102SmartOriginal[p.id])||(k==='bed'&&v103BedOriginal[p.id])||(k==='cushion'&&v104CushionOriginal[p.id]);
 if(k==='power'&&v101PowerRefs[p.id])raw.push(...v101PowerRefs[p.id]);
 if(k==='bed'&&v103BedRefs[p.id])raw.push(...v103BedRefs[p.id]);
 if(k==='cushion'&&v104CushionRefs[p.id])raw.push(...v104CushionRefs[p.id]);
 if(verifiedOriginal){
  const kind=verifiedOriginal.kind, label=kind==='exact'?'看原廠同型號產品頁／手冊':kind==='international'?'看國際原廠產品資料（臺灣配置需確認）':kind==='historical'?'看原廠舊款說明（非供應證明）':kind==='brand_series'?'看品牌系列型錄（完整型號需確認）':kind==='manual_entry'?'看原廠文件入口（內容仍待核對）':kind==='instruction'?'看原廠操作教學（非完整規格）':kind==='component'?'看原廠本體／組件手冊（完整方案需確認）':'看原廠系列資料（臺灣版本需確認）';
  raw.unshift({label,url:verifiedOriginal.url,v98:kind,reviewNote:verifiedOriginal.note});
  if((k==='power'||k==='smart'||k==='bed'||k==='cushion')&&verifiedOriginal.extra)raw.push(...verifiedOriginal.extra);
 }
 const known=new Set(),brand=[],gov=[],other=[],unavailable=[];
 // v94: these registrations are specifically older or different model versions.
 const wrongModel=new Set(['2c90e4c76e7cc273016e7cc3bc0c1740','2c90e4c76e7cc273016e7cc40b051801']);
 raw.forEach(({label,url,v98,reviewNote})=>{
  if(k==='walker'&&GAP.walkerProof?.(p)?.deny.includes(url))return;
  if(GAP.transferHoistProof?.(p)?.deny.includes(url))return;
  if(GAP.bedProof?.(p)?.deny.includes(url))return;
  if(GAP.mattressProof?.(p)?.deny.includes(url))return;
  if(GAP.cushionProof?.(p)?.deny.includes(url))return;
  if(GAP.smartProof?.(p)?.deny.includes(url))return;
  let u;
  try {u=new URL(url);} catch {return;}
  if(u.hostname==='newrepat.sfaa.gov.tw'&&wrongModel.has(u.pathname.split('/').pop()))return;
  if(u.protocol!=='https:'||known.has(u.href)||NOTMAKER.test(u.hostname)||/(^|\.)((?:pshc|hymedical|ourobligation)\.com\.tw)$/.test(u.hostname))return;
  known.add(u.href);
  const role=v98?(v98==='exact'?'manufacturer_exact':'manufacturer_partial'):(GAP.sourceRole?.(url)||"");
  // v97: classify the existing link for presentation only; do not invent same-model evidence.
  const exactLabel=/(同型號|同款)/.test(label)&&!/(非同型號|非同款|不同型號|版本須|版本待|系列|可能|尚未)/.test(label);
  const a={url,label,originalLabel:label,role,v98,reviewNote,exactManufacturer:role==='manufacturer_exact'||(!role&&(DM.exact[p.id]?.url===url||exactLabel))};
  if(v94UnsafeLinks.has(url)){unavailable.push(a);return;}
  if(v98){brand.push(a);return;}
  if(role==='uncertain')return;
  if((p.id.includes('GM-10S1')||p.id.includes('MW-113'))&&u.hostname==='newrepat.sfaa.gov.tw')return;
  if(role==='agent'){a.label='看代理商／供應資料（非原廠規格證明）'+(u.hostname==='www.plsb.com.tw'&&/^\/products_detail\/(22|29|58|175)\.htm$/.test(u.pathname)?'（目前連線異常，請稍後再試）':'');other.push(a);return;}
  if(role==='manufacturer_reference'){a.label=label+'（系列或相關說明，非同款完整規格證明）';other.push(a);return;}
  if(role==='manufacturer_partial'){a.label=label+'（版本與規格須確認）';brand.push(a);return;}
  if(role==='reference'){a.label='看相關資料（非本款規格證明）';other.push(a);return;}
  if(u.hostname==='newrepat.sfaa.gov.tw'){

   a.label=k==='smart'&&!p.registry?'看衛福部入口網的產品／系列資料':/^\/home\/pavs\/product\/detail\//.test(u.pathname)?'看衛福部輔具資源入口網的同型號資料':'看衛福部輔具資源入口網';
   if(u.pathname.endsWith('/2c90e4c76e7cc273016e7cc38265020a'))a.label='看衛福部 CP33 登錄（不包含 CP32）';
   if((k==='bed'&&v103BedGovNameOnly.has(p.id))||(k==='cushion'&&v104CushionGovNameOnly.has(p.id))){a.label='看衛福部品名／商品登錄（完整型號需確認）';a.v103NameOnly=true;}
   gov.push(a);
  } else if(u.hostname==='ltcat.mohw.gov.tw'){
   a.label='看衛福部長照輔具平台的同款登錄';gov.push(a);
  } else if(/非同型號|品牌資料|品牌.*入口|型錄入口|獲獎作品/.test(label)){
   other.push(a);
  } else if(/原廠|代理|進口商/.test(label)){
   if(/^看(?:品牌)?(?:同型號)?原廠(?:同型號|同款)?(?:產品頁(?:／照片)?|規格與照片|資料)$/.test(label))a.label='看原廠產品頁';
   brand.push(a);
  } else {
   other.push(a);
  }
 });
 return {brand,gov,other,unavailable};
}
// v112: reuse evidence and URLs already in v111. VIP2's prior v109
// product/permit proof (docs/v109-evidence/decisions-v109.json) includes this exact page.
const v112ProvenProductPage={'康揚::仰樂多2':'https://www.karma.com.tw/featured_item/vip2/'};
function v112PickSource(p,brand,other){
 const manufacturerCandidates=[...brand,...other.filter(a=>a.role==='manufacturer_exact'||v112ProvenProductPage[p.id]===a.url)];
 const priorExact=a=>a.exactManufacturer&&!/(系列|非同型號|非同款|品牌總覽|品牌資料|版本與規格須確認)/.test(a.label);
 const prior=manufacturerCandidates.find(a=>a.v98)||manufacturerCandidates.find(a=>priorExact(a)&&a.label==='看原廠產品頁')||manufacturerCandidates.find(priorExact)||brand.find(a=>a.label==='看原廠產品頁')||brand[0]||manufacturerCandidates[0];
 const proven=a=>v112ProvenProductPage[p.id]===a.url||(priorExact(a)&&(!a.v98||a.v98==='exact')&&!/(代理商|進口商|經銷|供應資料|組件|非臺灣|國際版|非本款|Padded 版|版尺寸及料號)/.test(a.label));
 function format(a){
  let u;try{u=new URL(a.url);}catch{return 'other';}
  const path=u.pathname.toLowerCase(),label=a.label;
  if(/(^|\.)(?:fda\.gov(?:\.tw)?|sfaa\.gov\.tw|mohw\.gov\.tw|gov\.tw)$/.test(u.hostname))return 'document';
  if(/\.(?:jpe?g|png|webp|gif)$/i.test(path)||/\.(?:jpe?g|png|webp|gif)(?:&|$)/i.test(u.search))return 'image';
  if(/\.(?:pdf|docx?|pptx?|xlsx?|zip)(?:$|\/)|\/(?:download|manual|uploads?|files?|documents?|resources?|storage|userfiles)(?:\/|$)/i.test(path)||/手冊|保固書|說明書|型錄|文件入口/.test(label)&&!/產品頁(?:／手冊|或手冊)/.test(label))return 'document';
  if(/操作教學|教學影片|服務總覽|相關說明|非完整規格|品牌總覽|聯絡|據點|新聞/.test(label)||/\/(?:karma-academy|news|contact|about)(?:\/|$)/.test(path))return 'other';
  if(/(?:^|\/)(?:featured_item|product|products|products_detail|product-detail|product_detail|item)(?:\/[^/]+|[_.-][^/]+)|\/product[_-]\d+|\/product(?:\.php|\.aspx)?$/.test(path)||/原廠(?:同型號|同款)?產品頁|同型號產品資料|規格與照片|此款規格來源|查看產品資料來源|國際原廠.*產品/.test(label))return 'product';
  return 'other';
 }
 let primary=manufacturerCandidates.find(a=>proven(a)&&format(a)==='product')||manufacturerCandidates.find(a=>proven(a)&&format(a)==='image')||manufacturerCandidates.find(proven)||prior;
 const kind=primary&&proven(primary)?format(primary):'reference';
 // A version-specific / overseas photo page may be useful as a visibly qualified
 // reference, but it must never displace same-model evidence or imply Taiwan configuration.
 const referencePage=kind!=='product'&&kind!=='image'&&!(primary&&['product','image'].includes(format(primary)))?
  [...brand,...other].find(a=>a!==primary&&['product','image'].includes(format(a))&&
   !/(品牌總覽|品牌資料|非同型號|非同款|舊款|相似|經銷|供應資料|代理商|聯絡|組件|完整方案)/.test(a.label)&&
   (a.role==='manufacturer_partial'||a.role==='manufacturer_exact'||/國際原廠/.test(a.label))&&
   /原廠.*(?:產品|照片|圖片)|Padded 版/.test(a.label)):null;
 return {primary,prior,kind,referencePage};
}
function sourceMarkup(k,p,brand,gov,other,unavailable=[]){
 const aLink=a=>'<a class="line-link" href="'+esc(a.url)+'">'+esc(a.label)+'</a>';
 // Use only v96 approved URLs. Prefer already-proven same-model sources; surface all remaining links without changing their labels.
 const {primary:primaryBrand,prior:priorBrand,kind:primaryKind,referencePage}=v112PickSource(p,brand,other);
 const primaryGov=gov.find(a=>/(同型號|同款)/.test(a.label))||gov[0];
 const primary=[primaryBrand,primaryGov,referencePage].filter(Boolean);
 const secondary=[...brand,...gov,...other].filter(a=>!primary.includes(a));
 const brandLabel=a=>{
  if(!a)return '未找到原廠產品連結';
  if(a===primaryBrand&&primaryKind==='product')return '原廠同型號產品頁';
  if(a===primaryBrand&&primaryKind==='image')return '原廠同型號圖片或圖文型錄';
  if(a.v98==='exact')return '原廠同型號資料';
  if(a.v98==='component')return '原廠本體／組件資料・完整方案需確認';
  if(a.v98==='international')return '原廠國際版・臺灣配置需確認';
  if(a.v98==='series')return '原廠系列參考・非本款規格證明';
  if(a.v98==='historical')return '原廠舊款參考・版本與供應需確認';
  if(a.v98==='brand_series')return '品牌系列型錄・非本款規格證明';
  if(a.v98==='manual_entry')return '原廠同型號文件入口・內容待核';
  if(a.v98==='instruction')return '原廠操作教學・非本款規格證明';
  if(a.role==='manufacturer_partial'||/(版本與規格須確認|版本須確認|版本待確認)/.test(a.label))return '原廠資料・版本需確認';
  if(a.role==='agent'||/代理商|進口商|經銷|供應資料/.test(a.label))return '代理／供應資料・非原廠規格證明';
  if(a.role==='manufacturer_reference'||/品牌總覽|品牌資料|系列|非同型號|非同款/.test(a.label))return '品牌／系列參考・非本款完整規格';
  if(a.exactManufacturer)return '原廠同型號資料';
  return '原廠或產品來源・請核對型號';
 };
 const govLabel=a=>!a?'未連到本款政府登錄':a.v103NameOnly?'政府品名／商品登錄・完整型號需確認':/CP33 登錄/.test(a.label)?'政府登錄・僅 CP33':/(同型號|同款)/.test(a.label)?'政府同型號登錄':'政府產品／系列查詢・非同款證明';
 const available=brand.length||gov.length||other.length||unavailable.length;
 const license=GAP.license?.(k,p);
 const licenseImportant=license&&!!(license.recall||license.downgrade||/回收|已逾期|註銷|撤銷|廢止|失效|停用/.test(license.short)||['old_number','scope_conflict'].includes(license.scopeStatus));
 const noteOriginal=priorBrand?.reviewNote||(k==='power'?v101NoSourceNotes[p.id]:k==='smart'?v102SmartNoSource[p.id]:k==='bed'?v103BedNoSource[p.id]:k==='cushion'?v104CushionNoSource[p.id]:'');
 const sourceNotes=[...new Set([primaryBrand?.reviewNote,noteOriginal,referencePage?.reviewNote].filter(Boolean))];
 return '<section class="product-source" aria-labelledby="dm-source-heading"><h2 id="dm-source-heading">產品資料來源</h2>'+
 '<p class="dm-source-intro">直接看原廠型錄、產品照片或政府登錄。</p>'+
 '<div class="dm-source-direct"><div class="dm-source-lane dm-source-primary-lane" data-source-priority="'+esc(primaryKind)+'"><strong>'+esc(brandLabel(primaryBrand))+'</strong>'+
 (primaryBrand?aLink(primaryKind==='product'&&/^(看原廠同型號產品頁[／或]手冊|看原廠產品頁|看此款規格來源|查看產品資料來源)$/.test(primaryBrand.label)?{...primaryBrand,label:'看原廠產品頁'}:primaryKind==='image'?{...primaryBrand,label:'看原廠同型號圖片或圖文型錄'}:primaryBrand):'<p class="muted">還沒查到本款原廠產品頁。'+(other.length?'可看下方品牌或相關資料，請核對型號。':'請向廠商確認。')+'</p>')+'</div>'+
 '<div class="dm-source-lane"><strong>'+esc(govLabel(primaryGov))+'</strong>'+
 (primaryGov?aLink(primaryGov):'<a href="https://newrepat.sfaa.gov.tw/">衛福部輔具資源入口網</a>')+'</div>'+(referencePage?'<div class="dm-source-lane dm-source-reference-lane"><strong>原廠產品參考・實際版本需核對</strong>'+aLink(referencePage)+'<p class="muted">不代表本款臺灣實際規格或補助核定。</p></div>':'')+'</div>'+(license?'<div class="dm-license-notice callout"><p><strong>'+esc(license.short)+'</strong></p>'+(!licenseImportant?'<details class="dm-license-details"><summary>查看完整醫材資料（含字號及日期）</summary>':'')+'<p>'+esc(license.note)+'</p>'+(license.scopeURL?'<a class="line-link" href="'+esc(license.scopeURL)+'">'+esc(license.scopeLabel)+'</a>'+(['current_source','current_model_record','regulated_unverified','scope_conflict','family_candidate','old_number'].includes(license.scopeStatus)?'<a class="line-link" href="https://lmspiq.fda.gov.tw/web/MDPIQ/license-search">查食藥署醫材許可證／登錄字號</a>':''):'<a class="line-link" href="https://lmspiq.fda.gov.tw/web/MDPIQ/license-search">查食藥署醫材許可證／登錄字號</a><a class="line-link" href="https://data.gov.tw/dataset/9576">看食藥署資料集（2026-12-30 查核）</a>')+(!licenseImportant?'</details>':'')+'</div>':'')+
 sourceNotes.map(note=>'<p class="muted dm-source-note">'+esc(note)+'</p>').join('')+
 (secondary.length?(primary.length?'<details'+(!primaryBrand?' open':'')+'><summary>看其他來源與型錄（'+secondary.length+'）</summary><div class="source-links">'+secondary.map(aLink).join('')+'</div></details>':'<h3 class="dm-source-extra-title">品牌、代理或其他來源（請核對型號）</h3><div class="source-links">'+secondary.map(aLink).join('')+'</div>'):'')+
 (unavailable.length?'<p class="muted">'+unavailable.map(a=>esc(a.label)).join('；')+'（網站安全憑證異常，暫停連結）</p>':'')+
 (!available?'<p class="muted">本站還沒有這個型號的原廠或政府登錄連結，規格請洽廠商。</p>':'')+
 '<p class="muted price-note">本型錄不列價格，產品資訊僅供查詢。</p>'+(gov.length?'<p class="muted">政府登錄是查資料，不是個人補助核定。</p>':'<p class="muted">本站還沒連到這個型號在衛福部的產品登錄，不代表沒有登錄。可到上方衛福部入口網用型號自己查。</p>')+'</section>';
}
function product(k,p){
 document.title=dmName(p)+'｜'+title;
 const e=DM.exact[p.id];
 const reg=window.AT_CATALOG_EVIDENCE.get(p);
 const review=k==='wheelchair'&&DM.wheelReview(p);
 const cane=k==='walker'&&DM.caneReview(p);
 const mobility=k==='walker'&&DM.walkReview(p);
 const mapping=k==='walker'?MP.lookup(k,p):null;
 const bath=k==='bath'&&B.review(p);
 const hoist=k==='hoist'&&H.get(p), matched=hoist&&H.pairing(p);
 const alerts=(reg?.notes||[]).filter(t=>/回收|禁止|停用|下架/.test(t));
 const safety=p.govOnly?'<p class="callout">'+esc(p.govNote||'這是既有舊型號紀錄，請勿視為現售資料。')+'</p>':'';
 return '<a class="back" href="'+esc(returnTo(k))+'">返回'+(get('from')==='search'?'搜尋結果':caneMode?'拐杖列表':mobilityMode?'助行器與助步車列表':DM.names[k]+'列表')+'</a>'+
 (lbl=>/待核對|還要確認|待確認/.test(lbl)?'':'<p class="light-label">'+esc(lbl)+'</p>')(mobility?DM.mobilityLabel(p):k==='mattress'?(GAP.mattressProof?.(p)?.label||A.label(A.get(p))):k==='cushion'?(GAP.cushionProof?.(p)?.label||U.label(U.get(p))):k==='scooter'?SC.label(SC.get(p)):type(p))+'<h1>'+esc(dmName(p))+'</h1><p class="muted">'+esc(brandOf(p))+(mdl(p)?'　／　型號 '+esc(mdl(p)):(p.model?'　／　型號 請向廠商確認':''))+'</p>'+
 (review?.notice?'<div class="callout"><p><strong>食藥署回收警訊：</strong>僅涉及公告批號 '+esc(review.notice.lot)+'，請核對實品批號。</p><a class="line-link" href="'+esc(review.notice.url)+'">看食藥署公告</a></div>':'')+
 (GAP.license?.(k,p)?.recall?'<div class="callout dm-recall-notice"><p><strong>回收批次提醒：</strong>'+esc(GAP.license(k,p).recall.text)+'</p><a class="line-link" href="'+esc(GAP.license(k,p).recall.url)+'">看衛生局回收公告</a>'+(GAP.license(k,p).recall.completionURL?'<a class="line-link" href="'+esc(GAP.license(k,p).recall.completionURL)+'">看食藥署回收完成公告</a>':'')+'</div>':'')+
 safety+alerts.map(t=>'<p class="callout">'+esc(t)+'</p>').join('')+
 sourceLinks(k,p)+
 (k==='bath'&&GAP.bathProof?.(p)?.hide?'<p class="callout"><strong>此款不符合現行沐浴椅或便盆椅補助的背靠規格。</strong>已從型錄列表及搜尋移除；舊連結保留供查閱。</p>':GAP.transferHoistProof?.(p)?.hide?'<p class="callout"><strong>此款臥姿短版滑墊不符合所列補助規格。</strong>已從型錄列表及搜尋移除；舊連結保留供查閱。</p>':'')+'<div class="dm-product-actions"><button type="button" data-dm-share="product">分享這款</button>'+((k==='bath'&&GAP.bathProof?.(p)?.hide)||GAP.transferHoistProof?.(p)?.hide?'':compareButton(p.id))+'</div>'+

 '<nav class="product-jump" aria-label="這款輔具的常用操作"><a class="line-link" href="#dm-product-specs">看功能與規格</a><a class="line-link" href="#stores-heading">在臺東可以問誰？</a><a class="line-link" href="#'+({wheelchair:'dm-subsidy',power:'dm-power-subsidy',walker:'dm-cane-subsidy',bath:'dm-bath-subsidy',hoist:'dm-hoist-subsidy',transfer:'transfer-subsidy',smart:'smart-subsidy',bed:'bed-subsidy',mattress:'air-subsidy',cushion:'cushion-subsidy',scooter:'scooter-subsidy'}[k])+'">看兩套補助對照</a></nav>'+
 '<h2 id="dm-product-specs">功能與規格</h2>'+(k==='wheelchair'?infoList([['產品型式',DM.wheelTypeLabel(p)]]):cane?infoList([['產品型式',DM.caneKinds.find(([key])=>key===cane.type)[1]]]):mobility?infoList([['產品型式',DM.mobilityLabel(p)]]):'')+
 (cane&&!GAP.withdrawn?.(p)?'<div class="callout"><p><strong>型式怎麼判斷</strong>：'+esc(cane.note)+'</p><p class="muted">'+esc(cane.basis)+'</p><a class="line-link" href="'+esc(cane.source)+'">'+esc(cane.sourceLabel)+'</a></div>':'')+
 (review&&!GAP.withdrawn?.(p)?'<div class="callout"><p><strong>型式怎麼判斷</strong>：'+esc(review.note)+'</p></div>':'')+
 (mobility&&!GAP.withdrawn?.(p)?'<div class="callout"><p><strong>'+(mobility.basis==='photo'?'型式怎麼判斷（依照片）':mobility.basis==='family'?'原廠型式與版本':'型式與原廠資料')+'</strong>：'+esc(mobility.note)+'</p>'+
 (mobility.url?'':'<p class="muted">尚未核對到原廠同型號頁；不以經銷商或相似款代替。</p>')+'</div>':'')+
 (k==='power'&&!GAP.withdrawn?.(p)&&DM.powerAudit(p)?.comment&&!(DM.powerAudit(p).kind==='registry'&&GAP.filled?.(p))?'<p class="muted">'+esc(DM.powerAudit(p).comment)+'</p>':'')+
 (bath&&!GAP.withdrawn?.(p)?'<p class="muted">'+esc(B.useNote(p))+'</p>':'')+
 (bath&&B.info(p).wheel==='wheeled'?'<p class="callout">'+B.condition+'</p>':'')+
 infoList(specFacts(k,p))+
 (e&&!mobility&&!GAP.withdrawn?.(p)?'<p class="muted">以上規格取自同型號的原廠資料。'+esc(e.note||'')+'</p>':'')+
 (k==='scooter'?'<section aria-labelledby="scooter-subsidy"><h2 id="scooter-subsidy">補助項目對照：身障與長照分開看</h2>'+infoList(subRows(k,p,SC.subsidy(p).slice().reverse()))+
 '<p class="muted">'+esc(SC.condition)+'</p><a class="line-link" href="'+esc(SC.ltc)+'">長照給付項目（衛福部長照管專員區）</a>　<a class="line-link" href="'+esc(SC.dis)+'">身障補助基準表（全國法規資料庫）</a></section>':'')+
 (k==='cushion'?'<section aria-labelledby="cushion-subsidy"><h2 id="cushion-subsidy">補助項目對照：長照與身障分開看</h2>'+infoList(subRows(k,p,U.subsidy(p)))+
 '<p class="muted">這是產品規格對照，不是補助核定；請核對同款、尺寸與保固。</p><a class="line-link" href="'+esc(U.ltc)+'">長照給付項目（衛福部長照管專員區）</a>　<a class="line-link" href="'+esc(U.dis)+'">身障補助基準表（全國法規資料庫）</a></section>':'')+
 (k==='mattress'?'<section aria-labelledby="air-subsidy"><h2 id="air-subsidy">補助項目對照：長照與身障分開看</h2>'+infoList(subRows(k,p,A.subsidy(p)))+
 '<p class="muted">'+esc(A.baseText)+'</p><a class="line-link" href="'+esc(A.ltc)+'">長照給付項目（衛福部長照管專員區）</a>　<a class="line-link" href="'+esc(A.dis)+'">身障補助基準表（全國法規資料庫）</a></section>':'')+
 (k==='bed'?'<section aria-labelledby="bed-subsidy"><h2 id="bed-subsidy">補助對照：床架和附加功能</h2>'+infoList(subRows(k,p,CBed.subsidy(p)))+
 '<p class="muted">附加功能要搭配本體、並由評估及核定確認。身障 125–127 是高度調整的不同款別，最低使用年限內擇一，不是加總。氣墊床另列。</p>'+
 '<a class="line-link" href="'+esc(CBed.ltc)+'">長照給付基準</a>　<a class="line-link" href="'+esc(CBed.dis)+'">身障補助基準</a></section>':'')+
 (k==='smart'?'<section aria-labelledby="smart-subsidy"><h2 id="smart-subsidy">補助項目與資料來源</h2>'+infoList(subRows(k,p,S.subsidy(p)).concat([['資料列出的廠商',S.maker(p)]]))+
 (p.registry?'<p class="muted">登錄核對：'+esc(S.snapshot)+'；官方明細最後更新：'+esc(p.updated)+'。</p>':'<p class="muted">一般輔具資料可能未列精確型號；不套用其他版本。</p>')+
 '<a class="line-link" href="'+esc(S.rules)+'">看長照智慧科技輔具給付基準</a>　<a class="line-link" href="'+esc(SR.urls.disRule)+'">看身障輔具補助基準</a>　<a class="line-link" href="'+esc(S.local)+'">看臺東特約名冊（不是現貨）</a></section>':'')+
 (k==='transfer'?'<section aria-labelledby="transfer-subsidy"><h2 id="transfer-subsidy">補助項目對照</h2>'+infoList(subRows(k,p,T.subsidy(p)))+
 (T.requirements(p)?'<p class="muted">補助基準：'+esc(GAP.no(p)&&/^已依/.test(T.requirements(p))?'原廠資料還沒對到補助基準的全部條件，請問輔具中心。':T.requirements(p))+'</p>':'')+
 '<a class="line-link" href="'+esc(T.ltc)+'">長照給付項目（衛福部長照管專員區）</a>　<a class="line-link" href="'+esc(T.dis)+'">身障補助基準表（全國法規資料庫）</a></section>':'')+
 (hoist?'<section aria-labelledby="hoist-pair"><h2 id="hoist-pair">'+(hoist.kind==='sling'?'可以配哪台？':'找這台的替換吊帶')+'</h2>'+
 (hoist&&window.AT_HOIST_REVIEW.oldLicense(p)?'<p class="callout">'+esc(window.AT_HOIST_REVIEW.oldNote(p))+'</p>':'')+
 (matched?'<p><a class="line-link" href="'+esc(link({cat:k,path:'sling',kind:'',policy:'',item:matched.id}))+'">'+(hoist.flag==='pair'?'看配對型號 ':'看相關型號（核對版本） ')+esc(matched.model)+'</a></p>':'')+
 '<p>下單或使用前，請確認實際機型、吊架／接頭、吊帶料號、尺寸及整組承重。</p><a class="line-link" href="'+esc(H.safety)+'">食藥署移位機與吊帶安全提醒</a></section>'+
 '':'')+
 (k==='hoist'?'<section aria-labelledby="dm-hoist-subsidy"><h2 id="dm-hoist-subsidy">補助項目對照</h2>'+infoList(subRows(k,p,H.subsidy(p)))+
 '<p class="muted">型式對照不是個人補助核定。</p><a class="line-link" href="'+esc(H.ltc)+'">長照給付項目（衛福部長照管專員區）</a>　<a class="line-link" href="'+esc(H.dis)+'">身障補助基準表（全國法規資料庫）</a></section>':'')+
 (k==='bath'?'<section aria-labelledby="dm-bath-subsidy"><h2 id="dm-bath-subsidy">補助項目對照</h2>'+infoList(subRows(k,p,B.details(p)))+
 '<p class="muted">用途和配備對照不等於個人核定；有需要請先問輔具中心。</p><a class="line-link" href="'+esc(MP.sources.cross)+'">查看兩套官方基準</a></section>':'')+
 (k==='power'?'<section aria-labelledby="dm-power-subsidy"><h2 id="dm-power-subsidy">補助項目參考</h2>'+infoList(subRows(k,p,DM.powerSubsidy(p)))+
 (PP.parts(p).length?'<h3>原廠列出的身障配件對照</h3>'+infoList(PP.parts(p)):'')+
 (PP.get(p)?'<p><a class="line-link" href="'+esc(PP.get(p).url)+'">核對原廠補助標示與配置</a></p>':'')+
 '<p class="muted">不是個人核定，也不代表臺東有供應。</p><a class="line-link" href="'+esc(SR.urls.dis)+'">查臺東身障補助申請</a>　<a class="line-link" href="'+esc(PP.rule.ltc)+'">查長照 EC11 給付</a></section>':'')+
 (k==='wheelchair'?'<section aria-labelledby="dm-subsidy"><h2 id="dm-subsidy">補助項目對照</h2>'+infoList(subRows(k,p,DM.wheelSubsidy(p)))+
 (DM.wheelAddLabel(p)?'<p>附加功能：'+esc(DM.wheelAddLabel(p))+'</p>':'')+
 '<p class="muted">產品型式是拿來找輪椅的，不等於補助款別。表列為資料對照，不是個人補助核定。</p></section>':'')+
 (k==='walker'?'<section aria-labelledby="dm-cane-subsidy"><h2 id="dm-cane-subsidy">補助項目對照</h2>'+infoList(subRows(k,p,MP.details(k,p)))+
 (mapping?.url?'<p>'+esc(mapping.note)+'</p><a class="line-link" href="'+esc(mapping.url)+'">核對此款原廠配備</a>':'')+
 '<p class="muted">型式供查找，不等於個人補助核定。</p></section>':'')+
 askCard+
 dealers(k,p)+
 '<p class="muted">型號與規格供查詢，不代替個別評估。缺欄不表示產品沒有這項功能。</p>';
}

function powerLabel(k,p){const v=GAP.powerProof?.(p);if(v){const wanted=[...filters.scheme,...filters.part].filter(x=>x&&x!=='pending');if(wanted.length&&!powerSetMatch(p,filters,true)&&powerSetMatch(p,filters))return '所選補助：可能符合，還要確認';if(v.b==='notfound')return '身障補助條件尚未核實';if(v.c.includes('14'))return '電動輪椅－基礎型（身障 14）';if(PP.get(p))return '原廠標示 '+PP.label(p)+'，還要確認';return '';}if(!PP.get(p))return '';return GAP.bucket?.(k,p)==='confirmed'?PP.label(p):'原廠標示 '+PP.label(p)+'，還要確認';}
function comparison(){
 const [a,b]=pair;
 const anyMobility=pair.some(({k,p})=>k==='walker'&&DM.walkReview(p));
 const SUBKEY=/長照|身障|補助|兩用款|原廠自己的標示/;
 const ALIAS={'配備與調整':'配置與調整','椅背／座姿調整':'配置與調整','椅背':'配置與調整','產品型式':'型式','車身／收合寬度':'整車寬／收折','車寬／收合寬':'整車寬／收折','承重':'最大載重','使用者承重':'最大載重'};
 const mattressKeys=new Set(['功能','床墊長 × 寬 × 高（公分）','氣囊規格','床墊承重','搭配幫浦','主機出氣量','單管壓力流量','停電時的支撐','保固','規格核對','規格出處']);
 const rowsOf=({k,p})=>{const r=specFacts(k,p).filter(([key])=>!SUBKEY.test(key)&&(k!=='mattress'||mattressKeys.has(key)));const has=new Set(r.map(([key])=>key));return r.map(([key,v])=>[ALIAS[key]&&!has.has(ALIAS[key])?ALIAS[key]:key,v]);};
 const map=pair.map(x=>new Map(rowsOf(x)));
 const titles=pair.map(({p})=>esc(dmName(p)));
 const keys=[...new Set(pair.flatMap(x=>rowsOf(x).map(([key])=>key)))].filter(key=>key!=='還沒查到'&&key!=='規格出處').concat(['還沒查到','規格出處']);
 const missing=v=>!v||/^尚未核對/.test(v);
 const emptyKeys=keys.filter(key=>key!=='還沒查到'&&key!=='規格出處'&&map.every(m=>missing(m.get(key))));
 const shownKeys0=keys.filter(key=>!((key==='還沒查到'||key==='規格出處')&&map.every(m=>!m.get(key))));
 const shownKeys=shownKeys0.filter(key=>!emptyKeys.includes(key));
 const VD=window.AT_VERIFY_DEC18;

 const cmpCell=(m,key)=>{const v=m.get(key);if(v)return v;if(key==='還沒查到')return '沒有列出其他缺項';if(key==='規格出處')return '—';
  const miss=String(m.get('還沒查到')||'');if(miss&&key.split(/[／、]/).some(t=>t&&miss.includes(t)))return '還沒查到';
  return '—';};
 const dash=shownKeys.some(key=>key!=='還沒查到'&&key!=='規格出處'&&map.some(m=>cmpCell(m,key)==='—'));
 const compareCaption=a.k==='power'?'同項規格並排看。迴轉半徑、原地迴轉寬度與轉彎直徑是不同量法，不直接判定誰更好轉。':a.k==='scooter'?SC.noteBase:a.k==='cushion'?U.noteBase:a.k==='mattress'?'分開比床墊外徑、氣囊、承重、幫浦和停電支撐。尺寸、保固與功能只適用於來源所列的配置。':a.k==='bed'?'比床體外徑、床面高度和床底淨空。請分清輪組、床墊、護欄及選配；沒寫淨空不代表可以放進移位機。':a.k==='smart'?'比較功能、通知對象及限制；國家平台有登錄，不代表臺東可租。':a.k==='transfer'?'分開比較原廠用途、尺寸及配備。坐式旋轉墊不可當站式轉盤；套組部件不合計規格。':a.k==='hoist'?'承重分開看，不可拿單一零件的標示當整組承重。比較不是吊帶相容證明。':a.k==='bath'?'分開比用途、輪鎖和骨盆帶。不能只看有輪就認定符合身障 169。':'同項規格並排看；版本與量法不同時，請看來源。';
 // Key decision rows first. All remaining rows stay available, in the same order on both layouts.
 // Actual priority is independent of input row order. Each regexp is an ordered alternative.
 const priorities={
 wheelchair:[[ /^配置與調整$/, /^座寬／座深$/, /^整車寬／收折$/, /^型式$/ ],[/^仍需確認$/, /^使用前先確認$/, /^選購前先確認$/],'先量座寬與門寬，核對煞車、骨盆帶與移位。'],
 power:[[ /^可調功能$/, /^車寬與迴轉空間$/, /^座寬與座深$/, /^座姿調整方式與配置$/ ],[/^仍需確認$/, /^使用前先確認$/],'核對門寬、迴轉空間、坐姿與操控能力。'],
 walker:[[ /^煞車／止滑$/, /^型式$/, /^底座／支撐$/, /^左右手／收折／煞車$/ ],[/^仍需確認$/, /^使用前先確認$/, /^版本提醒$/],'核對平衡、握把高度、承重與止滑或煞車。'],
 bath:[[ /^用途$/, /^輪具與鎖定$/, /^型式$/ ],[/^安全提醒$/, /^用途提醒$/, /^骨盆帶$/, /^仍需確認$/, /^配置提醒$/],'確認原廠用途、煞車與骨盆帶配置；有輪不等於可沐浴或符合附輪補助。'],
 hoist:[[ /^構造／配備$/, /^型式$/ ],[/^使用前先確認$/, /^吊帶配對資料$/],'確認機型、吊帶、吊架接頭與整組承重；不可只看單一零件標示。'],
 transfer:[[ /^用途與配備$/, /^型式$/ ],[/^選購前先確認$/],'先核對移位方式、承重、尺寸與照顧者能力，不把坐式移位配件當吊具。'],
 smart:[[ /^主要功能$/ ],[/^環境與使用限制$/],'需確認實際網路、通知接收及照護安排；不代替照顧者。'],
 bed:[[ /^調整功能$/, /^床面高度$/, /^型式$/ ],[/^床底淨空$/, /^版本與配備$/, /^仍需確認$/],'核對護欄、床面高度及床底淨空；床面高度不代表移位機可進入。'],
 mattress:[[ /^功能$/ ],[/^停電時的支撐$/],'核對床墊與幫浦配置、承重及停電支撐；警報不保證停電時仍能支撐。'],
 cushion:[[ /^功能$/, /^座墊寬 × 深$/, /^氣囊結構／調整$/ ],[/^選購前確認$/, /^仍需確認$/],'核對座寬、座深、厚度與減壓需求。'],
 scooter:[[ /^輪數／型式$/, /^迴轉空間$/ ],[/^配置提醒$/],'核對實際輪數、載重、迴轉空間與操作能力；續航依使用情境。']
 };
 const [functionKeys,safetyKeys,safetyReminder]=priorities[a.k];
 const orderedPick=(patterns,exclude)=>patterns.map(re=>shownKeys.find(k=>k!==exclude&&(re.test(k)||re.test((GAP.words||String)(k))))).find(Boolean);
 const first=orderedPick(functionKeys)||shownKeys.find(k=>!['還沒查到','規格出處'].includes(k)&&!safetyKeys.some(re=>re.test(k)||re.test((GAP.words||String)(k))));
 const safety=orderedPick(safetyKeys,first);
 const keyRows=[first,safety].filter(Boolean);
 const reordered=[...keyRows,...shownKeys.filter(k=>!keyRows.includes(k))];
 const dataRow=key=>[esc(key),map.map(m=>esc(cmpCell(m,key)))];
 const subsidyRow=['補助項目',pair.map(({k,p})=>esc(subSummary(k,p)))];
 // A labelled checking reminder is not a product-specific claim. Do not infer missing limits.
 const safetyRow=['使用前提醒（一般查核，非本款規格）',pair.map(()=>esc(safetyReminder))];
 const mainRows=first?[dataRow(first)]:[['關鍵規格',pair.map(()=>esc('還沒查到，請看產品頁並向廠商確認'))]];
 if(safety){mainRows.push([esc(safety),map.map(m=>esc(m.get(safety)||'此欄還沒查到。一般查核提醒：'+safetyReminder))]);}
 else mainRows.push(safetyRow);
 const compareRows=[...mainRows,subsidyRow,...reordered.slice(keyRows.length).map(dataRow)];
 const desktopCompare='<table class="compare"><caption>'+compareCaption+'</caption><thead><tr><th scope="col">規格</th><th scope="col">'+titles[0]+'</th><th scope="col">'+titles[1]+'</th></tr></thead><tbody>'+
  compareRows.map(([title,cells])=>'<tr><th scope="row">'+title+'</th>'+cells.map(value=>'<td>'+value+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
 const field=([title,cells])=>'<div class="compare-field"><h2>'+title+'</h2><dl>'+cells.map((value,i)=>'<div><dt>'+titles[i]+'</dt><dd>'+value+'</dd></div>').join('')+'</dl></div>';
 const primary=compareRows.slice(0,mainRows.length+1);
 const rest=compareRows.slice(primary.length);
 const smartQuick={"ltcat::00019-000007":["懸吊助行","室內平坦硬地"],"ltcat::00013-000003":["求救及睡眠感測","無熱感跌倒偵測"],"ltcat::00018-000001":["電動床＋感測墊","4G 非基本配置"],"ltcat::00012-000001":["GPS 自行定位","須行動網路"],"ltcat::00017-000001":["座壓與久坐提醒","單一裝置綁定"],"ltcat::00016-000001":["室內求救及通話","按鈕不可入浴"],"ltcat::00010-000004":["電動代步／訓練","須獨站10分鐘"],"ltcat::00007-000003":["床感測＋量測","不含血糖機"],"ltcat::00014-000001":["呼叫與手機推播","須插電及連網"],"ltcat::00015-000001":["感測與LINE通知","須接收器及網路"],"ltcat::00003-000001":["協助起立步行","專業操作"],"ltcat::00006-000001":["聲光活動感測","須安排回應者"],"ltcat::00011-000001":["床緣／離床感測","非翻身機"],"ltcat::00008-000001":["求救及不活動感測","確認接聽服務"],"ltcat::00009-000001":["壓力墊離床提醒","通知依連線"],"ltcat::00002-000001":["床感測＋生理量測","不可水洗；須網路"],"ltcat::00005-000001":["排泄收集與清洗","須醫護評估"],"ltcat::00001-000002":["髖關節助力","須專業適配"],"ltcat::00019-000006":["軀幹支撐步態","評估負重能力"],"ltcat::00013-000002":["求救／跌倒及量測","非醫療診斷"],"ltcat::00010-000001":["非接觸跌倒感測","有偵測死角"],"ltcat::00007-000001":["床感測及心率呼吸","床墊不超過30公分"],"ltcat::00003-000002":["步態訓練","平坦地面"],"ltcat::00011-000002":["久坐／離座提醒","承重100公斤"],"ltcat::00002-000002":["床下離床感測","須網路及到場者"],"ltcat::00005-000002":["輔助翻身及離床警示","須照顧者介入"],"ltcat::00001-000001":["外骨骼步行","須專業訓練"],"ltcat::00019-000005":["前臂支撐助行","感測需外接電源"],"ltcat::00013-000001":["求救及跌倒感測","有偵測死角"],"ltcat::00010-000002":["生理及活動感測","非醫療診斷"],"ltcat::00007-000002":["床下離床感測","無心率呼吸量測"],"ltcat::00011-000003":["床下光纖感測","通知依網路"],"ltcat::00019-000004":["站立步行支撐","評估站立平衡"],"ltcat::00010-000003":["電動代步／步行","須獨站10分鐘"],"ltcat::00019-000003":["助步／座椅兩用","助步模式勿坐推"],"ltcat::00019-000002":["摺疊助步車","感測需外接電源"],"ltcat::00019-000001":["窄型室內助步","適用身高145–165公分"],"ltcat::00004-000003":["藍牙鞋定位","非連續GPS"],"ltcat::00004-000002":["藍牙拖鞋定位","非連續GPS"],"ltcat::00004-000001":["藍牙鞋墊","須附近連網手機"],"sfaa-smart::4bc1e2b49ff927f601a031c8a29302da":["定位求救手錶","確認定位及充電"]};
 const compareLicense=pair.some(({k,p})=>GAP.license?.(k,p))?'<div class="dm-license-compare callout"><strong>醫材字號提醒</strong>'+pair.filter(({k,p})=>GAP.license?.(k,p)).map(({k,p})=>'<p>'+esc(dmName(p))+'：'+esc(GAP.license(k,p).short)+'</p>').join('')+'<p class="muted">詳細字號與日期請看各自產品頁。</p></div>':'';
 const mobileCompare='<div class="compare-mobile" role="region" aria-label="逐項比較">'+
   '<div class="compare-pair" aria-label="正在比較的兩款">'+pair.map(({k,p},i)=>{const q=k==='smart'?smartQuick[p.id]:null;return '<div class="compare-pair-card"><strong>'+titles[i]+'</strong>'+(q?'<span class="compare-brief">'+esc(q[0])+'</span><span class="compare-limit">'+esc(q[1])+'</span>':'')+'</div>';}).join('')+'</div>'+
   primary.map(field).join('')+compareLicense+'<p class="compare-caption">'+compareCaption.replace('同項規格並排看','同項規格逐項看')+'</p>'+
   (rest.length?'<details class="compare-more"><summary>展開完整規格（'+rest.length+' 項）</summary>'+rest.map(field).join('')+'</details>':'')+'</div>';
 return '<a class="back" href="'+esc(returnTo(a.k))+'">返回產品列表</a><h1>比較 '+esc(DM.names[a.k])+'</h1>'+
  (pickCount>2?'<p class="callout">一次只能比兩款。網址裡選了 '+pickCount+' 款，這裡只比前兩款；其他款請回列表另外比較。</p>':'')+
  (compareLicense?'<div class="dm-license-desktop">'+compareLicense+'</div>':'')+desktopCompare+mobileCompare+
(dash?'<p class="muted">「—」表示這款的資料沒有分出這一欄'+(map.some(m=>[...m.keys()].some(k2=>/摘要/.test(k2)))?'，請看同一欄的「原廠資料摘要」或各自的產品頁。':'，完整規格請看各自的產品頁。')+'</p>':'')+(emptyKeys.length?'<p class="muted">這兩款都還沒查到：'+esc(emptyKeys.join('、'))+'，請向廠商確認。</p>':'')+'<div class="actions"><button type="button" class="primary" data-dm-share="comparison">分享這兩款</button></div>'+
 pair.map(({k,p})=>'<div><a class="line-link" href="'+esc(itemHref(k,p))+'">看 '+esc(dmName(p))+' 的產品頁</a>'+((!GAP.foreign?.(p)&&DM.exact[p.id]?.note||(k==='power'&&!GAP.withdrawn?.(p)&&DM.powerAudit(p)?.comment&&!(DM.powerAudit(p).kind==='registry'&&GAP.filled?.(p))))?'<p class="muted">'+esc(DM.exact[p.id]?.note||DM.powerAudit(p)?.comment)+'</p>':'')+'</div>').join('');
}
const validPair=pair.length===2&&pair[0].k===pair[1].k&&pair[0].p.id!==pair[1].p.id;
document.documentElement?.classList?.toggle('dm-compare-page',validPair);
function centerContext(){
 if(hoistPath)return 'sling';
 if(q||bodyType||feat||policy||catGroup||bathWheel||hoistKind||transferUse||transferKind||bedChoice||airChoice||bathUse&&bathUse!=='dual'&&bathUse!=='wash')return 'filtered';
 return '';
}

function filterPanel(){
 const keepGroup=caneMode||mobilityMode;
 const groupCount=catGroup&&!keepGroup?1:0,pathCount=hoistPath?1:0;
 const n=filterCount+groupCount+pathCount, showCount=rowsFor().length;
 const chips=filterKeys.flatMap(k=>filters[k].map(id=>{
  const {st,over}=nextOption(k,id);const label=optionSets[k].find(([x])=>x===id)?.[1]||id;
  const prefix=k==='policy'?(id.startsWith('E')?'長照 ':'身障 '):'';
  const text=prefix+label+(k==='policy'?'（'+id.replace(/^0/,'')+'）':'');
  return '<a class="dm-filter-chip" aria-label="'+esc('取消 '+text)+'" href="'+esc(link(filterTarget(st,over)))+'">'+esc(text)+' <span aria-hidden="true">×</span></a>';
 }));
 if(verified)chips.push('<a class="dm-filter-chip" aria-label="取消只看有原廠規格" href="'+esc(link(filterTarget(filters,{evidence:''})))+'">有原廠規格 <span aria-hidden="true">×</span></a>');
 if(groupCount)chips.push('<a class="dm-filter-chip" aria-label="取消種類" href="'+esc(link(filterTarget({...filters,body:[],feat:[]},{group:''})))+'">'+esc(catGroup)+' <span aria-hidden="true">×</span></a>');
 if(pathCount)chips.push('<a class="dm-filter-chip" aria-label="取消吊帶入口" href="'+esc(link(filterTarget({...filters,kind:[],policy:[]},{path:''})))+'">吊帶 <span aria-hidden="true">×</span></a>');
 const selected=chips.length?'<div class="dm-selected-filters" aria-label="已選條件"><p>已選條件（'+n+' 項）</p><div class="dm-filter-chips">'+chips.join('')+'</div><a class="line-link" href="'+esc(link(resetTarget({group:keepGroup?catGroup:'',path:'',q})))+'">清除全部條件</a></div>':'';
 return selected+'<details id="dm-filters" class="dm-filter"'+(location.hash==='#dm-filters'?' open':'')+'><summary>篩選'+(n?'（已選 '+n+' 項）':'')+'</summary><div class="dm-filter-body"><p class="dm-filter-count" role="status">目前符合 '+showCount+' 款。數字為選取該條件後的結果；已選項再按一次可取消。</p><p class="muted">篩選依型號資料對照，若有不同版本或選配，需確認實際配置能同時具備所選功能。</p>'+filter()+'<button type="button" class="dm-filter-done" data-dm-filter-done="1">收起篩選，看 '+showCount+' 款</button></div></details>';
}
// v95: an excluded record is an identity-only archive, even with a direct DM URL.
if(hiddenEntry(chosen)){
 const {k,p}=chosen;
 const reason=v100ExcludedReasons[p.id]||(k==='bath'?'此款無背靠，不符合現行沐浴椅或便盆椅補助的背靠規格。':'此款是臥姿短版滑墊，長度不符合所列臥姿移位滑墊補助規格。');
 document.documentElement?.classList?.toggle('dm-compare-page',false);
 root.innerHTML=(GAP.clean||String)('<section data-dm-archive="excluded" aria-label="排除款舊紀錄"><a class="back" href="'+esc(link({cat:k,policy:'',item:'',q:''}))+'">返回'+esc(DM.names[k])+'列表</a><h1>'+esc(dmName(p))+'</h1><p class="muted">'+esc(brandOf(p))+'</p><p class="callout"><strong>已從型錄列表及搜尋移除</strong></p><p>'+esc(reason)+' 不屬本項補助。</p><p>舊網址僅保留品名及排除原因。不提供本款規格、補助對照或比較；如有其他需求，請先問輔具中心。</p><p><a class="line-link" href="tel:089232263">問臺東輔具資源中心 089-232263</a></p></section>');
 return;
}
const content=validPair?comparison():chosen?product(chosen.k,chosen.p):cat?'<a class="back" href="dm.html">返回種類</a><div class="dm-cat-top"><h1>'+(caneMode?'拐杖':mobilityMode?DM.mobilityGroup:DM.names[cat])+'</h1><p><a class="line-link" href="#category-next">'+(powerMode||scooterMode?'查身障補助和長照給付':smartMode?'想找臺東可用的智慧輔具？先問服務範圍':'看臺東補助與詢問方式')+'</a></p></div>'+searchForm()+(q?searchCategoryFacets():'')+filterPanel()+list()+SR.markup(cat,'category',centerContext()):'<h1>查輔具產品</h1>'+(q?searchForm()+searchCategoryFacets()+list()+'<p><a class="line-link" href="index.html#legacy-categories">查舊版型錄與較早收錄的型號</a></p>':'<h2>我知道品牌或型號</h2>'+searchForm()+directory());
root.innerHTML=v94SafeHtml((GAP.clean||String)(content))+'<div id="dm-status" role="status"></div>'+(validPair?(GAP.clean||String)(SR.markup(pair[0].k,'compare')):'')+(validPair?'':'<div class="tray" id="dm-tray" hidden><span id="dm-selected"></span><span id="dm-selected-names" style="flex-basis:100%;overflow-wrap:anywhere"></span><div class="actions"><a class="action primary" id="dm-compare" hidden>查看比較</a><button id="dm-clear" type="button">清除選取</button></div></div>');
const state=document.getElementById('dm-status');
function repaint(){
 const tray=document.getElementById('dm-tray');
 document.querySelectorAll('[data-dm-add]').forEach(b=>{
  const id=b.dataset.dmAdd,entry=byId.get(id);if(!entry)return;const on=(entry.k===selectionKey?selected:readSelection(entry.k)).includes(id),p=entry.p;
  b.setAttribute('aria-pressed',on);
  b.setAttribute('aria-label',(on?'移出比較：':'加入比較：')+dmName(p));
  b.textContent=on?'已加入':'加入比較';
 });
 if(!tray)return;
 const match=selected.every(id=>!cat||byId.get(id).k===cat);
 tray.hidden=!selected.length;
 document.getElementById('dm-selected').textContent=selected.length?(match?(selected.length===1?'已選 1 款，再選同類產品':'已選 2 款'):'目前選的是另一類產品'):'';
 const names=document.getElementById('dm-selected-names');
 if(names)names.textContent=selected.length?DM.names[selectionKey]+'：'+selected.map(id=>dmName(byId.get(id).p)).join('、'):'';
 const compare=document.getElementById('dm-compare');
 compare.hidden=!match||selected.length!==2;compare.href=comparisonHref();
}
function buildCopy(rows){

 const many=rows.length>1;
 return rows.map(({k,p})=>{
  const name=dmName(p),head=(GROUPB.test(p.brand||'')&&p.brand!=='入口網未標示廠商'?'':brandOf(p)+' ')+name+(mdl(p)&&!name.includes(mdl(p))?'（'+mdl(p)+'）':'');
  const parts=[head,new URL(link({cat:k,item:p.id}),location.href).href,'補助項目：'+subSummary(k,p)];
  if(k==='cushion'&&cushionWidth){const w=U.widths.find(([id])=>id===cushionWidth);if(w)parts.push('查詢尺寸：'+w[1]);}
  if(k==='power'){if(powerLabel(k,p))parts.push(powerLabel(k,p));if(PP.parts(p).length)parts.push(...PP.parts(p).map(([label,value])=>label+'：'+value));}
  const W=GAP.words||String;
  parts.push(...specFacts(k,p).filter(([key])=>key!=='規格出處').map(([label,value])=>({t:W(label)+'：'+W(String(value))})));
  const g=sourceGroups(k,p),ok=a=>(GAP.isBrand?GAP.isBrand(a.url):!/medicalexpo/.test(a.url)),src=g.brand.find(a=>a.v98)||g.brand.find(a=>a.label==='看原廠產品頁'&&ok(a))||g.brand.find(a=>/原廠/.test(a.label)&&ok(a));
  if(src){const srcLabel=src.v98==='exact'?'原廠同型號資料':src.v98==='component'?'原廠本體／組件資料・完整方案需確認':src.v98==='international'?'原廠國際版・臺灣配置需確認':src.v98==='series'?'原廠系列參考・非本款規格證明':src.v98==='historical'?'原廠舊款參考・版本與供應需確認':src.v98==='brand_series'?'品牌系列型錄・非本款規格證明':src.v98==='manual_entry'?'原廠同型號文件入口・內容待核':src.v98==='instruction'?'原廠操作教學・非本款規格證明':'原廠資料';parts.push(srcLabel+'：'+src.url);if(src.reviewNote)parts.push('來源提醒：'+src.reviewNote);}
  const displaySource=v112PickSource(p,g.brand,g.other);
  if(displaySource.primary&&['product','image'].includes(displaySource.kind)&&displaySource.primary.url!==src?.url){
   parts.push((displaySource.kind==='product'?'原廠同型號產品頁':'原廠同型號圖片或圖文型錄')+'：'+displaySource.primary.url);
  }
  if(k==='smart'&&!src&&v102SmartNoSource[p.id])parts.push('來源提醒：'+v102SmartNoSource[p.id]);
  if(k==='smart'&&v102SmartOriginal[p.id]?.extra)for(const a of v102SmartOriginal[p.id].extra)parts.push(a.label+'：'+a.url);
  if(k==='bed'&&!src&&v103BedNoSource[p.id])parts.push('來源提醒：'+v103BedNoSource[p.id]);
  if(k==='bed'&&v103BedOriginal[p.id]?.extra)for(const a of v103BedOriginal[p.id].extra)parts.push(a.label+'：'+a.url);
  if(k==='bed'&&v103BedRefs[p.id])for(const a of v103BedRefs[p.id])parts.push(a.label+'：'+a.url);
  if(k==='cushion'&&!src&&v104CushionNoSource[p.id])parts.push('來源提醒：'+v104CushionNoSource[p.id]);
  if(k==='cushion'&&v104CushionOriginal[p.id]?.extra)for(const a of v104CushionOriginal[p.id].extra)parts.push(a.label+'：'+a.url);
  if(k==='cushion'&&v104CushionRefs[p.id])for(const a of v104CushionRefs[p.id])parts.push(a.label+'：'+a.url);
  if(k==='power'&&!src&&v101NoSourceNotes[p.id])parts.push('來源提醒：'+v101NoSourceNotes[p.id]);
  if(g.gov[0])parts.push('政府登錄資料（非個人補助核定）：'+g.gov[0].url);
  const lic=GAP.license?.(k,p);if(lic){parts.push('醫材字號提醒：'+lic.short+'。'+lic.note,lic.scopeURL?lic.scopeLabel+'：'+lic.scopeURL:'食藥署字號查詢：https://lmspiq.fda.gov.tw/web/MDPIQ/license-search');if(lic.recall){parts.push('衛生局回收公告：'+lic.recall.url);if(lic.recall.completionURL)parts.push('食藥署回收完成公告：'+lic.recall.completionURL);}}
  return parts.map(x=>typeof x==='object'?x.t:W(x)).join('\n');
 }).join('\n\n')+
 '\n\n'+(many?'想詢問這兩個型號與配置，是否能看實品或確認供應？':'想詢問這個型號與配置，是否能看實品或確認供應？');
}
async function copy(text){
 try{await navigator.clipboard.writeText(text);state.textContent='這台裝置不能直接分享，已幫你複製，可以貼到 LINE 或簡訊。';}
 catch{
  state.replaceChildren();const area=document.createElement('textarea');area.setAttribute('aria-label','可手動複製的詢問資料');area.readOnly=true;area.rows=5;area.style.width='100%';area.value=text;
  state.append('請選取並手動複製下方文字。',area);area.focus();area.select();
 }
}
async function share(text,title){
 title=GAP.words?GAP.words(String(title||'')):title;
 if(navigator.share){
  try{await navigator.share({title,text});return;}
  catch(err){if(err&&err.name==='AbortError')return;}
 }
 copy(text);
}
root.addEventListener('click',e=>{
 const btn=e.target.closest('button');if(!btn)return;
 if(btn.dataset.dmAdd){
  const id=canon(btn.dataset.dmAdd),entry=byId.get(id);if(!entry||hiddenEntry(entry))return;const k=entry.k;
  if(k!==selectionKey){selectionKey=k;selected=readSelection();}
  if(selected.includes(id)){selected=selected.filter(s=>s!==id);state.textContent='已移出比較。';}
  else {
   if(selected.length===2){state.textContent='最多比較 2 款，先移除一款再選。';persist();repaint();return;}
   selected.push(id);state.textContent='已選 '+selected.length+' 款。';
  }
  persist();if(!cat&&!chosen&&!selected.length){selectionKey=globalSelectionKey();selected=readSelection();}repaint();
 }else if(btn.dataset.dmFilterDone){
  const d=btn.closest('.dm-filter');if(d)d.open=false;
  const c=document.getElementById('dm-count');if(c){c.focus();c.scrollIntoView({block:'start'});}
 }else if(btn.id==='dm-clear'){
  selected=[];persist();if(!cat&&!chosen){selectionKey=globalSelectionKey();selected=readSelection();}repaint();state.textContent=selected.length?'已清除這類比較選取，以下顯示另一類。':'已清除比較選取。';(root.querySelector('[data-dm-add]')||root.querySelector('input[type="search"]'))?.focus();
 }else if(btn.dataset.dmCopy){
  copy(btn.dataset.dmCopy==='comparison'?buildCopy(pair):btn.dataset.dmCopy==='link'?new URL(link({cat:chosen.k,item:chosen.p.id}),location.href).href:buildCopy([chosen]));
 }else if(btn.dataset.dmShare){
  share(btn.dataset.dmShare==='comparison'?buildCopy(pair):buildCopy([chosen]),btn.dataset.dmShare==='comparison'?'比較：'+pair.map(({p})=>dmName(p)).join('、'):(GROUPB.test(chosen.p.brand||'')&&chosen.p.brand!=='入口網未標示廠商'?'':brandOf(chosen.p)+' ')+dmName(chosen.p));
 }
});
window.addEventListener('pageshow',()=>{selectionKey=chosen?.k||cat||globalSelectionKey();selected=readSelection();repaint();});
repaint();
})();
