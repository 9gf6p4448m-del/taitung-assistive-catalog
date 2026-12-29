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
const powerParams=()=>({scheme:powerType,part:powerPart});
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
const dictionary=Object.fromEntries(Object.keys(DM.names).map(k=>[k,{items:CATS[k==='power'?'wheelchair':k].items.concat(DM.extraItems[k]||[]).filter(p=>DM.scope(k,p)).map(p=>({...p,model:L.verifiedModel(p)||DM.model(k,p),searchAliases:k==='smart'?S.aliases(p):k==='power'&&p.id==='康揚::KP-25.2'?[...(p.searchAliases||[]),'KP-25.2-16','KP-25.2-18']:p.searchAliases}))}]));
const lookup=L.makeIndex(dictionary,DM.names);
const byId=new Map(Object.entries(dictionary).flatMap(([k,x])=>x.items.map(p=>[p.id,{k,p}])));
const MERGED=window.AT_MERGED_IDS||{};
const canon=id=>MERGED[id]||id;
const chosen=get('item')&&byId.get(canon(get('item')));
const pickCount=new Set(new URLSearchParams(location.search).getAll('pick').map(canon)).size;
const pair=[...new Set(new URLSearchParams(location.search).getAll('pick').map(canon))].slice(0,2).map(id=>byId.get(id)).filter(Boolean);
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
 try {const value=allSelections()[key];return Array.isArray(value)?[...new Set(value.map(canon))].filter(id=>byId.get(id)?.k===key).slice(0,2):[];}catch{return [];}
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
 if(x.cat===cat&&policy&&x.policy===undefined)x={...x,policy};
 if(x.cat==='hoist'&&hoistMode)x={path:hoistPath,kind:hoistKind,...x};
 if(x.cat==='smart'&&smartMode)x={need:smartUse,record:smartGroup,ei:smartCode,...x};
 if(x.cat==='scooter'&&scooterMode)x={wheels:scooterW,carry:scooterH,...x};
 if(x.cat==='cushion'&&cushionMode)x={fill:cushionKind,width:cushionWidth,...x};
 if(x.cat==='mattress'&&airMode)x={air:airChoice,...x};
 if(x.cat==='bed'&&bedMode)x={adjust:bedChoice,...x};
 if(x.cat==='transfer'&&transferMode)x={task:transferUse,shape:transferKind,...x};
 if(x.cat==='bath'&&bathMode)x={use:bathUse,wheel:bathWheel,...x};
 Object.entries(x).forEach(([k,v])=>{if(Array.isArray(v))v.forEach(id=>p.append(k,id));else if(v)p.set(k,v);});
 return 'dm.html'+(p.size?'?'+p:'');
}
function returnTo(k){
 return link({cat:get('from')==='search'?'':cat||k,q,group:catGroup,body:bodyType,feat,evidence:verified,...powerParams(),limit:get('limit')});
}
function itemHref(k,p){return link({cat:k,item:p.id,from:!cat||get('from')==='search'?'search':'',q,group:catGroup,body:bodyType,feat,evidence:verified,...powerParams(),limit:get('limit')});}
function dmName(p){if(SC.get(p))return SC.get(p).title;if(U.get(p))return U.get(p).title;if(A.get(p)?.model==='TS-70H')return 'TS-70H 泡棉混合式氣墊床';return T.get(p)?.oldName?T.get(p).model+' '+(T.get(p).model==='TV-120-ST'?'Flyer 移位滑板':'任我行移位滑墊組'):DM.walkReview(p)?.name||p.name;}

function specOK(k,p){if(GAP.withdrawn?.(p))return false;if(k==='scooter'||k==='power')return !!(DM.hasSpecs(k,p)||GAP.filled?.(p));if(k==='walker'){const m=DM.walkReview(p);if(m&&(m.url||m.basis==='family'))return true;}return !!DM.hasSpecs(k,p);}
function mdl(p){const m=String(p&&p.model||'');return /未列|沒有列|版本另|系列名/.test(m)?((x=>x&&/版本另|系列名/.test(m)?x+'（版本請向廠商確認）':x)(m.replace(/[（(][^）)]*[）)]/g,'').replace(/^(入口網|官方)?(未列|沒有列).*$/,'').trim())):m;}
function type(p){return String(p.type||'').replace(/[（(][^）)]*[）)]/g,'');}
function activeKey(){return selectionKey;}
function comparisonHref(){return link({cat:activeKey(),from:!cat||get('from')==='search'?'search':'',q,group:catGroup,body:bodyType,feat,evidence:verified,...powerParams(),limit:get('limit'),pick:selected});}
function searchForm(){
 return '<form class="search" action="dm.html" method="get" role="search"><label for="dm-q">品牌、品名或型號</label>'+
 (cat?'<input type="hidden" name="cat" value="'+esc(cat)+'">':'')+
 (policy?'<input type="hidden" name="policy" value="'+esc(policy)+'">':'')+
 Object.entries({use:bathUse,wheel:bathWheel,path:hoistPath,kind:hoistKind,task:transferUse,shape:transferKind,need:smartUse,record:smartGroup,ei:smartCode,adjust:bedChoice,air:airChoice,fill:cushionKind,width:cushionWidth,wheels:scooterW,carry:scooterH}).filter(([,v])=>v).map(([k,v])=>'<input type="hidden" name="'+k+'" value="'+esc(v)+'">').join('')+
 (bodyType?'<input type="hidden" name="body" value="'+esc(bodyType)+'">':'')+
 Object.entries(powerParams()).filter(([,v])=>v).map(([k,v])=>'<input type="hidden" name="'+k+'" value="'+esc(v)+'">').join('')+
 (catGroup?'<input type="hidden" name="group" value="'+esc(catGroup)+'">':'')+(verified?'<input type="hidden" name="evidence" value="exact">':'')+(feat?'<input type="hidden" name="feat" value="'+esc(feat)+'">':'')+
 '<div class="fields"><input type="search" id="dm-q" name="q" maxlength="120" value="'+esc(q)+'" enterkeyhint="search" placeholder="例如：'+(cat==='wheelchair'?'舒弧3':powerMode?'Caneo RX 或 KP-25.2':bathMode?(bathUse==='wash'?'CC5050 或 9020':bathUse==='toilet'?'8700EB 或 JCS-102':'CC5050 或 8700EB'):hoistMode?'PL150NPY 或 YH207-3':transferMode?'TV-126 或 EZ-950':smartMode?'Tack GPS Plus 或 HIME-001-A':bedMode?'YH315 或 CK835':airMode?'悠悅 Plus 或 TS-30U':cushionMode?'GeLive 或 TS-R55':scooterMode?'HS-268 或 TE-888N':caneMode?'光星 7801':'光星 4081')+'" autocomplete="off"><button type="submit" class="primary">搜尋</button></div></form>';
}

const CAT_ICON={wheelchair:['#fff0e3','#c2410c','M10 3.5a1.5 1.5 0 1 0 0 .01M10 7v6h5l3 5M7.5 10.5a6 6 0 1 0 7.5 7.5'],power:['#fff0e3','#c2410c','M10 3.5a1.5 1.5 0 1 0 0 .01M10 7v6h5l3 5M7.5 10.5a6 6 0 1 0 7.5 7.5M19 3l-2 4h3l-2 4'],walker:['#e3f3ee','#2d8068','M6 21V9h12v12M6 13h12M9 9V5h6v4'],bath:['#e5f2fb','#176fa8','M5 11h14v3H5zM7 14l-1 7M17 14l1 7M7 11V5h10v6'],transfer:['#e3f3ee','#2d8068','M4 16h16M4 16l3-6h10l3 6M12 4v6'],hoist:['#f1eafa','#805cac','M5 21V4h12v3M17 7v4M13 11h8l-2 7h-4z'],smart:['#e5f2fb','#176fa8','M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 8v4l3 2'],bed:['#f8ecdf','#a96218','M3 18V8M3 14h18v4M21 18v-4M7 14V10h6v4'],mattress:['#f8ecdf','#a96218','M3 12c3-3 6 3 9 0s6 3 9 0M3 17c3-3 6 3 9 0s6 3 9 0M3 7c3-3 6 3 9 0s6 3 9 0'],cushion:['#fff0e3','#c2410c','M4 14h16v4H4zM6 14c0-3 12-3 12 0'],scooter:['#f1eafa','#805cac','M5 18a2 2 0 1 0 0 .01M18 18a2 2 0 1 0 0 .01M5 16h13l-2-6h-5M11 10V5h3']};
function catIcon(k){const c=CAT_ICON[k];return c?'<span class="dm-ico" aria-hidden="true" style="background:'+c[0]+'"><svg viewBox="0 0 24 24" fill="none" stroke="'+c[1]+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+c[2]+'"/></svg></span>':'';}
function directory(){
 const hints={wheelchair:'自己推或由家人推',power:'用搖桿操控，先看門寬和轉彎空間',walker:'走路時需要支撐',bath:'坐著洗澡，或在床邊上廁所',transfer:'從床換到輪椅，或在床上翻身',hoist:'用機器協助移位，或查吊帶型號',smart:'找離床提醒、定位或遠端看視',bed:'在家照顧，想調整床高或抬起床背',mattress:'比較交替充氣與翻身輔助',cushion:'看坐墊寬度、厚度與材質',scooter:'外出代步，看大小及能不能收合'};
 return '<h2 id="dm-directory">按輔具種類找</h2><ul class="categories">'+Object.entries(DM.names).map(([k,name])=>'<li><a class="category-link" href="'+esc(link({cat:k}))+'">'+catIcon(k)+'<span class="dm-cat-text"><strong>'+name+'</strong><span class="muted">'+hints[k]+'</span></span></a></li>').join('')+'</ul>';
}
function candidates(ignoreGroup=false,ignoreVerified=false,ignoreBody=false,ignorePower=false,ignorePolicy=false,ignoreBath=false,ignoreHoist=false,ignoreTransfer=false,ignoreSmart=false,ignoreBed=false,ignoreAir=false,ignoreCushion=false,ignoreScooter=false){
 return (q?L.search(lookup,q):lookup.filter(x=>!x.old)).map(x=>byId.get(x.id)).filter(x=>x&&(!cat||x.k===cat)&&(ignoreGroup||!catGroup||DM.matchesGroup(x.p,catGroup))&&(ignoreVerified||!verified||specOK(x.k,x.p))&&(ignorePower||!powerMode||matchesPower(x.p,powerType,powerPart))&&(ignorePolicy||!policy||matchAny(x.k,x.p,policy))&&(ignoreBath||!bathMode||B.matchesUse(x.p,bathUse)&&(!bathWheel||B.info(x.p).wheel===bathWheel))&&(ignoreHoist||!hoistMode||hoistMatch(x.p))&&(ignoreTransfer||!transferMode||transferMatch(x.p))&&(ignoreSmart||!smartMode||smartMatch(x.p))&&(ignoreScooter||!scooterMode||SC.matches(x.p,scooterW,scooterH))&&(ignoreCushion||!cushionMode||U.matches(x.p,cushionKind,cushionWidth))&&(ignoreAir||!airMode||A.matches(x.p,airChoice))&&(ignoreBed||!bedMode||CBed.matches(x.p,bedChoice))&&(ignoreBody||!bodyType||(caneMode?DM.caneKind(x.p):mobilityMode?DM.mobilityKind(x.p):DM.wheelType(x.p))===bodyType));
}
function hoistMatch(p){
 const kind=H.get(p)?.kind||'';
 if(policy)return !hoistKind||kind===hoistKind;
 if(hoistPath)return q?true:kind==='sling';
 return kind!=='sling'&&(!hoistKind||kind===hoistKind)||!hoistKind&&!!q;
}
function smartMatch(p,use=smartUse,group=smartGroup,code=smartCode){
 return (!use||p.types.includes(use))&&(!group||p.statusGroup===group)&&(!code||p.codes.includes(code));
}
function transferMatch(p){
 const x=T.get(p)||{use:[],kind:''};
 return (!transferUse||x.use.includes(transferUse))&&(!transferKind||x.kind===transferKind);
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
 const rows=candidates(true,false,true,false,true,bathMode,hoistMode,transferMode,false,bedMode,airMode,cushionMode);
 const option=([id,label])=>{
  const n0=rows.filter(({k,p})=>matchCode(k,p,id)).length,m=rows.filter(({k,p})=>!matchCode(k,p,id)&&matchAny(k,p,id)).length,n=n0+m;
  const title=label+'（'+id.replace(/^0/,'')+'）';
  if(bathMode&&id==='169'&&!n)return '<span class="muted">附輪（169）：目前還沒有查到任何一款同時有 2 輪可鎖固與骨盆帶，所以這一項不列款數。</span>';
  return n||policy===id?QuickLink(title+'｜'+(m?(n0?'已確認 '+n0+'＋':'')+'可能符合 '+m:'已確認 '+n0)+' 款',{cat,q,evidence:verified,policy:id,...(bathMode?{use:'',wheel:''}:hoistMode?{kind:'',path:['ED08','57'].includes(id)?'sling':''}:transferMode?{task:'',shape:''}:bedMode?{adjust:''}:airMode?{air:''}:cushionMode?{fill:'',width:''}:{})},policy===id):
   '<span class="muted">'+esc(title)+'：還沒有查到相符的款式</span>';
 };
 const sections=[['長照給付項目',[...codeChoices.ltc,...codeChoices.ltcAdd]],['身障補助項目',[...codeChoices.dis,...codeChoices.disAdd]]];
 const current=Object.values(codeChoices).flat().find(([id])=>id===policy);
 return '<nav class="dm-quick" aria-label="按補助項目查找"><p class="light-label">按長照或身障補助項目找</p>'+
 sections.map(([name,list])=>'<details'+(list.some(([id])=>id===policy)?' open':'')+'><summary>'+name+'</summary><div class="actions">'+list.map(option).join('')+'</div></details>').join('')+
 (current?'<p>目前：'+esc(current[1]+'（'+policy.replace(/^0/,'')+'）')+'　'+QuickLink('清除補助項目條件',{cat,q,group:catGroup,feat,body:bodyType,evidence:verified,policy:''},false)+'</p>':'')+
 '<p class="muted"><strong>不套補助條件時共 '+rows.length+' 款'+(hoistMode?(()=>{const sl=rows.filter(({p})=>H.get(p)?.kind==='sling').length;return sl?'（移位機 '+(rows.length-sl)+' 款、吊帶 '+sl+' 款）':'';})():'')+'。按鈕上寫的是原廠資料已確認符合、和可能符合這一項的款數；沒列出的款式不代表不符合補助，請帶型號問照管專員、個管員或臺東輔具中心。</strong></p>'+
 (airMode?'<p class="muted">'+esc(A.abNote)+'</p>':'')+
 '<p class="muted">'+(bathMode?'本體依原廠用途查找，不是已通過補助規格；附加功能請另外確認實際配備。'+B.condition:'型式、實際配備與個人核定是不同的事。')+'</p>'+
 '<p><a class="line-link" href="'+esc(SR.urls.ltc)+'">查長照給付項目（衛福部長照管專員區）</a>　<a class="line-link" href="'+esc(SR.urls.disTable)+'">查身障補助基準表（全國法規資料庫）</a>　<a class="line-link" href="'+esc(SR.urls.crossTable)+'">查長照與身障對照表（衛福部）</a></p></nav>';
}
function strictPower(p,scheme,part){
 if(!scheme&&!part)return true;
 const x=GAP.no(p)?null:PP.get(p);
 return (!scheme||scheme==='pending'&&!x&&!p.govOnly||x?.code===scheme)&&(!part||Object.hasOwn(x?.extras||{},part));
}

function matchesPower(p,scheme,part){
 if(strictPower(p,scheme,part))return true;
 if(scheme==='pending')return false;
 const x=GAP.no(p)?null:PP.get(p),ok=id=>!!(GAP.poss&&GAP.poss('power',p,id));
 return (!scheme||x?.code===scheme||ok(scheme))&&(!part||Object.hasOwn(x?.extras||{},part)||ok(part));
}
function QuickLink(label,target,active){
 return '<a class="action'+(active?' primary':'')+'"'+(active?' aria-current="true"':'')+' href="'+esc(link(target))+'">'+esc(label)+'</a>';
}
function filter(){
 const base={cat,q,evidence:verified};
 if(scooterMode){
  const rows=candidates(false,true,false,false,true,false,false,false,false,false,false,false,true);
  const links=(list,onWheel)=>list.map(([key,label])=>{
   const current=onWheel?scooterW:scooterH, active=current===key;
   const wheel=onWheel?key:scooterW, carry=onWheel?scooterH:key;
   const n=rows.filter(({p})=>SC.matches(p,wheel,carry)).length;
   return QuickLink(label+'（'+n+'）',{cat,q,wheels:onWheel?(active?'':key):scooterW,carry:onWheel?scooterH:(active?'':key),limit:''},active);
  }).join('');
  return '<nav class="dm-quick" aria-label="按輪數、收納和迴轉查找"><p class="light-label">想找哪種輪數？</p><div class="actions">'+links(SC.wheels,true)+'</div>'+
   '<p class="light-label">在意怎麼收，或想先看轉彎空間？</p><div class="actions">'+links(SC.handling,false)+'</div>'+
   '<p class="muted">'+esc(SC.noteBase)+'</p></nav>'+
   (scooterW||scooterH||q?'<p><a class="line-link" href="dm.html?cat=scooter">清除條件，回電動代步車</a></p>':'')+
   '<p>找用搖桿操控的款式？<a class="line-link" href="dm.html?cat=power">看電動輪椅</a></p>';
 }
 if(cushionMode){
  const rows=candidates(false,true,false,false,true,false,false,false,false,false,false,true);
  const links=(list,kindMode)=>list.map(([key,t])=>{const active=key===(kindMode?cushionKind:cushionWidth);const n=rows.filter(({p})=>U.matches(p,kindMode?key:cushionKind,kindMode?cushionWidth:key)).length;return QuickLink(t+'（'+n+'）',{cat,q,fill:kindMode?(active?'':key):cushionKind,width:kindMode?cushionWidth:(active?'':key),policy:'',limit:''},active);}).join('');
  return '<nav class="dm-quick" aria-label="按坐墊構造與尺寸查找"><p class="light-label">想看哪種坐墊？</p><div class="actions">'+links(cushionKinds,true)+'</div>'+
   '<p class="light-label">知道座寬？先找接近的坐墊尺寸</p><div class="actions">'+links(U.widths,false)+'</div>'+
   '<p class="muted">40／45 公分只列來源明載該公分的款式。16 吋是原廠標法，不一定等於 40 公分。找到後還要看座深、厚度和輪椅的實際可用空間。</p></nav>'+mobilityPolicyMenu()+
   (cushionKind||cushionWidth||policy||q?'<p><a class="line-link" href="dm.html?cat=cushion">清除條件，回輪椅坐墊</a></p>':'');
 }
 if(airMode){
  const rows=candidates(false,true,false,false,true,false,false,false,false,false,true);
  const controls=A.features.map(([key,label])=>QuickLink(label+'（'+rows.filter(({p})=>A.matches(p,key)).length+'）',{cat,q,air:airChoice===key?'':key,policy:''},airChoice===key)).join('');
  return '<nav class="dm-quick" aria-label="按氣墊床功能查找"><p class="light-label">想找哪種氣墊床？</p><div class="actions">'+controls+'</div>'+
   '<p class="muted">交替充氣與輔助翻身是不同功能，有些款式兩者都有。停電警報不代表床墊還能支撐，停電支撐也不等於主機繼續運作。</p></nav>'+
   mobilityPolicyMenu()+'<p>這裡比床墊；要找床架，請看 <a class="line-link" href="dm.html?cat=bed">居家照顧床</a>。</p>'+
   (airChoice||q||policy?'<p><a class="line-link" href="dm.html?cat=mattress">清除條件，回氣墊床</a></p>':'');
 }
 if(bedMode){
  const rows=candidates(false,true,false,false,true,false,false,false,false,true);
  const controls=CBed.features.map(([key,label])=>QuickLink(label+'（'+rows.filter(({p})=>CBed.matches(p,key)).length+'）',{cat,q,adjust:bedChoice===key?'':key,policy:''},bedChoice===key)).join('');
  return '<nav class="dm-quick" aria-label="按床的實際功能查找"><p class="light-label">你希望床怎麼調整？</p><div class="actions">'+controls+'</div>'+
   '<p class="muted">整床升降是整個床面調高或調低，不是只抬背或抬腿。要搭移位機時，看床底淨空，不是床面高度。</p></nav>'+
   mobilityPolicyMenu()+'<p>這裡比床架；要找氣墊床，請看 <a class="line-link" href="dm.html?cat=mattress">氣墊床電子型錄</a>。</p>'+
   (bedChoice||q||policy?'<p><a class="line-link" href="dm.html?cat=bed">清除條件，回照顧床</a></p>':'');
 }
 if(smartMode){
  const rows=candidates(false,true,false,false,false,false,false,false,true);
  const n=(use,group,code)=>rows.filter(({p})=>smartMatch(p,use,group,code)).length;
  const choices=S.situations.map(([key,label])=>QuickLink(label+'（'+n(key,'','')+'）',{cat,q,need:smartUse===key?'':key,record:'',ei:''},smartUse===key)).join('');
  const group=S.modes.map(([key,label])=>QuickLink(label+'（'+n(smartUse,key,'')+'）',{cat,q,record:smartGroup===key?'':key,ei:''},smartGroup===key)).join('');
  const code=Object.entries(S.classes).map(([key,label])=>{
   const count=n('',smartGroup==='reference'?'':smartGroup,key);
   return count?QuickLink(key+' '+label+'（'+count+'）',{cat,q,need:'',record:smartGroup==='reference'?'':smartGroup,ei:smartCode===key?'':key},smartCode===key):
   '<span class="muted">'+esc(key+' '+label+'：這組條件未列款式')+'</span>';
  }).join('');
  return '<nav class="dm-quick" aria-label="按使用需求找智慧輔具"><p class="light-label">你想解決什麼狀況？</p><div class="actions">'+choices+'</div>'+
   '<p class="muted">會發離床提醒，不一定會幫忙翻身；查得到位置，也不一定會有人到場。</p></nav>'+
   '<nav class="dm-quick" aria-label="按官方資料類型查找"><p class="light-label">也可按官方資料找</p><div class="actions">'+group+'</div>'+
   '<details'+(smartCode?' open':'')+'><summary>按長照 EI 碼查找</summary><div class="actions">'+code+'</div></details>'+
   '<p class="muted">LTCAT 是衛福部的長照輔具產品登錄平台。平台登錄、臺東備查與個人核定是三件事。本站未核實臺東有哪款可租。「標示購置」是單款明細欄位，不等於買了就能報補助。</p>'+
   '<a class="line-link" href="'+esc(S.registry)+'">看長照輔具平台（LTCAT）產品清單</a>　<a class="line-link" href="'+esc(S.sfaa)+'">看社家署一般輔具資料</a></nav>'+
   ((smartCode||smartGroup||smartUse||q)?'<p><a class="line-link" href="dm.html?cat=smart">清除條件，回智慧輔具</a></p>':'');
 }
 if(transferMode){
  const rows=candidates(false,true,false,false,true,false,false,true);
  const situations=T.situations.map(([key,label])=>QuickLink(label+'（'+rows.filter(({p})=>(T.get(p)?.use||[]).includes(key)).length+'）',{cat,q,task:transferUse===key?'':key,shape:'',policy:''},transferUse===key)).join('');
  const types=T.types.map(([key,label])=>{
    const n=rows.filter(({p})=>T.get(p)?.kind===key&&(!transferUse||(T.get(p)?.use||[]).includes(transferUse))).length;
    return n||transferKind===key?QuickLink(label+'（'+n+'）',{cat,q,shape:transferKind===key?'':key,policy:''},transferKind===key):'';
  }).join('');
  return '<nav class="dm-quick" aria-label="按移位情境找"><p class="light-label">你想幫忙做哪個動作？</p><div class="actions">'+situations+'</div>'+
   '<p class="muted">床上翻身跟躺著移到另一張床，是不同用途。要找接在機器上的吊帶，請看 <a class="line-link" href="dm.html?cat=hoist&amp;path=sling">移位機吊帶</a>。</p>'+
   '<p class="light-label">也可按輔具型式找</p><div class="actions">'+types+'</div></nav>'+mobilityPolicyMenu()+
   (transferKind||transferUse||q||policy?'<p><a class="line-link" href="dm.html?cat=transfer">清除條件，回人力移位輔具</a></p>':'');
 }
 if(hoistMode){
  const hoistRows=candidates(false,false,false,false,true,false,true);
  const types=H.types.map(([key,label])=>QuickLink(label+'（'+hoistRows.filter(({p})=>H.get(p)?.kind===key).length+'）',{cat,q,kind:hoistKind===key?'':key,policy:'',path:''},hoistKind===key)).join('');
  return '<nav class="dm-quick" aria-label="按用途查移位機或吊帶"><p class="light-label">你想找什麼？</p><div class="actions">'+
   QuickLink('找移位機',{cat,path:'',kind:'',policy:''},!hoistPath)+QuickLink('已有移位機，要換吊帶',{cat,path:'sling',kind:'',policy:''},!!hoistPath)+'</div>'+
   (hoistPath?'<p>先輸入機身銘牌上的型號，例如 PL150NPY。點進去看原廠有沒有列相容吊帶；也能直接依吊帶料號查。</p><p class="muted">同品牌、同掛點數也不能互換，請以原廠確認的配對為準。</p>':
    '<div class="actions">'+types+'</div><p class="muted">按構造找機型；站立、軌道和擔架款不直接視為同一補助項目。</p>')+'</nav>'+mobilityPolicyMenu()+
   ((hoistKind||q||policy)?'<p><a class="line-link" href="'+esc(link({cat,path:hoistPath,kind:'',policy:''}))+'">清除條件</a></p>':'');
 }
 if(bathMode){
  const rows=candidates(false,true,false,false,false,true);
  const opts=(choices,value,key,match)=>choices.map(([id,label])=>{
   const n=rows.filter(({p})=>(key==='use'?B.matchesUse(p,id)&&(!bathWheel||B.info(p).wheel===bathWheel):match(p)===id&&B.matchesUse(p,bathUse))).length;
   if(!n&&value!==id)return '<span class="muted">'+esc(label)+'：這組條件下沒有款式</span>';
   return QuickLink(label+'（'+n+'）',{cat,q,[key]:id===value?'':id},value===id);
  }).join('');
  return mobilityPolicyMenu()+
    '<nav class="dm-quick" aria-label="依用途及有輪無輪查找"><p class="light-label">您想怎麼用？</p><div class="actions">'+opts([['wash','可坐著洗澡'],...B.uses],bathUse,'use',B.use)+'</div><p class="muted">'+(bathUse==='wash'?'只顯示原廠明示可沐浴的款式，包括沐浴椅及兩用椅。':'「如廁用」是指原廠未標示可洗澡；兩用款另列。「可坐著洗澡」和有輪／無輪只篩出原廠資料寫明的款式，沒寫明的不會出現，請看全部款式或問輔具中心。')+'</p>'+
    '<p class="light-label">椅腳有沒有輪子？</p><div class="actions">'+opts(B.wheels,bathWheel,'wheel',p=>B.info(p).wheel)+'</div>'+
    (bathWheel==='wheeled'?'<p class="muted">'+B.condition+'</p>':'')+'</nav>'+
    (bathUse||bathWheel||policy||q?'<p><a class="line-link" href="dm.html?cat=bath">清除條件，回浴廁輔具列表</a></p>':'');
 }
 if(powerMode){
  const sourceRows=candidates(false,true,true,true);
  const count=(scheme,part,only=false)=>sourceRows.filter(({p})=>matchesPower(p,scheme,part)&&(!only||specOK('power',p))).length;
  const count0=(scheme,part,only=false)=>sourceRows.filter(({p})=>strictPower(p,scheme,part)&&(!only||specOK('power',p))).length;
  const both=(n0,c)=>(c>n0?(n0?'已確認 '+n0+'＋':'')+'可能符合 '+(c-n0):'已確認 '+n0)+' 款';
  const byScheme=PP.types.map(([n,label])=>[n,label+'（'+n+'）']);
  const linkCount=([n,label])=>{const c=count(n,'',!!verified),c0=count0(n,'',!!verified);return c||powerType===n?QuickLink(label+'｜'+both(c0,c),{...base,scheme:n},powerType===n):'<span class="muted">'+esc(label+'：還沒有查到相符的款式')+'</span>';};
  const partButtons=PP.options.map(([n,label])=>{
   const k=count(powerType,n,!!verified),k0=count0(powerType,n,!!verified);
   return k||n===powerPart?QuickLink(label+'（'+n+'）｜'+both(k0,k),{...base,scheme:powerType,part:n},powerPart===n):'<span class="muted">'+esc(label+'（'+n+'）：還沒有查到相符的款式')+'</span>';
  }).join('');
  const all=count(powerType,powerPart), have=count(powerType,powerPart,true);
  return '<nav class="dm-quick" aria-label="按身障購置補助項目查找"><p class="light-label">按身障購置補助項目找</p>'+
   '<div class="actions">'+byScheme.map(linkCount).join('')+'</div>'+
   '<p class="muted">按鈕上寫的是原廠資料已確認、和可能符合這一項的款數；可能符合的款式排在已確認的後面。這不是個人補助核定。</p>'+
   '<p><a class="line-link" href="'+esc(PP.rule.dis)+'">查身障補助基準表</a>　<a class="line-link" href="'+esc(PP.rule.ltc)+'">查長照 EC11 給付規定</a></p>'+
   (priorRentalLink?'<p class="callout">這是舊的 EC11 連結。下面是產品型錄，不是可租型號清單。</p>':'')+
   '<details'+(powerPart?' open':'')+'><summary>再選身障配件（項次 16–21）</summary><div class="actions">'+partButtons+'</div><p class="muted">配件與本體分開；是否標配、選配或可申請，依各款實際配置與評估。'+
   (powerPart?' <a href="'+esc(link({...base,scheme:powerType}))+'">清除配件條件</a>':'')+'</p></details>'+
   '<p class="muted">'+(powerType==='pending'?'目前顯示本站還沒核對身障款別的型號；不代表不能申請。':'另有 '+count('pending','',!!verified)+' 款還不能確定是基礎型或進階型（有些原廠有標示，但還缺保固等條件），不代表不能申請。'+QuickLink('看這 '+count('pending','',!!verified)+' 款',{...base,scheme:'pending'},false))+'</p>'+
   '<div class="actions dm-evidence-menu">'+QuickLink('全部（'+all+'）',{cat,q,...powerParams()},!verified)+QuickLink('只看有原廠規格（'+have+'）',{cat,q,...powerParams(),evidence:'exact'},!!verified)+'</div>'+
   (powerType||powerPart||q||verified?'<p><a class="line-link" href="dm.html?cat=power">清除條件，回電動輪椅列表</a></p>':'')+'</nav>';
 }
 const categories=cat==='walker'?'<nav class="dm-quick" aria-label="按種類找"><p class="light-label">想找哪一種？</p><div class="actions">'+DM.directoryGroups.map((g,i)=>QuickLink(g,{...base,group:i?g:''},(i?g:'')===catGroup||g===DM.mobilityGroup&&['助行器','帶輪助步車'].includes(catGroup))).join('')+'</div></nav>':'';
 const rows=candidates();
 const activeLabel=feat==='posture'?'仰躺或傾倒':featureKeys.find(x=>x[0]===feat)?.[1];
 const bodyLabel=typeOptions.find(([k])=>k===bodyType)?.[1];
 const wheelNav=cat==='wheelchair'?'<nav class="dm-quick" aria-label="輪椅產品型式"><p class="light-label">先選輪椅型式</p><div class="actions">'+
 DM.wheelTypes.map(([key,label])=>{
  const n=candidates(false,false,true).filter(({k,p})=>DM.wheelType(p)===key&&(!feat||DM.features(k,p).includes(feat))).length;
  return !n&&['a','unknown'].includes(key)&&key!==bodyType?'':QuickLink(label+'（'+n+'）',{...base,body:key,feat},key===bodyType);
 }).join('')+'</div><p class="muted">'+(bodyLabel?'目前：'+esc(bodyLabel)+'。':policy?'還沒選型式；下面是符合所選補助項目的款式。':'還沒選型式，顯示全部手動輪椅。')+'型式是依外觀分類，不是補助項目。</p></nav>':'';
 const caneNav=caneMode?'<nav class="dm-quick" aria-label="拐杖型式"><p class="light-label">先選拐杖型式</p><div class="actions">'+
 typeOptions.map(([key,label])=>QuickLink(label+'（'+candidates(false,false,true).filter(({k,p})=>DM.caneKind(p)===key&&(!feat||DM.features(k,p).includes(feat))).length+'）',{...base,group:catGroup,body:key,feat},key===bodyType)).join('')+
 '</div><p class="muted">'+(bodyLabel?'目前：'+esc(bodyLabel)+'。':policy?'還沒選型式；下面是符合所選補助項目的拐杖。':'還沒選型式，顯示全部拐杖。補助項目請看單款頁。')+'</p></nav>':'';
 const mobNav=mobilityMode?'<nav class="dm-quick" aria-label="助行器與助步車型式"><p class="light-label">先選型式</p><div class="actions">'+
 typeOptions.map(([key,label])=>QuickLink(label+'（'+candidates(false,false,true).filter(({k,p})=>DM.mobilityKind(p)===key&&(!feat||DM.features(k,p).includes(feat))).length+'）',{...base,group:catGroup,body:key,feat},key===bodyType)).join('')+
 '</div><p class="muted">散步購物車和支撐型助步車分開；篩選只採已核對的原廠功能。</p></nav>':'';
 const heading=cat==='wheelchair'?'再選功能或配備':caneMode?'再選拐杖功能':mobilityMode?'再選功能':'想看哪種輪具？';
 const featured=featureKeys.length?'<nav class="dm-quick" aria-label="'+heading+'"><p class="light-label">'+heading+'</p><div class="actions">'+
 ((cat==='wheelchair'||caneMode||mobilityMode)?(feat?QuickLink('清除功能條件',{...base,group:catGroup,body:bodyType},false):''):QuickLink('不限（'+rows.length+'）',{...base,group:catGroup},!feat))+
 featureKeys.map(([key,name])=>{const n=rows.filter(({k,p})=>DM.features(k,p).includes(key)).length;return (caneMode||mobilityMode)&&!n&&key!==feat?'':QuickLink(name+'（'+n+'）',{...base,group:catGroup,body:bodyType,feat:key},key===feat);}).join('')+
 '</div><p class="muted">'+(activeLabel?'目前：'+esc(activeLabel)+'。':'')+(cat==='wheelchair'?'擺位支撐可出現在不同本體類型；配備依實際配置。':'只列已核對的功能；沒列入不代表產品沒有。')+'</p></nav>':'';
 const evidenceLinks=mobilityMode?'':'<div class="actions dm-evidence-menu" aria-label="規格查詢方式">'+
 QuickLink('全部款式',{cat,q,group:catGroup,body:bodyType,feat},!verified)+
 QuickLink('只看有原廠規格的款式',{cat,q,group:catGroup,body:bodyType,feat,evidence:'exact'},!!verified)+'</div>';
 const reset=(cat==='wheelchair'||caneMode||mobilityMode)&&(bodyType||feat||q||verified)?'<p><a class="line-link" href="'+esc(link({cat,group:catGroup,policy:''}))+'">清除條件，回到全部'+(caneMode?'拐杖':mobilityMode?'助行器與助步車':'手動輪椅')+'</a></p>':'';
 return mobilityPolicyMenu()+categories+wheelNav+caneNav+mobNav+featured+evidenceLinks+reset;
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
function pageFacts(k,p){const mob=k==='walker'&&DM.walkReview(p),cane=k==='walker'&&DM.caneReview(p);return GAP.facts(mob?DM.walkFields(p):cane?DM.comparisonFacts(k,p):DM.facts(k,p),p,k).map(([key,value])=>[key,key==='還沒查到'?String(value).replace(/[（(][^）)]*(?:查過|線上打不開|網路搜尋型號|讀不到原廠資料)[^）)]*[）)]/g,''):value]);}
const SUBROW=/^補助項目$/;
function specFacts(k,p){return pageFacts(k,p).filter(([key,v])=>!SUBROW.test(key)&&String((GAP.words||String)(String(v??''))).replace(/[\s。；，、]/g,''));}
function subSummary(k,p){const v=VDn(p);return GAP.summary(k,p,v);}
function VDn(p){return window.AT_VERIFY_DEC18?.note?.(p)||'請帶型號問輔具中心';}
function subRows(k,p,rows){const r=GAP.sub(p,rows,k).filter(([label])=>label!=='查過的地方');return GAP.bucket?.(k,p)?[['補助項目',subSummary(k,p)]].concat(r):r;}
function compareButton(id){
 return '<button type="button" data-dm-lookup aria-pressed="false" data-dm-add="'+esc(id)+'">加入比較</button>';
}
const brandOrder=(()=>{try{return new Intl.Collator('zh-Hant-TW').compare}catch{return (x,y)=>String(x).localeCompare(String(y))}})();
const subsidyIds=codeChoices?[...(codeChoices.ltc||[]),...(codeChoices.ltcAdd||[]),...(codeChoices.dis||[]),...(codeChoices.disAdd||[])].map(([id])=>id):[];
function subsidyRank(k,p){
 if(k==='power'){const x=PP.get(p);return x?.code==='14'?0:x?.code==='15'?1:2;}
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

const subsidyPicked=!!(policy||powerType||powerPart||smartCode);
function tiered(rows){return [0,1,2].flatMap(t=>brandSort(rows.filter(g=>pending(g.x.k,g.x.p)===t)));}
function subsidySort(rows){
 const groups=new Map();
 rows.map((x,i)=>({x,i,r:subsidyRank(x.k,x.p)*3+pending(x.k,x.p)})).forEach(g=>{if(!groups.has(g.r))groups.set(g.r,[]);groups.get(g.r).push(g);});
 return [...groups.keys()].sort((a,b)=>a-b).flatMap(r=>brandSort(groups.get(r))).map(({x})=>x);
}
const sortNote=q?'搜尋結果依型號相符的程度排列，不是推薦順序。':!subsidyPicked&&(powerMode||smartMode||subsidyIds.length)?'排序不是推薦，也不代表補助一定通過。各品牌輪流排（每輪依品牌名稱筆畫；其他品牌排完後，款數較多的品牌會連續出現），補助項目還要確認的款式排在已確認的後面，查不到補助資料的排在最後。選了上方的補助項目，會改成依項目分段。':(powerMode||smartMode||subsidyIds.length)?'列表依補助項目排列：'+(powerMode?'先身障基礎型（14），再進階型（15）':smartMode?'依長照輔具類別（EI）的順序':'先長照給付項目，再身障補助項目，順序和上方按鈕相同')+'；同一項目內各品牌輪流排（每輪依品牌名稱筆畫；其他品牌排完後，款數較多的品牌會連續出現）。選了補助項目時，只列出原廠資料寫明或可能符合這一項的款式，還要確認的排在後面；其他款式請按「清除補助項目條件」查看。排序不是推薦，也不代表補助一定通過。':'排序不是推薦。各品牌輪流排（每輪依品牌名稱筆畫；其他品牌排完後，款數較多的品牌會連續出現），補助項目還要確認的款式排在已確認的後面，查不到補助資料的排在最後。';
function list(){
 const found=candidates().filter(({k,p})=>!feat||DM.features(k,p).includes(feat));
 const results=q?found:subsidyPicked?subsidySort(found):tiered(found.map((x,i)=>({x,i}))).map(({x})=>x);
 const limit=Math.max(16,Math.min(1000,Number(get('limit'))||16));
 let body='<p role="status" id="dm-count" tabindex="-1">'+(q?'「'+esc(q)+'」找到 ':'共 ')+results.length+' 款'+(results.length>limit?'（顯示前 '+limit+' 款）':'')+'</p>';
 if(results.length>1)body+='<p class="muted">'+esc(sortNote)+'</p>';
 if(!results.length)return body+'<p>目前沒有符合這些條件的款式。'+(powerMode&&(powerType||powerPart)?'這個補助項目目前沒有原廠資料已確認的款式，可以看「還不能確定」的款式，或撥 089-232263 問臺東輔具中心。':(cat==='wheelchair'||caneMode||mobilityMode)?'請清除條件，或試別的功能。':feat?'可按「不限」看同類全部款式。':'試試少打幾個字，或換一個種類。')+'</p>';
 body+='<ul class="product-list">'+results.slice(0,limit).map(({k,p})=>{
  const c=k==='walker'&&DM.caneReview(p), m=k==='walker'&&DM.walkReview(p);
  const d=DM.facts(k,p).filter(x=>!/^尚未核對/.test(x[1]));
  const model=mdl(p)&&p.name.indexOf(mdl(p))<0?' · '+mdl(p):'';
  const t0=DM.listFact(k,p,feat)||d.find(x=>/載重/.test(x[0]))||d[0];

  const t=t0&&[t0[0],(v=>{const keep=String(v).split('；').filter(x=>!/^[^，、；：]{1,8}(?:待確認|還沒查到|還要確認|尚未核對|未列|未寫|未標示?)$/.test(x.trim()));return keep.length?keep.join('；'):v;})(t0[1])];
  const note0=p.portal8?(GAP.bucket?.(k,p)?'':GAP.summary(k,p,GAP.note(p,window.AT_VERIFY_DEC18?.note(p)||'只查到入口網登錄；型式依品名暫分，規格與補助項目還要確認'))):k==='scooter'?(SC.get(p).regOnly?'':scooterH==='fold'||scooterH==='separate'||scooterH==='battery'?SC.facts(p)[2][1]:scooterH==='turn'?SC.get(p).turn:SC.get(p).dim+'｜載重 '+SC.get(p).load+' 公斤'):k==='cushion'?U.facts(p)[1][1]:k==='mattress'?A.facts(p).slice(1,3).map(([key,v],i)=>i===0&&!v.startsWith('尚未')?'床墊 '+v+(/公分/.test((GAP.words||String)(String(v)))?'':' 公分'):v).join('｜'):k==='bed'?CBed.facts(p).slice(0,3).map(([key,v],i)=>i?v:String(v).split('；').filter(z=>z!==CBed.label(CBed.get(p))).join('；')).filter(Boolean).join('｜'):k==='smart'?p.publicDifference:k==='transfer'?[T.get(p).detail,T.get(p).size].filter(Boolean).join('；'):k==='hoist'?(H.get(p).flag==='pair'?'原廠明列配對｜':'')+H.get(p).detail:k==='bath'?B.useLabel(p)+'（'+B.useNote(p)+'）；'+(B.info(p).wheel==='none'?'無輪':'有輪')+'。'+(B.review(p)?.detail||''):k==='power'?(DM.hasSpecs(k,p)?(d[0]?.[1]||'看此款配置'):GAP.filled?.(p)?'已補查原廠規格，請看產品頁':'只查到同型號登錄，還沒查到規格'):m?((feat&&t)?t[0]+'：'+t[1]:m.note):c&&!feat?c.note:t?t[0]+'：'+t[1]:k==='wheelchair'&&DM.wheelReview(p)?.k!=='unknown'&&DM.wheelReview(p)?.note||cardFact(k,p);

  const note=(()=>{if(GAP.withdrawn?.(p))return '原廠同型號的完整規格請向廠商確認';let n=(GAP.words||String)(String(note0||''));

   n=n.replace(/[（(][^（）()0-9]{1,10}(?:還沒查到|未寫|未標示?|未列)[）)]/g,'');
   {const MISSX=/^[^，、；：]{1,10}(?:待確認|還沒查到|還要確認|尚未核對|未列|未寫|未標示?|未核實|未核到)。?$|^(?:原表|原廠規格表|原廠頁|原廠|此頁)?(?:未列|未核到|未找到|未查到|還沒查到)[^，、；：]{1,14}。?$|^[^：]{1,14}：$/,seen=new Set();
    n=n.replace(/[，,][^，,；｜。]{1,12}(?:還沒查到|未核實|未寫|未列|未標示?)(?=[。；｜]|$)/g,'');
    n=n.split('｜').map(seg=>seg.split('；').map(x=>x.trim()).filter(x=>{if(!x||MISSX.test(x)||/^[^；｜]{1,16}：(?:還沒查到|待確認|尚未核對|還要確認)(?:[（(][^）)]*[）)])?。?$/.test(x)||/^床墊尺寸不等於床體外徑。?$/.test(x))return false;const key=x.replace(/^[^：]{1,14}：/,'').replace(/[。\s]/g,'');if(seen.has(key))return false;seen.add(key);return true;}).join('；')).filter(Boolean).join('｜')||n;}if(n.length>70){const cut=n.slice(0,70);let c2=cut.replace(/[；，、｜][^；，、｜]*$/,'');if(c2.replace(/^[^：]{0,12}：/,'').length<20)c2=cut.slice(0,66);n=c2+'…';}if(/還沒查到規格/.test(n))return n;if(k==='smart'||k==='power'||k==='scooter'||(k==='bed'&&n)||/\d\s*(?:公分|公斤|吋|cm|kg|段|分鐘|公釐|mm)/.test(n))return n;const f=cardFact(k,p);if(f&&n&&(n.includes(f)||f.includes(n)))return n.length>=f.length?n:f;if(f&&n){const fv=f.replace(/^[^：]{1,20}：/,'').replace(/…$/,'').replace(/\s*公分$/,'').replace(/[。\s]/g,'');if(fv&&n.replace(/\s/g,'').includes(fv))return n;}return [n,f].filter(Boolean).join('｜');})();
  const map=(!policy||!(k==='bath'||k==='hoist'||k==='transfer'||k==='bed'||k==='mattress'||k==='cushion'||MP.options[k]))?'':(policy.startsWith('E')?'長照 ':'身障 ')+policy.replace(/^0/,'')+' 項目對照';
  const proof=GAP.withdrawn?.(p)?' · 完整規格還沒查到':(k==='scooter'||k==='power')?(DM.hasSpecs(k,p)||GAP.filled?.(p)?' · 有原廠規格':' · 只查到政府登錄'):m?(m.url||m.basis==='family'?' · 有原廠資料':m.basis==='photo'?'':DM.hasSpecs(k,p)?' · 有原廠規格':' · 原廠規格還沒查到'):DM.hasSpecs(k,p)?' · 有原廠規格':'';
  return '<li class="catalog-row"><a class="product-link" href="'+esc(itemHref(k,p))+'"><span class="muted">'+esc(brandOf(p)+model+proof)+'</span><strong>'+esc(dmName(p))+'</strong><span class="muted">'+esc([(k==='wheelchair'?DM.wheelTypeLabel(p):k==='bath'?'浴廁輔具':k==='hoist'?H.label(H.get(p)):k==='transfer'?T.label(T.get(p)):k==='bed'?CBed.label(CBed.get(p)):k==='mattress'?A.label(A.get(p)):k==='cushion'?U.label(U.get(p)):k==='scooter'?SC.label(SC.get(p)):m?DM.mobilityLabel(p):type(p)),note].map(x=>String(x||'')).filter((x,i,arr)=>x&&!/^型式(待核對|還要確認)$/.test(x)&&!(i===0&&arr[1]&&String(arr[1]).split(/[｜；]/).some(seg=>seg.trim().startsWith(x)))).join('｜'))+(p.govOnly?'｜舊資料':'')+'</span>'+(map?'<span class="muted">'+esc(map)+'</span>':'')+(GAP.bucket?.(k,p)?'<span class="muted">補助：'+esc((GAP.words||String)(subSummary(k,p)).replace(/^已確認：/,'已確認 '))+'</span>':'')+(k==='smart'?'<span class="muted">'+esc([S.classify(p),S.official(p)].filter(Boolean).join('｜'))+'</span>':'')+(k==='power'&&powerLabel(k,p)?'<span class="muted">'+esc(powerLabel(k,p))+'</span>':'')+(k==='wheelchair'&&DM.wheelAddLabel(p)?'<span class="muted">附加功能：'+esc(DM.wheelAddLabel(p))+'</span>':'')+'</a>'+compareButton(p.id)+'</li>';
 }).join('')+'</ul>';
 if(results.length>limit)body+='<p><a class="action" href="'+esc(link({cat,q,group:catGroup,body:bodyType,feat,evidence:verified,...powerParams(),limit:limit+16}))+'">再看 '+Math.min(results.length-limit,16)+' 款</a></p>';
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
 const {brand,gov,other}=sourceGroups(k,p);
 return sourceMarkup(k,p,brand,gov,other);
}

const NOTMAKER=/(^|\.)(wheelchair\.com\.tw|gothe\.tw|ezcare2525\.com\.tw|shopify\.com|fliphtml5\.com|yaozh\.com|neww\.tw|amazonaws\.com|line\.me|medicalexpo\.com|webnode\.tw|webnode\.page|just4u\.tw|ez66\.com\.tw|ez66\.com|momoshop\.com\.tw|pchome\.com\.tw|shopee\.tw|rakuten\.com\.tw)$|^shop\.(?!mayo-care\.)/;
function sourceGroups(k,p){
 const mobility=k==='walker'&&DM.walkReview(p),review=k==='wheelchair'&&DM.wheelReview(p),sourceType=k==='wheelchair'&&DM.typeSource(p);
 const raw=(mobility?[]:DM.sources(k,p)).filter(x=>x.url!==review?.replaceUrl);
 if(GAP.foreign?.(p)){const direct=GAP.foreignLinks(p);raw.unshift(...direct);}
 if(GAP.roleLinks)raw.unshift(...GAP.roleLinks(p));
 if(mobility?.url)raw.unshift({label:mobility.label,url:mobility.url});
 if(mobility?.second)raw.push({label:mobility.second[1],url:mobility.second[0]});
 if(sourceType&&!raw.some(x=>x.url===sourceType))raw.unshift({label:'看原廠同型號產品頁',url:sourceType});
 if(review?.url&&!raw.some(x=>x.url===review.url))raw.push({label:review.source,url:review.url});
 if(review?.secondUrl)raw.push({label:'看獲獎作品的功能與照片',url:review.secondUrl});
 const known=new Set(),brand=[],gov=[],other=[];
 raw.forEach(({label,url})=>{
  let u;
  try {u=new URL(url);} catch {return;}
  if(u.protocol!=='https:'||known.has(u.href)||NOTMAKER.test(u.hostname)||/(^|\.)((?:pshc|hymedical|ourobligation)\.com\.tw)$/.test(u.hostname))return;
  known.add(u.href);
  const a={url,label};const role=GAP.sourceRole?.(url)||"";
  if(role==='uncertain')return;
  if((p.id.includes('GM-10S1')||p.id.includes('MW-113'))&&u.hostname==='newrepat.sfaa.gov.tw')return;
  if(role==='agent'){a.label='看代理商／供應資料（非原廠規格證明）';other.push(a);return;}
  if(role==='manufacturer_reference'){a.label=label+'（系列或相關說明，非同款完整規格證明）';other.push(a);return;}
  if(role==='manufacturer_partial'){a.label=label+'（版本與規格須確認）';brand.push(a);return;}
  if(role==='reference'){a.label='看相關資料（非本款規格證明）';other.push(a);return;}
  if(u.hostname==='newrepat.sfaa.gov.tw'){

   a.label=k==='smart'&&!p.registry?'看衛福部入口網的產品／系列資料':/^\/home\/pavs\/product\/detail\//.test(u.pathname)?'看衛福部輔具資源入口網的同型號資料':'看衛福部輔具資源入口網';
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
 return {brand,gov,other};
}
function sourceMarkup(k,p,brand,gov,other){
 const aLink=a=>'<a class="line-link" href="'+esc(a.url)+'">'+esc(a.label)+'</a>';
 if(!brand.length&&!gov.length&&!other.length)return '<p class="muted">本站還沒有這個型號的原廠或政府登錄連結。本型錄不列價格，價格與規格請洽廠商。</p>';
 const primary=[brand.find(a=>a.label==='看原廠產品頁')||brand[0],gov[0]].filter(Boolean);
 const secondary=[...brand,...gov,...other].filter(a=>!primary.includes(a));
 return '<section class="product-source" aria-labelledby="dm-source-heading"><h2 id="dm-source-heading">產品資料來源</h2>'+
 (primary.length?'<div class="source-links">'+primary.map(aLink).join('')+'</div>':'')+
 (secondary.length?(primary.length?'<details><summary>看其他來源與型錄</summary><div class="source-links">'+secondary.map(aLink).join('')+'</div></details>':'<div class="source-links">'+secondary.map(aLink).join('')+'</div>'):'')+
 '<p class="muted price-note">'+(brand.some(a=>/原廠/.test(a.label))?'本型錄不列價格，價格請見原廠網站或洽廠商。':'本型錄不列價格，價格請洽廠商。')+'</p>'+(gov.length?'<p class="muted">政府登錄是查資料，不是個人補助核定。</p>':'<p class="muted">本站還沒連到這個型號在衛福部的產品登錄，不代表沒有登錄。可到<a href="https://newrepat.sfaa.gov.tw/">衛福部輔具資源入口網</a>用型號自己查。</p>')+'</section>';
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
 (lbl=>/待核對|還要確認|待確認/.test(lbl)?'':'<p class="light-label">'+esc(lbl)+'</p>')(mobility?DM.mobilityLabel(p):k==='mattress'?A.label(A.get(p)):k==='cushion'?U.label(U.get(p)):k==='scooter'?SC.label(SC.get(p)):type(p))+'<h1>'+esc(dmName(p))+'</h1><p class="muted">'+esc(brandOf(p))+(mdl(p)?'　／　型號 '+esc(mdl(p)):(p.model?'　／　型號 請向廠商確認':''))+'</p>'+
 '<div class="dm-product-actions"><button type="button" data-dm-share="product">分享這款</button>'+compareButton(p.id)+'</div>'+askCard+
 sourceLinks(k,p)+
 '<nav class="product-jump" aria-label="這款輔具的常用操作"><a class="line-link" href="#stores-heading">在臺東可以問誰？</a><a class="line-link" href="#'+({wheelchair:'dm-subsidy',power:'dm-power-subsidy',walker:'dm-cane-subsidy',bath:'dm-bath-subsidy',hoist:'dm-hoist-subsidy',transfer:'transfer-subsidy',smart:'smart-subsidy',bed:'bed-subsidy',mattress:'air-subsidy',cushion:'cushion-subsidy',scooter:'scooter-subsidy'}[k])+'">看兩套補助對照</a></nav>'+
 (k==='wheelchair'?infoList([['產品型式',DM.wheelTypeLabel(p)]]):cane?infoList([['產品型式',DM.caneKinds.find(([key])=>key===cane.type)[1]]]):mobility?infoList([['產品型式',DM.mobilityLabel(p)]]):'')+
 (cane&&!GAP.withdrawn?.(p)?'<div class="callout"><p><strong>型式怎麼判斷</strong>：'+esc(cane.note)+'</p><p class="muted">'+esc(cane.basis)+'</p><a class="line-link" href="'+esc(cane.source)+'">'+esc(cane.sourceLabel)+'</a></div>':'')+
 (review&&!GAP.withdrawn?.(p)?'<div class="callout"><p><strong>型式怎麼判斷</strong>：'+esc(review.note)+'</p></div>':'')+
 (review?.notice?'<div class="callout"><p><strong>食藥署回收警訊：</strong>僅涉及公告批號 '+esc(review.notice.lot)+'，請核對實品批號。</p><a class="line-link" href="'+esc(review.notice.url)+'">看食藥署公告</a></div>':'')+
 (mobility&&!GAP.withdrawn?.(p)?'<div class="callout"><p><strong>'+(mobility.basis==='photo'?'型式怎麼判斷（依照片）':mobility.basis==='family'?'原廠型式與版本':'型式與原廠資料')+'</strong>：'+esc(mobility.note)+'</p>'+
 (mobility.url?'':'<p class="muted">尚未核對到原廠同型號頁；不以經銷商或相似款代替。</p>')+'</div>':'')+
 (k==='power'&&!GAP.withdrawn?.(p)&&DM.powerAudit(p)?.comment&&!(DM.powerAudit(p).kind==='registry'&&GAP.filled?.(p))?'<p class="muted">'+esc(DM.powerAudit(p).comment)+'</p>':'')+
 (bath&&!GAP.withdrawn?.(p)?'<p class="muted">'+esc(B.useNote(p))+'</p>':'')+
 (bath&&B.info(p).wheel==='wheeled'?'<p class="callout">'+B.condition+'</p>':'')+
 safety+alerts.map(t=>'<p class="callout">'+esc(t)+'</p>').join('')+infoList(specFacts(k,p))+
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
 '<a class="line-link" href="'+esc(S.rules)+'">看長照智慧科技輔具給付基準</a>　<a class="line-link" href="'+esc(SR.urls.disRule)+'">看身障輔具補助基準</a></section>':'')+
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
 calcLink+
 dealers(k,p)+
 '<p class="muted">型號與規格供查詢，不代替個別評估。缺欄不表示產品沒有這項功能。</p>';
}

function powerLabel(k,p){if(!PP.get(p))return '';return GAP.bucket?.(k,p)==='confirmed'?PP.label(p):'原廠標示 '+PP.label(p)+'，還要確認';}
function comparison(){
 const [a,b]=pair;
 const anyMobility=pair.some(({k,p})=>k==='walker'&&DM.walkReview(p));
 const SUBKEY=/長照|身障|補助|兩用款|原廠自己的標示/;
 const ALIAS={'配備與調整':'配置與調整','椅背／座姿調整':'配置與調整','椅背':'配置與調整','產品型式':'型式','車身／收合寬度':'整車寬／收折','車寬／收合寬':'整車寬／收折','承重':'最大載重','使用者承重':'最大載重'};
 const rowsOf=({k,p})=>{const r=specFacts(k,p).filter(([key])=>!SUBKEY.test(key));const has=new Set(r.map(([key])=>key));return r.map(([key,v])=>[ALIAS[key]&&!has.has(ALIAS[key])?ALIAS[key]:key,v]);};
 const map=pair.map(x=>new Map(rowsOf(x)));
 const titles=pair.map(({p})=>esc(dmName(p)));
 const keys=[...new Set(pair.flatMap(x=>rowsOf(x).map(([key])=>key)))].filter(key=>key!=='還沒查到'&&key!=='規格出處').concat(['還沒查到','規格出處']);
 const missing=v=>!v||/^尚未核對/.test(v);
 const emptyKeys=keys.filter(key=>key!=='還沒查到'&&key!=='規格出處'&&map.every(m=>missing(m.get(key))));
 const shownKeys0=keys.filter(key=>!((key==='還沒查到'||key==='規格出處')&&map.every(m=>!m.get(key))));
 const shownKeys=shownKeys0.filter(key=>!emptyKeys.includes(key));
 const VD=window.AT_VERIFY_DEC18;

 const cmpCell=(m,key)=>{const v=m.get(key);if(v)return v;if(key==='還沒查到')return '沒有缺的欄位';if(key==='規格出處')return '—';
  const others=[...m.entries()].filter(([k2,v2])=>k2!==key&&k2!=='還沒查到'&&k2!=='規格出處'&&k2!=='仍需確認'&&!k2.startsWith('國際原廠規格摘要')&&v2);
  const pick=re=>{for(const [k2,v2] of others){const x=String(v2).match(re);if(x)return (GAP.words?GAP.words(String((x[1]||x[0]).trim())):(x[1]||x[0]).trim())+'（寫在「'+k2+'」）';}return '';};
  {const miss=String(m.get('還沒查到')||'');if(miss&&key.split(/[／、]/).some(t=>t&&miss.includes(t)))return '還沒查到';}
  const tries=[];
  if(/承重|荷重|載重|耐重/.test(key))tries.push(/(?:承重|荷重|載重|耐重|體重)[^；。，]{0,10}?(\d+(?:\.\d+)?\s*(?:公斤|kg|KG|Kg))/);
  if(/座高/.test(key))tries.push(/座(?:面)?高[^；。]{0,24}?(?:公分|cm)/);
  if(/外徑|床體|長寬/.test(key))tries.push(/床身\s*L\s*\d+(?:\.\d+)?\s*[×xX]\s*W\s*\d+(?:\.\d+)?\s*(?:公分|cm)/);if(/外徑|床體|長寬/.test(key))tries.push(/長\s*\d+(?:\.\d+)?\s*[×xX]\s*寬\s*\d+(?:\.\d+)?(?:\s*[×xX]\s*高\s*\d+(?:\.\d+)?(?:\s*[～~–\-]\s*\d+(?:\.\d+)?)?)?\s*(?:公分|cm)/);
  if(/床面高|高度/.test(key))tries.push(/高\s*(\d+(?:\.\d+)?\s*[～~–\-]\s*\d+(?:\.\d+)?\s*(?:公分|cm))/);
  if(/座寬/.test(key))tries.push(/座(?:面)?寬[^；。]{0,24}?(?:公分|cm|吋)/);
  if(/整車寬|車身|車寬/.test(key))tries.push(/(?:整車|車身|車)寬[^；。]{0,20}?(?:公分|cm)/);
  if(/調整|功能/.test(key))tries.push(/(?:床面升降|(?:背部|腳部|腿部)(?:上[昇升])?\s*[（(]?\d+(?:–\d+)?°[）)]?)(?:[、，；]\s*(?:床面升降|(?:背部|腳部|腿部)(?:上[昇升])?\s*[（(]?\d+(?:–\d+)?°[）)]?|床身高低|升降行程\s*\d+\s*(?:cm|公分)))*/);
  if(/尺寸/.test(key))tries.push(/\d+(?:\.\d+)?\s*[×xX]\s*\d+(?:\.\d+)?(?:\s*[×xX]\s*\d+(?:\.\d+)?)?(?:／\d+(?:\.\d+)?\s*[×xX]\s*\d+(?:\.\d+)?(?:\s*[×xX]\s*\d+(?:\.\d+)?)?)*\s*(?:公分|cm)/);
  if(/吊帶/.test(key))tries.push(/[^；。，]{0,12}吊帶[^；。，]{0,16}/);
  for(const re of tries){const r=pick(re);if(r)return r;}
  {const miss=String(m.get('還沒查到')||'');if(miss&&key.split(/[／、]/).some(t=>t&&miss.includes(t)))return '還沒查到';}
  return '—';};
 const dash=shownKeys.some(key=>key!=='還沒查到'&&key!=='規格出處'&&map.some(m=>cmpCell(m,key)==='—'));
 const compareCaption=a.k==='power'?'同項規格並排看。迴轉半徑、原地迴轉寬度與轉彎直徑是不同量法，不直接判定誰更好轉。':a.k==='scooter'?SC.noteBase:a.k==='cushion'?U.noteBase:a.k==='mattress'?'分開比床墊外徑、氣囊、承重、幫浦和停電支撐。尺寸、保固與功能只適用於來源所列的配置。':a.k==='bed'?'比床體外徑、床面高度和床底淨空。請分清輪組、床墊、護欄及選配；沒寫淨空不代表可以放進移位機。':a.k==='smart'?'比較功能、通知對象及限制；國家平台有登錄，不代表臺東可租。':a.k==='transfer'?'分開比較原廠用途、尺寸及配備。坐式旋轉墊不可當站式轉盤；套組部件不合計規格。':a.k==='hoist'?'承重分開看，不可拿單一零件的標示當整組承重。比較不是吊帶相容證明。':a.k==='bath'?'分開比用途、輪鎖和骨盆帶。不能只看有輪就認定符合身障 169。':'同項規格並排看；版本與量法不同時，請看來源。';
 const compareRows=[['補助項目',pair.map(({k,p})=>esc(subSummary(k,p)))],...shownKeys.map(key=>[esc(key),map.map(m=>esc(cmpCell(m,key)))])];
 const desktopCompare='<table class="compare"><caption>'+compareCaption+'</caption><thead><tr><th scope="col">規格</th><th scope="col">'+titles[0]+'</th><th scope="col">'+titles[1]+'</th></tr></thead><tbody>'+
  compareRows.map(([title,cells])=>'<tr><th scope="row">'+title+'</th>'+cells.map(value=>'<td>'+value+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
 const mobileCompare='<div class="compare-mobile" role="region" aria-label="逐項比較"><p class="compare-caption">'+compareCaption.replace('同項規格並排看','同項規格逐項看')+'</p>'+compareRows.map(([title,cells])=>
  '<div class="compare-field"><h2>'+title+'</h2><dl>'+cells.map((value,i)=>'<div><dt>'+titles[i]+'</dt><dd>'+value+'</dd></div>').join('')+'</dl></div>').join('')+'</div>';
 return '<a class="back" href="'+esc(returnTo(a.k))+'">返回產品列表</a><h1>比較 '+esc(DM.names[a.k])+'</h1>'+
  (pickCount>2?'<p class="callout">一次只能比兩款。網址裡選了 '+pickCount+' 款，這裡只比前兩款；其他款請回列表另外比較。</p>':'')+
  desktopCompare+mobileCompare+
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
 const keepGroup=caneMode||mobilityMode, skip=new Set(['cat','q','limit','item','pick','from'].concat(keepGroup?['group']:[]));
 const n=[...new URLSearchParams(location.search).entries()].filter(([k,v])=>v&&!skip.has(k)).length;
 return '<details class="dm-filter"><summary>篩選'+(n?'（已選 '+n+' 項）':'')+'</summary><div class="dm-filter-body">'+filter()+'<button type="button" class="dm-filter-done" data-dm-filter-done="1">收起篩選，看款式</button></div></details>'+(n?'<p class="dm-filter-row"><a class="line-link" href="'+esc(link({cat,group:keepGroup?catGroup:''}))+'">清除全部條件</a></p>':'');
}
const content=validPair?comparison():chosen?product(chosen.k,chosen.p):cat?'<a class="back" href="dm.html">返回種類</a><div class="dm-cat-top"><h1>'+(caneMode?'拐杖':mobilityMode?DM.mobilityGroup:DM.names[cat])+'</h1><p><a class="line-link" href="#category-next">'+(powerMode||scooterMode?'查身障補助和長照給付':smartMode?'想找臺東可用的智慧輔具？先問服務範圍':'看臺東補助與詢問方式')+'</a></p></div>'+searchForm()+filterPanel()+list()+SR.markup(cat,'category',centerContext()):'<h1>查輔具產品</h1>'+(q?searchForm()+list()+'<p><a class="line-link" href="index.html#legacy-categories">查舊版型錄與較早收錄的型號</a></p>'+directory():directory()+'<h2>我知道品牌或型號</h2>'+searchForm());
root.innerHTML=(GAP.clean||String)(content)+'<div id="dm-status" role="status"></div>'+(validPair?(GAP.clean||String)(SR.markup(pair[0].k,'compare')):'')+(validPair?'':'<div class="tray" id="dm-tray" hidden><span id="dm-selected"></span><span id="dm-selected-names" style="flex-basis:100%;overflow-wrap:anywhere"></span><div class="actions"><a class="action primary" id="dm-compare" hidden>查看比較</a><button id="dm-clear" type="button">清除選取</button></div></div>');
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
  const g=sourceGroups(k,p),ok=a=>(GAP.isBrand?GAP.isBrand(a.url):!/medicalexpo/.test(a.url)),src=g.brand.find(a=>a.label==='看原廠產品頁'&&ok(a))||g.brand.find(a=>/原廠/.test(a.label)&&ok(a));
  if(src)parts.push('原廠資料：'+src.url);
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
  const id=btn.dataset.dmAdd,k=byId.get(id).k;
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
