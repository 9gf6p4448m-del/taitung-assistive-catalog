/* Walking-aid evidence, 2026-12-16. Product codes are crosswalks, not individual approval. */
(function(){
  'use strict';
  var c=AT_CATEGORIES.walker, checked='2026-12-16';
  var ltc='https://law.moj.gov.tw/LawClass/LawGetFile.ashx?FileId=0000398331&lan=C#page=32';
  var dis='https://law.moj.gov.tw/LawClass/LawGetFile.ashx?FileId=0000326887&lan=C#page=22';
  var states={}, specific={};
  var two='前兩輪助行器';
  var text='前腳有兩輪，和有手煞車及休息座的四輪助步車不同。';
  var source=function(url,label,detail,main){return {url:url,label:label,detail:detail,main:main,status:'readable'};};
  function add(brand,model,name,type,url,feats){
    var id=brand+'::'+name;
    c.items.push({id:id,brand:brand,model:model,name:name,type:type,types:[],summary:type+'；採同型號原廠規格。',site:url,url:url,gov:'',govOnly:false,vend:false,feats:[],optFeats:[],dispFeats:feats,ltc:'',ltcPlain:'',dis:'',disTags:['未標示'],disPlain:'',codeText:'',unk:true,featsChecked:true,checkedAt:checked,verify:['請先確認可調高度、門寬及如何停穩；不同款式不能僅憑外形互換。']});
    AT_CATALOG_EVIDENCE.records[id]={checkedAt:checked,links:[source(url,'看同型號原廠資料','不代表臺東供應、現貨或補助核定',true)],notes:[],roles:[{label:'品牌／原廠',names:[brand]}]};
  }
  add('恆伸','ER3428','ER3428 ㄇ型無輪助行器','無輪助行器','https://www.hengshen-tw.com/product_1406307.html',['一般ㄇ型，原廠標準配置無輪','鋁合金主體、橡膠腳墊']);
  add('恆伸','ER3133','ER3133 R型無輪助行器','無輪助行器','https://www.hengshen-tw.com/product_1406305.html',['助起式R型，原廠標準配置無輪','鋁合金主體、橡膠腳墊','原廠列適用身高 150–170 公分，並非握把高度']);
  add('光星 NOVA','4080 推推GO 3.5','4080 推推GO 3.5 前兩輪助行器',two,'https://www.novaortho.com.tw/product/174',['前腳兩個定向輪、後腳下壓止滑套管','展開寬 72 公分；整體高 84–94 公分','最大荷重 120 公斤；產品重 2.85 公斤']);
  c.types.splice(c.types.findIndex(function(x){return x.k==='無輪助行器';})+1,0,{k:two,t:two,d:text});
  AT_QUICK_PICK.labels.walker[two]=[two,text];
  c.searchPlaceholder='例如：單點拐杖、R型、前兩輪、7752、4081';
  c.subtitle='先選拐杖、無輪、前兩輪、帶輪助步車或訓練器，再比較款式。';
  c.footerNote='本站收錄 '+c.items.length+' 筆助行輔具，不是完整市場目錄或品牌推薦。產品規格、補助對照及臺東供應是不同資訊。';
  AT_FAMILY.rules.push({id:'front-two-wheels',aliases:['前兩輪','前兩輪助行器','雙輪助行器','兩輪助行器','前輪助行器'],routes:[{cat:'walker',type:two}],note:text});
  var rrule=AT_FAMILY.rules.find(function(r){return r.id==='basic-r-walker';});
  if(rrule&&Array.isArray(rrule.restrictModels))rrule.restrictModels.push('ER3133');
  var extra='<h3>無輪和前兩輪，補助怎麼分？</h3><ul><li>長照 EB03：助行器，限購置。</li><li>身障 44：一般型；身障 45：前兩輪或助起式 R 型。R 型就算沒有輪子，也不等於一般型。</li><li>長照 EB04／身障 46：另看是否同時具備手控煞車、煞車鎖定及可休息的座位。</li></ul><p><a href="'+ltc+'">長照官方附表</a> · <a href="'+dis+'">身障官方附表</a></p>';
  c.guideHtml=extra+c.guideHtml;
  var qpNote=AT_QUICK_PICK.note;
  AT_QUICK_PICK.note=function(cat){return cat.key==='walker'?'先按種類找輔具。原廠規格、補助項目與臺東是否有貨要分開確認。':qpNote(cat);};
  function f(label,value){return [label,value];}
  function dimensions(height,base,action,load){return [f('可調高度',height),f('底座／支撐',base),f('操作／收合',action),f('最大載重',load||'未核實')];}
  var no='未核實';
  var units={
    '4081':[44,dimensions('握把 76–86 公分','四腳無輪','可折疊','100 公斤')],
    'YH129':[45,dimensions('原廠標示整體高 75–93 公分','無輪；四個橡膠腳套','R 型助起；原廠未列收合與否')],
    'ER3428':[44,dimensions(no,'原廠標準配置：ㄇ型四腳無輪','原廠列可加裝配件；請依實品核對')],
    'ER3133':[45,dimensions('未列握把高度；原廠列適用身高 150–170 公分','原廠標準配置：四腳無輪','R 型助起')],
    '4080 推推GO 3.5':[45,dimensions('展開整體高 84–94 公分（非握把高度）','前兩個 3 吋定向輪、後腳止滑','下壓止滑；可收合','120 公斤')]
  };
  var extraCanes={
    'ER2041':'恆伸原廠列鋁合金摺疊單支手杖',
    'ER2037':'恆伸原廠列鋁合金四腳拐杖',
    'ER2006':'恆伸原廠列鋁合金腋下拐杖',
    '7801':'光星原廠列量產鋁製前臂拐杖',
    '7815':'光星原廠列量產鋁製前臂拐杖'
  };
  var forearms={
    '7752':dimensions('握把 62–85 公分','前臂托環、單點腳墊','橡膠握把','120 公斤'),
    '7801':dimensions('握把 58–80 公分','前臂托環、單點腳墊','工學握把分左右手','120 公斤'),
    '7815':dimensions('握把 75–100 公分','前臂托環、單點腳墊','旋轉工學握把分左右手','120 公斤')
  };
  var lPending='待確認本款配備與項目';
  var lText='規格對照 EB03 助行器（限購置）';
  var mapped=function(l,d){return {ltc:l,dis:d};};
  function proof(p,tag){
    var e=AT_CATALOG_EVIDENCE.records[p.id];if(!e)return;
    e.links=e.links||[];[source(ltc,'長照官方附表四','核對制度，不是本款核定',false),source(dis,'身障補助基準表','核對制度，不是本款核定',false)].forEach(function(x){if(!e.links.some(function(y){return y.url===x.url;}))e.links.push(x);});
    e.notes=(e.notes||[]).concat([tag+'。規格對照不代表臺東供應或個人補助核定。']);
  }
  c.items.forEach(function(p){
    var key=p.model||'', unit=units[key], prior=AT_CANE_SUBSIDY_REVIEW[p.id], e=AT_CATALOG_EVIDENCE.get(p)||{}, specs=(p.dispFeats||[]).join('；');
    var state=mapped(lPending,'待確認本款配備與項次');
    if(p.portal8){
      state=mapped('補助項目待核對，請先問輔具中心','補助項目待核對，須先評估及核定');
    }else if(unit){
      state=mapped(lText,unit[0]===44?'規格對照 44 一般型助行器':'規格對照 45 前兩輪或助起式 R 型助行器');
      specific[p.id]=unit[1];proof(p,'已將原廠配置與兩套基準分開核對');
    }else if(extraCanes[key]){
      state=mapped('規格對照 EB02 鋁製單支拐杖（限購置）','類型對照 42 量產型單支拐杖');
      proof(p,extraCanes[key]);
    }else if(prior){
      var material=(prior.ltcPlain.match(/EB0[12]/)||[])[0];
      state=mapped(/^待確認/.test(prior.ltcPlain)?prior.ltcPlain:'規格對照 '+material+' '+(material==='EB01'?'不鏽鋼製':'鋁製')+'單支拐杖（限購置）',key==='ERGODYNAMIC'?'量產型單支拐杖對照 42；臺灣供應版本與醫材資料待查':'類型對照 42 量產型單支拐杖');
    }else if(/^帶輪型/.test(p.type)){
      if(!e.restricted&&/手(?:控|握|部|動|[煞剎刹])[^；，。]{0,13}[煞剎刹]?車|手煞車|手剎車|上握減速煞車/.test(specs)&&/鎖定|駐車|停駐/.test(specs)&&/座墊|座面|座高|休憩|椅面|座椅|坐墊|乘坐休息/.test(specs)){
        state=mapped('資料列有必要配備，可對照 EB04；以實品與評估為準','資料列有必要配備，可對照 46；以實品與評估為準');
      }else{
        state=mapped('EB04 待確認：須有手控煞車、鎖定及休息座','項次 46 待確認：須有手控煞車、鎖定及休息座');
      }
    }else if(/^姿勢|^軀幹/.test(p.type)){
      var posture=/^姿勢/.test(p.type);
      state=mapped(e.restricted?'型號／配置待確認；不套用一般助行器碼':'此類無直接對應一般長照項目；若另列智慧輔具，須核對不同型號',
        posture?'項次 47 待確認：核對姿勢控制與至少兩項指定配件':'項次 48 待確認：核對軀幹支撐及至少四項指定配件');
    }
    if(forearms[key])specific[p.id]=forearms[key];
    states[p.id]=state;
    p.ltcPlain=state.ltc;p.disPlain=state.dis;
    p.codeText='以兩套基準、實際型號及配置核對；不是個人核定。';
  });
  var type=AT_PUBLIC_GUIDE.type;
  AT_PUBLIC_GUIDE.type=function(p){
    if(!states[p.id])return type(p);
    return p.type.replace(/（(?:長照|身障)[^）]*）/g,'');
  };
  var compare=AT_PUBLIC_REVIEW.compareFacts;
  AT_PUBLIC_REVIEW.compareFacts=function(p,cat){return specific[p.id]||compare(p,cat);};
  AT_PUBLIC_REVIEW.caneStatus=function(p,axis){
    var s=states[p.id];if(!s)return null;
    var val=axis==='ltc'?s.ltc:s.dis;
    return /無直接對應/.test(val)?'無直接對應':/待確認|待查/.test(val)?'規格待確認':'規格可對照';
  };
  if(c.ltcOrder.indexOf('無直接對應')<0)c.ltcOrder.push('無直接對應');
  c.ltcLabel['無直接對應']='無直接對應的一般長照項目';
  window.AT_WALKER_REVIEW={rows:function(p){return states[p.id];},facts:function(p){return specific[p.id];},checkedAt:checked};
})();
