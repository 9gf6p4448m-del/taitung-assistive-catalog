/* Exact source corrections and family-facing comparison; no personal subsidy determination. */
(function(){
  'use strict';
  var cats=window.AT_CATEGORIES, evidence=window.AT_CATALOG_EVIDENCE, checked='2026-12-10';
  var walker=cats.walker, review=window.AT_CANE_SUBSIDY_REVIEW||{};
  var scopes={wheelchair:'手動輪椅',cushion:'',scooter:'',mattress:'氣墊床',bed:'電動床（不含床墊與枕頭）',hoist:'移位機',transfer:'移位腰帶、移位滑墊',walker:'助行器、助步車、單手拐杖、四腳杖、腋下拐',bath:'沐浴如廁兩用椅',smart:''};
  var makerPdf='https://www.sunupcare.com.tw/userfiles/files/2024-%E9%95%B7%E7%85%A7%E8%BC%94%E5%85%B7%E7%9B%AE%E9%8C%84A4_compressed.pdf';
  var corrections=0, affected=[];
  function source(url,label,detail,main){return {url:url,label:label,detail:detail,main:main,status:'readable'};}
  Object.keys(cats).forEach(function(k){
    cats[k].items.forEach(function(p){
      var e=evidence.get(p);if(!e)return;
      var before=e.links.length;
      e.links=e.links.filter(function(l){
        if(l.url==='https://www.ez66.com.tw/products/m2ct1832')return /廣翰.*R1/.test(p.name);
        if(l.url==='https://www.ez66.com.tw/products/b2bd4508dbu000l')return false;
        if(l.url==='https://www.ez66.com.tw/products/b1bd4514'&&/無B尾碼/.test(p.name))return false;
        return true;
      }).map(function(l){
        if(l.url==='https://www.ez66.com.tw/products/m2ct1832')return source(l.url,'販售商：R1 一般版','僅此頁標示的一般版；不代表定向、豪華或所有配置，也不代表臺東供應。',l.main);
        return l;
      });
      if(e.links.length!==before){corrections+=before-e.links.length;affected.push(p.id);e.reviewCheckedAt=checked;}
      if(k==='walker'&&/SIST02/.test(p.name))e.links.push(source(makerPdf+'#page=7','臺灣代理型錄：SIST02 系列','確認代理型錄機種；在臺組態、供貨與現行補助另查。',true));
      if(k==='walker'&&/R185／R186/.test(p.name))e.links.push(source(makerPdf+'#page=5','臺灣代理型錄：R185／R186','兩版本分列；不採用型錄內舊補助說法作為現行依據。',true));
      if(k==='walker'&&/Eurovema S7/.test(p.name)){
        e.links.push(source('https://www.ande.com.tw/p-detail.php?p=19','臺灣供應資料：S7 Compact','僅此版本；供貨與補助另問。',true));
        e.links.push(source('https://www.ande.com.tw/p-detail.php?p=23','臺灣供應資料：S7 Discovery','僅此版本；供貨與補助另問。',true));
      }
    });
  });
  function caneStatus(p,axis){
    if(walker.items.indexOf(p)<0)return null;
    var r=review[p.id],candidate=r||/^(?:ER2041|ER2037|ER2006|7801|7815)$/.test(p.model||'');
    if(!candidate)return null;
    if(axis==='ltc'&&r&&/^待確認/.test(r.ltcPlain))return '規格待確認';
    return '規格可對照';
  }
  ['ltc','dis'].forEach(function(axis){
    var order=walker[axis+'Order'], labels=walker[axis+'Label'];
    ['規格可對照','規格待確認'].forEach(function(key){if(order.indexOf(key)<0)order.push(key);});
    labels['規格可對照']='規格可對照（不是核定）';
    labels['規格待確認']='規格或臺灣版本待確認';
    labels['未標示']='廠商沒有寫明';
  });
  var media=window.AT_OFFICIAL_MEDIA;
  function mediaFor(cat,pattern,url,label,detail,note){
    var p=cats[cat].items.find(function(p){return pattern.test(p.name);});
    if(!p)return;
    media[p.id]={url:url,kind:label.indexOf('影片')>=0?'demo':(label.indexOf('手冊')>=0?'manual':'photos'),label:label,detail:detail,note:note||'',checkedAt:checked}; 
  }
  mediaFor('bath',/^8700EB/,'https://www.novaortho.com.tw/product/58','看原廠照片','8700EB 如廁椅');
  mediaFor('bath',/^YH121-4/,'https://www.yao-hong.com.tw/product/223','看原廠照片','YH121-4 如廁椅');
  mediaFor('bath',/^YH122-1/,'https://www.yao-hong.com.tw/product/227','看原廠照片','YH122-1 洗澡椅');
  mediaFor('scooter',/^HS-268/,'https://www.chienti.com.tw/msg/message-%E5%BD%B1%E7%89%87%E4%BB%8B%E7%B4%B9-9.html','看原廠影片','同頁有多款，請找 HS-268','不同款的收合方式不能混用。');
  mediaFor('mattress',/Optima Turn/i,'https://tw.wellell.com/zh-tw/products/optima-turn','看原廠產品照片','Optima Turn 原廠現行產品頁','同名或升級版本不代表同一配置；操作請依您手上的型號與適用手冊。');
  mediaFor('walker',/YH207-1/,'https://www.yao-hong.com.tw/product/261','看原廠安裝影片','YH207-1 安裝教學','安裝教學不取代使用評估。');
  mediaFor('cushion',/Vicair Adjuster O2/i,'https://www.karma.com.tw/featured_item/vicair-adjuster-o2/','看原廠照片','Vicair Adjuster O2');
  mediaFor('cushion',/Vicair VECTOR O2/i,'https://www.karma.com.tw/featured_item/vicair-vector-o2/','看原廠照片','Vicair Vector O2');
  function pick(p,re){return (p.dispFeats||[]).filter(function(s){return re.test(s);}).slice(0,2).join('；');}
  var fieldPatterns={
    wheelchair:[['座寬／座深',/座寬|座深/],['整車寬／收折',/車寬|總寬|收折|摺疊/],['椅背／座姿調整',/傾倒|仰躺|後躺|擺位/]],
    cushion:[['種類／材質',null],['尺寸／厚度',/座寬|尺寸|厚度/],['保養／調整',/水洗|機洗|充氣量|氣室|清潔/]],
    mattress:[['運作方式',null],['照護時的操作',/CPR|洩氣|護理暫停|靜態模式/],['警示／停電備援',/警示|警報|停電|備援|電池/]],
    bed:[['床面升降／高度',/床高|床面高度|床面升降|整床升降|升降行程/],['背部／腿部調整',/抬背|抬腿|背腿|腳部|背部/],['整床尺寸／護欄',/長寬|尺寸|護欄/],['停電／備援',/停電|備援|電池/]],
    hoist:[['移位方式',null],['主機與吊帶相容',/適用主機|搭配主機|相容/],['空間／配置',/腳座|收納|輪鎖|煞車/]],
    transfer:[['使用方式',null],['尺寸／配備',/尺寸|[0-9]\s*[x×]|手把|握把|配有|管狀|防滑|扣帶/],['最大載重',/最大(?:承重|荷重|載重|負重)|荷重上限/]],
    walker:[['握把高度／座高',/握把高度|手把高度|握把高|座高|杖長/],['底座／支撐方式',/底座|單點|四點|前臂|腋下|軀幹|骨盆|輪徑/],['左右手／收折／煞車',/左手|右手|摺疊|折疊|收折|煞車|剎車/],['最大載重',/最大(?:承重|荷重|載重|負重)|荷重上限/]],
    smart:[['登錄用途',null],['通知與連線條件',/通知|連線|網路|警報|定位/]]
  };
  var typedSpecs={
    '康揚::飛揚825 (AGL)':{url:'https://www.karma.com.tw/featured_item/agl/',fields:{'座寬／座深':'座寬 40 或 45 公分；14 吋輪座深 42、22 吋輪座深 41.5 公分','整車寬／收折':'14 吋輪車寬 60／65 公分、收合寬 28 公分；22 吋輪車寬 61／66 公分、收合寬 26.5 公分（依座寬 40／45）','椅背／座姿調整':'可後掀扶手及可拆腳靠','最大載重':'115 公斤'}},
    '耀宏儀器 YAHO::YH323 日式超低電動病床':{url:'https://www.yao-hong.com.tw/product/775',fields:{'床面升降／高度':'床面 27–61 公分（不含床墊）','背部／腿部調整':'原廠有列背部與腳部抬升；角度以實品手冊核對','整床尺寸／護欄':'外長×寬 212×103 公分；內徑 195×85 公分；旋轉式護欄','停電／備援':'原廠列可裝 9V 電池緊急使用；請核實品是否配備'}},
    '耀宏儀器 YAHO::YH322 耀宏電動病床（3馬達）':{url:'https://www.yao-hong.com.tw/product/750',fields:{'床面升降／高度':'床面 30–60 公分（不含床墊）','背部／腿部調整':'原廠列背部可上升至 80°、腳部至 30°','整床尺寸／護欄':'外長×寬 210×95 公分'}},
    '康揚::Vicair 專家五 O2 氣墊座（Vicair Adjuster O2）':{url:'https://www.karma.com.tw/featured_item/vicair-adjuster-o2/',fields:{'尺寸／厚度':'原廠列寬×深 18×16 吋（約 46×41 公分）或 16×16 吋（約 41×41 公分）；厚 6 或 10 公分','保養／調整':'5 個氣囊區間；清洗方式依手冊'}},
    '康揚::Vicair 專家九 O2 氣墊座（Vicair VECTOR O2）':{url:'https://www.karma.com.tw/featured_item/vicair-vector-o2/',fields:{'尺寸／厚度':'原廠列寬×深 18×16 吋（約 46×41 公分）或 16×16 吋（約 41×41 公分）；厚 6 或 10 公分','保養／調整':'9 個氣囊區間；清洗方式依手冊'}}
  };
  function compareFacts(p,c){
    var unknown='資料待確認',e=evidence.get(p);
    if(c.key==='transfer')return window.AT_TRANSFER_REVIEW.facts(p);
    if(e&&e.restricted)return [['型號與配置','待確認，先向專業人員核對，暫不當成已核實規格。']];
    if(c.key==='wheelchair'&&p.type==='電動輪椅')return window.AT_POWER_COMPARE.facts(p);
    if(c.key==='wheelchair'&&p.type==='手動輪椅'){var man=window.AT_MANUAL_COMPARE.facts(p);if(man)return man;}
    if(c.key==='wheelchair'&&p.id==='康揚::舒弧3')return [['座寬／座深','標稱座寬 41 或 46 公分；座深 43.5 公分'],['整車寬／收折','14 吋後輪：車寬 57.5／62.5 公分；20 吋後輪：59.5／64.5 公分，各依座寬 41／46 公分'],['椅背／座姿調整','後掀式扶手、可拆撥腳；最大載重 115 公斤']];
    if(c.key==='hoist'){
      var h=window.AT_HOIST_REVIEW,d=h.get(p),q=h.exactPair(p);
      return [['設備或配件',h.role(p)||AT_PUBLIC_GUIDE.type(p)],['主機與吊帶',q?q.text:'未核對同配置配對；請確認完整型號與接頭'],['已核對規格／配套',d.load||(q?q.check:unknown)]];
    }
    if(c.key==='bath')return window.AT_BATH_REVIEW.facts(p);
    if(c.key==='scooter'){
      var s=(window.AT_SCOOTER_MEASURES.items[p.id]||{});
      return [['車身長×寬',s.size||unknown],['轉彎空間',s.turn||unknown],['車重／最大載重',(s.weight||unknown)+'／'+(s.payload||unknown)],['摺疊',AT_PUBLIC_GUIDE.fold(p)==='yes'?'原廠列可摺疊':unknown]];
    }
    if(c.key==='smart')return [['用途',AT_PUBLIC_GUIDE.type(p)],['主要功能與限制',p.publicDifference||pick(p,/./)||unknown],['通知與連線條件',pick(p,/通知|連線|網路|警報|定位|監控中心/)||unknown],['登錄租購方式',p.statusGroup==='rent'?'LTCAT 限租賃':p.statusGroup==='purchase'?'LTCAT 限購置':'一般資料，非 LTCAT 給付登錄']];
    return (fieldPatterns[c.key]||[]).map(function(x){
      var typed=typedSpecs[p.id];
      if(typed&&typed.fields[x[0]])return [x[0],typed.fields[x[0]]];
      var value=x[1]?pick(p,x[1]):AT_PUBLIC_GUIDE.type(p);
      if(c.key==='mattress'&&!x[1])value=AT_PUBLIC_GUIDE.brief(p,c).difference;
      return [x[0],value||unknown];
    });
  }
  var examples={cushion:['輪椅座墊 E 款（填充式氣囊）'],hoist:['移位機專用吊帶'],smart:['排泄照顧','外出定位']};
  window.AT_PUBLIC_REVIEW={scopes:scopes,compareFacts:compareFacts,typedSpecs:typedSpecs,caneStatus:caneStatus,corrections:corrections,affected:affected,checkedAt:checked,isExample:function(p,c){return (examples[c.key]||[]).indexOf(p.type)>=0;}};
})();
