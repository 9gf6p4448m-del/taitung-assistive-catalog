(function(root){
 'use strict';
 const manifest=root.AT_LEGACY_ROUTE_MAP;
 if(!manifest)return; // static index is also fail-closed.
 const names={wheelchair:'手動輪椅',power:'電動輪椅',walker:'拐杖／助行器',bath:'沐浴椅／便盆椅',transfer:'人力移位輔具',hoist:'移位機／吊帶',smart:'智慧科技輔具',bed:'居家照顧床',mattress:'氣墊床',cushion:'輪椅坐墊',scooter:'電動代步車'};
 const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const validCat=k=>has(names,k);
 const canonical=id=>has(manifest.aliases,id)?manifest.aliases[id]:id;
 function productRoute(id){
  const target=canonical(id),record=has(manifest.routes,target)?manifest.routes[target]:null;
  if(!record)return null;
  return {id:target,cat:record[0],kind:record[1]};
 }
 const qs=params=>new URLSearchParams(params).toString();
 const dmLink=(cat,id,q)=>'dm.html?'+qs([...(cat?[['cat',cat]]:[]),...(id?[['item',id]]:[]),...(q?[['q',q]]:[])]);
 const oldLink=(cat,id)=>'index.html?'+qs([...(validCat(cat)?[['cat',cat]]:[]),['item',id]]);
 function productLink(cat,id){
  const p=productRoute(id);
  return p&&p.kind!=='excluded'?dmLink(p.cat,p.id):oldLink(validCat(cat)?cat:(p&&p.cat)||'',id);
 }
 function route(search,hash){
  const p=new URLSearchParams(search),id=p.get('item'),cat=p.get('cat')||'',q=p.get('q')||'';
  if(id){
   const exact=productRoute(id);
   if(exact&&exact.kind!=='excluded')return {kind:'redirect',href:dmLink(exact.cat,exact.id),reason:'exact-current-or-known-alias'};
   return {kind:exact?'excluded':'archive',cat:exact?exact.cat:cat,id};
  }
  const oldOptions=[...p.keys()].filter(k=>!['cat','q','view'].includes(k));
  if(oldOptions.length||cat&&!validCat(cat))return {kind:'filter',cat,q};
  if(p.get('view')==='categories'||/^#(?:category-picker|dm-model-home-heading|legacy-categories|cat-tabs)$/.test(hash))return {kind:'home',openArchive:/^#(?:legacy-categories|cat-tabs)$/.test(hash)};
  if(cat==='wheelchair')return {kind:'filter',cat,q}; // old route combined manual and power. Never silently narrow.
  if(cat||q)return {kind:'redirect',href:dmLink(cat,'',q),reason:'modern-category-or-search'};
  if(/^#(?:results|filter-panel|guide|step-type|shops|compare-sec)$/.test(hash))return {kind:'filter',cat:''};
  return {kind:'home'};
 }
 root.AT_LEGACY_SAFE={route,productRoute,productLink};
 if(typeof document==='undefined'||!document.body||typeof location==='undefined')return;
 const $=id=>document.getElementById(id);
 const node=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
 const link=(label,href,cls)=>{const a=node('a',label,cls);a.href=href;return a;};
 const show=(el,on)=>{if(el)el.hidden=!on;};
 const plan=route(location.search,location.hash);
 if(plan.kind==='redirect'){location.replace(plan.href);return;}
 const C=root.AT_CATEGORIES||{}, L=root.AT_CATALOG_LOOKUP;
 const legacyItems=Object.entries(C).flatMap(([k,v])=>v.items.map(x=>({cat:k,p:x})));
 const findOld=id=>legacyItems.find(x=>x.p.id===id);
 const archive=$('catalog-archive-warning'), body=$('catalog-archive-message'), heading=$('catalog-archive-title');
 const desc=(t)=>body.appendChild(node('p',t));
 const actions=node('div','','archive-actions');
 function action(t,href){if(!actions.parentNode)body.appendChild(actions);actions.appendChild(link(t,href,'btn-inline'));}
 function currentActions(cat){
  if(cat==='wheelchair'){
   action('看新版手動輪椅',dmLink('wheelchair'));action('看新版電動輪椅',dmLink('power'));
  }else if(validCat(cat))action('看新版'+names[cat],dmLink(cat));
  action('回首頁選輔具', 'index.html#category-picker');
  action('查舊版品名或型號','index.html#legacy-categories');
 }
 if(plan.kind!=='home'){
  show(archive,true);
  ['category-picker','dm-model-home','legacy-categories','saved-sec','taitung-next','subsidy-sec'].forEach(id=>show($(id),false));
  show(document.querySelector('.home-ask'),false);
  show(document.querySelector('.quick-nav'),false);
  // For an old detail record, keep only historical identity. Never publish old specs, sources, subsidy statements or comparison controls.
  if(plan.kind==='filter'){
   heading.textContent='舊版篩選已停用';
   desc('這個連結原本使用舊版類別或篩選條件。新舊分類不同，不能直接套用舊補助或功能條件，請在新版重新選擇。');
   if(plan.q)action('用原本的搜尋字查新版',dmLink('','',plan.q.slice(0,120)));
  }else{
   const old=findOld(plan.id),record=productRoute(plan.id);
   heading.textContent=plan.kind==='excluded'?'已從公開清單排除的舊紀錄':old?'舊版型號留存':'無法對應這個舊網址';
   if(old||record){
    const parts=(record?.id||old.p.id).split('::'),p=old?.p;
    body.appendChild(node('h3',p?.name||parts.slice(1).join('::')));
    desc('舊資料名稱：'+(p?.brand||parts[0])+(p?.model?'｜型號 '+p.model:''));
    if(plan.kind==='excluded'){desc('此筆已排除於新版產品查詢及比較，不作為公開補助型錄選項。');desc(plan.cat==='bath'?'此款無背靠，不符合現行沐浴椅或便盆椅補助的背靠規格。':'此款是臥姿短版滑墊，長度不符合所列臥姿移位滑墊補助規格。');}
    else desc('這筆身分資料僅供辨認較早收錄的產品；目前型錄沒有可確認的同一款。');
   }else desc('沒有找到相同型號的目前產品或留存紀錄。請核對產品標籤，本站不以相近型號替代。');
   desc('舊規格、補助分類、供應與使用安全均未重新核實；不在此頁列示，也不代表能申請補助。請向輔具中心或原廠確認。');
  }
  action('撥 089-232263 問臺東輔具中心','tel:089232263');
  currentActions(plan.cat);
  document.title=heading.textContent+'｜臺東輔具電子型錄';
  $('page-h1').textContent='臺東輔具電子型錄｜歷史網址';
  $('footer-note').textContent='歷史網址不提供現行規格或補助判斷。';
  heading.tabIndex=-1;heading.focus({preventScroll:true});
  return;
 }
 $('footer-note').textContent='以新版型錄查可比較的產品資料；歷史型號只供辨認，不代表補助核定或臺東現貨。';
 if(plan.openArchive){$('legacy-categories').open=true;}
 const tabs=$('cat-tabs');
 tabs.replaceChildren(node('p','新版種類已整合在首頁。舊資料只保留型號查詢，不使用舊版補助篩選或比較。'));
 tabs.appendChild(link('回首頁分類','#category-picker','btn-inline'));
 if(L){
  const index=L.makeIndex(C,{...names,wheelchair:'舊版輪椅（手動／電動）'}).filter(x=>productRoute(x.id)?.kind!=='excluded');
  const form=$('catalog-lookup-form'),input=$('catalog-keyword'),results=$('catalog-lookup-results'),status=$('catalog-lookup-status'),list=$('catalog-lookup-list'),more=$('catalog-lookup-more'),clear=$('catalog-lookup-clear');
  let matches=[],limit=8;
  function draw(){
   list.replaceChildren();
   for(const x of matches.slice(0,limit)){
    const p=productRoute(x.id),li=node('li'),a=link('',productLink(x.catKey,x.id),'catalog-result-link');
    a.appendChild(node('strong',x.name));
    a.appendChild(node('span',[x.brand,x.model&&x.name.indexOf(x.model)<0?'型號 '+x.model:'',p?(p.kind==='historical'?'新版保留的歷史型號':'看新版同型號'):'只保留舊版身分資料'].filter(Boolean).join(' · '),'catalog-result-meta'));
    li.appendChild(a);list.appendChild(li);
   }
   more.hidden=matches.length<=limit;more.textContent='再看 '+Math.min(8,Math.max(0,matches.length-limit))+' 筆';
  }
  form.addEventListener('submit',e=>{
   e.preventDefault();limit=8;const q=input.value.trim();
   matches=L.search(index,q);results.hidden=false;clear.hidden=!q;
   status.textContent=q.length<2?'請輸入至少兩個字或字元。':matches.length?'找到 '+matches.length+' 筆型號。新版資料與只留存的歷史身分已分開標示。':'找不到可供辨認的舊版型號。請改查新版或聯絡輔具中心。';
   draw();status.focus();
  });
  more.addEventListener('click',()=>{const prev=limit;limit+=8;draw();list.children[prev]?.querySelector('a')?.focus();});
  clear.addEventListener('click',()=>{input.value='';matches=[];limit=8;draw();results.hidden=clear.hidden=true;input.focus();});
  document.querySelectorAll('[data-catalog-example]').forEach(b=>b.addEventListener('click',()=>{input.value=b.textContent.trim();form.requestSubmit();}));
 }
 // Do not expose old stored specs/eligibility or change saved records. Each ID remains accessible.
 function store(key){try{const v=JSON.parse(localStorage.getItem(key));return Array.isArray(v)?v:[];}catch{return [];}}
 const stored=store('at_saved_v1'),fallback=stored.length?[]:store('wheelchair_saved_v1');
 const ids=[...new Set([...stored.map(x=>x&&x.id),...fallback].filter(x=>typeof x==='string'&&x))];
 $('saved-count').textContent=ids.length;$('nav-saved-n').textContent=ids.length;
 const saved=$('saved-list');
 for(const id of ids){
  const exact=productRoute(id),old=findOld(id),rec=exact||old;
  const label=old?.p.name||(exact?exact.id.split('::').slice(1).join('::'):'已收藏的舊網址');
  const row=node('p');row.appendChild(link(label,productLink(exact?.cat||old?.cat||'',id),'btn-inline'));
  row.appendChild(node('span',exact&&exact.kind!=='excluded'?' 查新版資料':' 僅辨認舊紀錄','sub'));
  saved.appendChild(row);
 }
})(window);
