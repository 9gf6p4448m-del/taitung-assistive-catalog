(function(){
  // Presentation and public source supplements only; the 496 catalog records and IDs stay intact.
  var qp=AT_QUICK_PICK,prevOptions=qp.options,prevMatch=qp.matches,prevNote=qp.note;
  var byId={};Object.keys(AT_CATEGORIES).forEach(function(k){AT_CATEGORIES[k].items.forEach(function(p){byId[p.id]=k;});});
  var foldId='建迪::HS-268 電動摺疊式4輪代步車';
  var proofs={};
  proofs[foldId]={label:'建迪原廠：HS-268摺疊規格',url:'https://www.chienti.com.tw/webls-zh-tw/product-HS-268%28%E6%89%8B%29-HS-268%28%E6%89%8B%29.html',text:'原廠同號頁明列電動摺疊；不是只因中型名稱推定。'};
  AT_CATEGORIES.mattress.items.forEach(function(p){
    if(/TS[-－]?10V/i.test(p.name))proofs[p.id]={label:'淳碩原廠：TS-10V規格',url:'https://www.medical-truesource.com/zh-hant/product/ts-10v-2/',text:'原廠同號頁列交替充氣。'};
    if(/Optima Turn/i.test(p.name))proofs[p.id]={label:'雃博原廠：Optima Turn使用手冊v1.1',url:'https://tw.wellell.com/storage/media/tw/products/Support_Surfaces/Optima_Turn/856002-5000_v1.1_%E8%AA%AA%E6%98%8E%E6%9B%B8%20Optima%20Turn%20%E7%BF%BB%E8%BA%AB%E5%BA%8A.pdf',text:'舊版同名手冊列二管交替與翻身模式；不套用新版產品頁的升級功能。'};
  });
  if(window.AT_SCOOTER_MEASURES)Object.keys(AT_SCOOTER_MEASURES.items).forEach(function(id){var m=AT_SCOOTER_MEASURES.items[id];proofs[id]={label:'品牌尺寸與配置來源',url:m.url,text:AT_SCOOTER_MEASURES.lines({id:id}).join('；')};});
  function restricted(p){return !!((AT_CATALOG_EVIDENCE.get(p)||{}).restricted);}
  function functions(p){
    if(restricted(p))return [];
    var text=(p.dispFeats||[]).join(' '),a=[];
    if(/交替/.test(text)||/TS[-－]?10V|Optima Turn/i.test(p.name))a.push('mattress-alternating');
    if(/翻身/.test(text)||/Optima Turn/i.test(p.name))a.push('mattress-turn');
    return a;
  }
  var mattress=[{k:'mattress-alternating',t:'資料列有交替充氣',d:'氣管輪流充氣、洩氣；週期與設定依型號確認。'},{k:'mattress-turn',t:'資料列有翻身輔助',d:'含翻身相關模式；限制與照護安排須另確認。'},{k:'mattress-unknown',t:'運作方式待確認',d:'未核實前不從A／B款別推定功能。'}];
  var scooter=[{k:'大型四輪代步車',t:'大型四輪',d:'既有名稱列為大型四輪；請另量實際尺寸。'},{k:'scooter-medium',t:'名稱列為中型',d:'中型不是可摺疊的意思，收合方式另外看。'},{k:'scooter-size-unknown',t:'尺寸分類待確認',d:'含摺疊款及未標尺寸分類，須逐款核對長寬。'}];
  qp.options=function(c,legacy){var list=c.key==='mattress'?mattress:c.key==='scooter'?scooter:null;return list?(legacy?list.concat(prevOptions(c,true)):list):prevOptions(c,legacy);};
  qp.matches=function(c,p,k){
    if(c.key==='mattress'&&/^mattress-/.test(k)){var fs=functions(p);return k==='mattress-unknown'?!fs.length:fs.indexOf(k)>=0;}
    if(c.key==='scooter'&&k==='scooter-medium')return p.type==='中型代步車'||(p.type==='中型／摺疊代步車'&&p.id!==foldId);
    if(c.key==='scooter'&&k==='scooter-size-unknown')return p.type==='其他／未標示車身尺寸'||p.id===foldId;
    return prevMatch(c,p,k);
  };
  qp.note=function(c){
    if(c.key==='mattress')return '依既有產品資料明列功能整理，不從A／B款別推定。兩種功能可能重疊，「全部」每款只計一次；資料未明不等於沒有功能，也不是個人選用建議。A／B來源標示保留在卡片詳細資料及舊連結。';
    if(c.key==='scooter')return '尺寸分類與摺疊功能分開看；僅原廠明列的同號款式列為可摺疊，未核實的不當作不能摺。請核對實際尺寸、重量及運送方式。';
    return prevNote(c);
  };
  AT_CATEGORIES.scooter.humanFilterLabels=true;AT_CATEGORIES.mattress.humanFilterLabels=true;
  qp.labels.scooter['中型／摺疊代步車']=['舊分類：中型／摺疊混合','這是舊連結，不代表每款都可摺疊；可回上方「全部」分開看尺寸及摺疊。'];
  function type(p){
    var cat=byId[p.id],c=AT_CATEGORIES[cat];
    if(p.id==='康揚::元氣站 (SME) 站立式')return '手動推行／電動站立輪椅';
    if(cat==='mattress')return '氣墊床';
    if(cat==='scooter')return p.id===foldId?'電動摺疊代步車':p.type==='中型／摺疊代步車'?'名稱列為中型代步車':(qp.labels.scooter[p.type]||[p.type])[0];
    if(cat==='bath')return p.type==='純便盆椅'?'便盆椅（如廁用）':p.type==='便盆／沐浴兩用'?'洗澡、如廁兩用':p.type;
    return (qp.labels[cat]&&qp.labels[cat][p.type]||[p.type])[0];
  }
  var checks={
    wheelchair:'先確認坐姿、尺寸、門寬與誰操作，再由專業人員協助選用。',
    scooter:'先確認操控能力、路面、轉彎與充電空間；可摺疊不代表能自行搬運。',
    cushion:'先評估皮膚、坐姿及尺寸；坐墊材質不代表一定能避免壓傷。',
    mattress:'氣墊床不取代翻身與皮膚照護；請確認床架搭配及停電備援。',
    bed:'先確認床墊、護欄的搭配與夾困風險；需要補助時先問評估與核定，不要先買。',
    hoist:'吊帶不是通用配件。先核對主機、吊帶尺寸與承重，接受評估及操作訓練；如廁用途須有原廠依據。',
    transfer:'先請專業人員確認轉位方法、所需人數及配件；不熟悉前不要自行搬抱。',
    walker:'先由專業人員確認高度、支撐與操作方式；不同類型不能只靠外形互換。',
    bath:'先確認坐姿、上下椅方式與浴廁空間；不能只憑有輪或外形認定可以洗澡。',
    smart:'先確認誰接收提醒、誰能到場及斷電斷網備援；通知不等於自動照顧。'
  };
  function brief(p,c){
    var what=type(p),f=(p.dispFeats||[]).slice(0,2).map(function(x){return (c.featPlain&&c.featPlain[x]||x)+(p.optFeats.indexOf(x)>=0?'（選配）':'');});
    var gs=window.AT_GAP_V74&&AT_GAP_V74.cs&&AT_GAP_V74.cs(c.key,p),ga=gs&&gs.b==='confirmed'?[['EC04','方便轉移位'],['EC05','可仰躺'],['EC06','整張椅子可後傾']].filter(function(a){return (gs.c||[]).indexOf(a[0])>=0;}).map(function(a){return a[1];}):[];
    var diff=f.length?'資料列：'+f.join('；'):ga.length?'原廠資料列附加功能：'+ga.join('、')+'。':'附加功能請看下方補助項目對照；沒寫到的請向廠商確認。';
    if(c.key==='hoist'){var basic=(p.dispFeats||[]).filter(function(x){return !/載重|承重|公斤|kg/i.test(x);}).slice(0,2);diff=basic.length?'資料列：'+basic.join('；'):'請逐款核對主機與吊帶配置；不是通用配件。';}
    if(c.key==='mattress'){var fs=functions(p);diff=fs.length?fs.map(function(k){return mattress.find(function(x){return x.k===k;}).t;}).join('；'):'運作方式尚待確認，不從A／B款推定。';}
    if(c.key==='scooter')diff=p.id===foldId?'原廠明列電動摺疊；實際重量與收合尺寸請看規格。':'摺疊資料待確認；中型、大型與可否摺疊是不同資訊。';
    if(c.key==='bath')diff=(p.types||[]).indexOf('shower')>=0?((p.types||[]).indexOf('commode')>=0?'可如廁，也可洗澡；輪具與安全帶另列下方。':'原廠列沐浴用途，未列便盆用途。'):'供如廁使用；原廠未標示可用於洗澡。';
    if(c.key==='scooter'&&window.AT_SCOOTER_MEASURES)diff=AT_SCOOTER_MEASURES.brief(p)||diff;
    if(p.publicDifference)diff=p.publicDifference;
    if(p.id==='康揚::元氣站 (SME) 站立式')diff='原廠為手動推行、電動站立；電動站立不等於電動行駛。';
    if(restricted(p))diff='型號／配置仍待確認，不作已核實功能或補助匹配。';
    return {what:what,difference:diff,check:checks[c.key]};
  }
  window.AT_PUBLIC_GUIDE={checkedAt:'2026-12-09',type:type,brief:brief,proofs:proofs,functions:functions,fold:function(p){return !restricted(p)&&p.id===foldId?'yes':'unknown';}};
})();
