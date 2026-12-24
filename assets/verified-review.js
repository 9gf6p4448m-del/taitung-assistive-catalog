(function(){
  'use strict';
  var official='https://1966.gov.tw/LTC/cp-6453-69940-207.html';
  var wheel=AT_CATEGORIES.wheelchair, scooter=AT_CATEGORIES.scooter;
  var label='一般電動輪椅與電動代步車的長照給付限租賃。這是項目規則，不表示此款已核實、臺東有現貨或個人已核定。';
  wheel.groupBadge='手動與電動輪椅｜先分清使用需求與補助管道';
  wheel.ltcHeading='原資料的手動輪椅給付分類';
  wheel.subtitle='先看手動或電動；兩者的補助與租用管道不同。';
  wheel.policyIntro='手動輪椅依款別有不同方式。要購置電動輪椅，先問身障補助及評估；長照 EC11 限租賃，型號與臺東供應另問，不能用購買收據申請本項。';
  scooter.policyIntro='想購置電動代步車，先查身障項次 30。長照 EC12 限租賃，型號與臺東供應另問；車身大小或能否摺疊，不等於已符合補助。';
  wheel.guideHtml+='<p>一般電動輪椅的長照給付（EC11）限租賃。<a href="'+official+'">看衛福部的給付方式</a>。</p>';
  scooter.guideHtml+='<p>一般電動代步車的長照給付（EC12）限租賃，與身障購置、智慧輔具的個別登錄是不同資料。<a href="'+official+'">看衛福部的給付方式</a>。</p>';

  var fit={
    '康揚::旅弧':{model:'KM-2501',url:'https://www.karma.com.tw/featured_item/km-2501/',size:'座寬 40／45 公分；車寬隨座寬為 56／61 公分。',f:[['座寬','40／45 公分'],['車身／收合寬度','座寬 40 公分款車寬 56、收合 27.5 公分；座寬 45 公分款車寬 61、收合 28 公分'],['後輪','14 吋']]},
    '康揚::旅弧2':{model:'KM-2512',url:'https://www.karma.com.tw/featured_item/km-2512/',size:'座寬 45 公分、車寬 64.5 公分；腳靠可拆。',f:[['座寬','45 公分'],['車身／收合寬度','64.5／29.5 公分'],['後輪','20 吋'],['移位時的腳靠','可拆卸']]},
    '耀宏 YAHO::YH118-2':{url:'https://www.yao-hong.com.tw/product/773',f:[['座寬／座深','45／42 公分'],['車身／收合寬度','62／32 公分'],['椅背','椅背無段式往後仰躺'],['承重','90 公斤']]},
    '耀宏 YAHO::YH118-5':{url:'https://www.yao-hong.com.tw/product/767',f:[['座寬／座深','48／42 公分'],['車身／收合寬度','70／38 公分'],['座姿','整張座椅無段式後傾'],['承重','90 公斤']]}
  };
  function byName(cat,re,m){
    var p=AT_CATEGORIES[cat].items.find(function(x){return re.test(x.name);});
    if(p)fit[p.id]=m;
  }
  byName('cushion',/Vicair Adjuster O2/i,{url:'https://www.karma.com.tw/featured_item/vicair-adjuster-o2/',size:'五區填充式氣囊；原廠列 16×16 吋（約 41×41 公分）、18×16 吋（約 46×41 公分）座面，各有 6 或 10 公分厚度。',f:[['氣囊分區','五區'],['寬×深','16×16 或 18×16 吋'],['厚度','6 或 10 公分']]});
  byName('cushion',/Vicair VECTOR O2/i,{url:'https://www.karma.com.tw/featured_item/vicair-vector-o2/',size:'九區填充式氣囊；選尺寸時先核對現有輪椅座面和坐姿。',f:[['氣囊分區','九區'],['厚度','6 或 10 公分']]});
  byName('mattress',/^TS-10V /,{url:'https://www.medical-truesource.com/zh-hant/product/ts-10v-2/',size:'四吋三管、旋鈕調整，原廠列交替充氣。供應組合和床架適配請另確認。',f:[['運作方式','交替充氣'],['原廠款式','四吋三管、旋鈕型']]});
  byName('walker',/^YH127(?: |$)/,{url:'https://www.yao-hong.com.tw/product/269',size:'四腳不鏽鋼款，可調 71–87 公分；原廠列小 K 型底座。',f:[['可調高度','71–87 公分'],['底座','四腳、小 K 型'],['主體','不鏽鋼']]});
  byName('walker',/^YH128-1(?: |$)/,{url:'https://www.yao-hong.com.tw/product/265',size:'鋁合金單點款，可調 70–93 公分，原廠列十段調整。',f:[['可調高度','70–93 公分，十段'],['底座','單點'],['主體／手把','鋁合金／塑膠']]});
  byName('scooter',/^HS-268(?: |$)/,{url:'https://www.chienti.com.tw/webls-zh-tw/product-HS-268%28%E6%89%8B%29-HS-268%28%E6%89%8B%29.html',size:'原廠列電動摺疊，車寬 51.2 公分；迴轉半徑 114 公分。',f:[['車身長×寬','95.3×51.2 公分'],['收合長×寬×高','77.5×51.2×54 公分'],['迴轉半徑','114 公分']]});
  byName('scooter',/^HS-928(?: |$)/,{url:'https://www.chienti.com.tw/webls-zh-tw/product-HS-928-HS-928.html',size:'原廠列車寬 72 公分、迴轉半徑 186 公分；收合方式待確認。',f:[['車身長×寬','160×72 公分'],['迴轉半徑','186 公分'],['車重（含電池）','178 公斤'],['收合','原廠資料未核實']]});
  wheel.items.forEach(function(p){if(fit[p.id]&&fit[p.id].model){p.model=fit[p.id].model;p.checkedAt='2026-12-11';}});
  function electric(p,c){return c.key==='wheelchair'&&p.type==='電動輪椅';}
  function generalPowered(p,c){return electric(p,c)||c.key==='scooter';}
  function rentMode(p,c){
    if(generalPowered(p,c))return '一般長照項目限租賃；本型號、臺東供應與個人核定仍須確認。';
    if(c.key!=='smart')return p.mode||'購置／租賃依項目及核定確認';
    return p.mode||(p.statusGroup==='reference'?'一般產品參考，非長照給付登錄':p.statusGroup==='rent'?'本產品的長照登錄為租賃':'本產品的長照登錄為購置');
  }
  function policy(p,c,field){
    if(!generalPowered(p,c))return null;
    if(field==='ltcPlain')return (electric(p,c)?'一般電動輪椅（EC11）':'一般電動代步車（EC12）')+'長照限租賃；本站未逐款確認本品是否可用這個給付租賃，請先向個管員或特約單位確認。';
    if(field==='codeText')return '項目參考：'+(electric(p,c)?'EC11 電動輪椅':'EC12 電動代步車')+'（限租賃，非型號核定）';
    return null;
  }
  function alert(p){
    if(!['bed','home-safety','location'].some(function(k){return (p.types||[]).indexOf(k)>=0;})||p.statusGroup==='reference'&&!(p.types||[]).length)return '';
    return ({'00014-000001':'登錄資料列為家人接收；請先安排誰處理。','00016-000001':'登錄資料列有監控中心接聽；到場服務與臺東供應仍須另問。'})[p.registry]||'誰接收尚未核實；請確認是家人、客服或其他人。收到通知不等於有人到場。';
  }

  // Split the common browsing paths; keep the old combined category URL valid.
  var combined='移位轉盤（ED06／身障 50）', qp=AT_QUICK_PICK;
  var discLabels={
    'disc-standing':{k:'disc-standing',t:'站立時用的轉盤',d:'放在地面，站立時使用；先評估承重與站立能力。'},
    'disc-seated':{k:'disc-seated',t:'坐著用的旋轉坐墊',d:'放在座面，坐著旋轉方向；不是地面站立轉盤。'},
    'disc-unknown':{k:'disc-unknown',t:'轉盤用途待確認',d:'目前資料不足以判定站姿或坐姿用途。'}
  };
  function disc(p){
    if(p.type!==combined)return '';
    if((AT_CATALOG_EVIDENCE.get(p)||{}).restricted)return 'disc-unknown';
    if(/EZ-300|ZHCN2010/.test(p.name))return 'disc-seated';
    if(/HA-4770|EZ-410/.test(p.name))return 'disc-standing';
    if(/弘采 Turn Table/.test(p.name))return 'both';
    if(/站式|站立式|腳踏站立/.test([p.summary,p.notes].join(' ')))return 'disc-standing';
    return 'disc-unknown';
  }
  var opts=qp.options, matches=qp.matches;
  qp.options=function(c,legacy){
    var rows=opts(c,legacy);
    if(c.key!=='transfer')return rows;
    return rows.flatMap(function(r){return r.k===combined?[discLabels['disc-standing'],discLabels['disc-seated'],discLabels['disc-unknown']].concat(legacy?[r]:[]):[r];});
  };
  qp.matches=function(c,p,k){if(c.key==='transfer'&&discLabels[k]){var d=disc(p);return d===k||(d==='both'&&k!=='disc-unknown');}return matches(c,p,k);};
  var g=AT_PUBLIC_GUIDE, origType=g.type, origBrief=g.brief;
  g.type=function(p){var d=disc(p);if(d==='both')return '移位轉盤（有站立款及坐用款）';return discLabels[d]?discLabels[d].t:origType(p);};
  var bedWords={
    '可整床升降':'整張床面高度可調。若要和輪椅接近同高，請先核對最低高度和加上床墊後的高度。',
    '背／腿電動調整':'背部或腿部可電動調整。是否能改變整張床面的高度，要看型號。',
    '手搖床':'用搖桿調整；問清楚能調哪些部位，以及誰能在日常照顧時操作。'
  };
  g.brief=function(p,c){
    var b=origBrief(p,c), e=AT_CATALOG_EVIDENCE.get(p);
    if(e&&e.restricted)return b;
    var m=fit[p.id], d=disc(p);
    if(m&&m.size)b.difference=m.size;
    if(c.key==='bed'){
      b.difference=bedWords[b.what]||'床架的調整方式依型號確認。';
      if(/^YH323/.test(p.name))b.difference='床面可整體降低；要核對加上床墊後的高度，以及護欄和床墊是否適配。';
      b.check='先量出入和擺放空間。先問床墊搭配方式及護欄安全。';
    }
    if(c.key==='hoist'&&!/適用主機|搭配主機|相容/.test((p.dispFeats||[]).join(' ')))b.check='主機、吊架和吊帶不能假設通用。若這款未列相容型號，先拿完整型號請供應單位確認。';
    if(c.key==='walker')b.check='同類款式先比握把調整高度、底座或輪煞；選用前請專業人員核對身高、支撐和操作方式。';
    if(c.key==='cushion')b.check='先看輪椅座面的寬、深，再問可否清洗及保養方式。材質本身不能判定是否適合皮膚和坐姿。';
    if(c.key==='mattress')b.check='先問能否搭配床架、適用體重、警報及停電怎麼處理。氣墊床不取代翻身與皮膚照護。';
    if(d)b.difference=d==='both'?'同一系列有地面站立款與座面坐用款；問清楚實際版本，不可互換。':discLabels[d].d;
    if(c.key==='smart'&&alert(p))b.check='先確認斷電斷網怎麼辦，以及收到通知後誰能聯絡或到場。';
    return b;
  };
  var origCompare=AT_PUBLIC_REVIEW.compareFacts;
  AT_PUBLIC_REVIEW.compareFacts=function(p,c){
    var e=AT_CATALOG_EVIDENCE.get(p); if(e&&e.restricted)return origCompare(p,c);
    var f=fit[p.id];if(f)return f.f.slice();
    if(c.key==='smart'&&alert(p))return [['用途',g.type(p)],['通知對象',alert(p)],['租賃或購置',rentMode(p,c)]];
    var out=origCompare(p,c);
    if(disc(p)&&out.length)out[0]=['使用方式',g.type(p)];
    if(c.key==='bed'&&out.length)out[0]=['怎麼調整',g.brief(p,c).difference];
    return out;
  };
  Object.keys(fit).forEach(function(id){var f=fit[id];g.proofs[id]={label:'看原廠尺寸及配備',url:f.url,text:f.f.map(function(x){return x.join('：');}).join('；')+'。出貨配置可能不同，請依原廠與實品確認。',checkedAt:'2026-12-11'};});
  window.AT_VERIFIED_REVIEW={source:official,fit:fit,policy:policy,isPowered:generalPowered,mode:rentMode,alert:alert,label:label};
})();
