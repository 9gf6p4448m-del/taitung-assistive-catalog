(function(){

  var old=window.AT_BATH_INFO, cat=window.AT_CATEGORIES.bath;
  var reviewedAt='2026-12-11';
  var checks={
    '康揚::好方便 201（CC5050）':{fit:'座高可調；原廠頁未公布數值',detail:'可收合，固定靠背，防滑腳墊',ltc:'listed',base:'listed'},
    '康揚::保時潔（CC-5051／Ergo Aqua）':{fit:'未加洗澡墊：座高 40–47.5 公分、座深 42 公分；扶手內側寬 42 公分；整椅寬 52 公分',load:'100 公斤',detail:'可掀扶手、可收合；原廠手冊提醒不能當移位凳',ltc:'listed',base:'listed',arms:'可掀扶手；項次 170 由評估人員確認'},
    '光星 NOVA::AQUA 介護移位型':{fit:'座寬 49 × 座深 43 公分；前座高 48 公分；整椅寬 58 公分',load:'100 公斤',detail:'兩側扶手可上掀（扶手高 18 公分），腳踏可內收；背高 43 公分；全車重 12.5 公斤；鋁合金主體、PE 座墊',ltc:'listed',base:'commode',arms:'可掀扶手；原廠列項次 170，需評估',wheelExtra:'原廠列 4 個煞車輪及骨盆帶；身障 169 仍要確認至少 2 輪可鎖、實品有骨盆帶'},
    '光星 NOVA::9020 背靠式洗澡椅':{fit:'座寬 50 × 座深 28.5 公分；座高 33–43 公分',load:'100 公斤',detail:'弧形靠背、防滑腳墊；可調座高',baseCheck:'原廠列靠背、防滑腳墊及座高調整；靠背是否合規請核對'},
    '光星 NOVA::KING plus 洗澡椅':{fit:'座寬 46 × 座深 35 公分；座高 39–54 公分',load:'120 公斤',detail:'U 形座面方便從前方沖洗；可拆裝扶手不等於已確認利於移位',baseCheck:'原廠列靠背、防滑腳墊及座高調整；靠背是否合規請核對'},
    '光星 NOVA::AMiGO 手推移位型':{fit:'座寬 45 × 座深 41 公分；前座高 47 公分；整椅寬 65 公分',load:'120 公斤',detail:'可自行推大後輪；扶手可拆、高度五段（18–28 公分）；腳架可外撥；背高 38 公分；全車重 16.1 公斤；鋁合金主體、PU 座墊',ltc:'listed',base:'commode',arms:'可拆扶手；原廠列項次 170，需評估',wheelExtra:'原廠保固卡列附輪，但只查到手煞車；鎖輪數和骨盆帶未核實，不列身障 169 相符'},
    '光星 NOVA::Baja 空中傾倒型':{fit:'座寬 44 × 座深 42 公分；後座高 55 公分；整椅寬 57 公分',load:'120 公斤',detail:'整張座椅可後傾 5–25°，不是椅背仰躺；製造商列頭靠和胸帶；頭靠可拆、角度可調；背高 49 公分、扶手高 22 公分；腳踏六段可調；全車重 16.4 公斤',ltc:'listed',base:'commode',arms:'可掀扶手；原廠列項次 170，需評估',wheelExtra:'原廠列煞車輪組與骨盆帶；至少 2 輪可鎖尚未確認，不列身障 169 相符',tilt:'原廠列 172 空中傾倒（5–25°、頭靠、胸帶）；實品與資格須評估'},
    '耀宏醫療 YAHO::YH125-5 不銹鋼空中傾倒便器椅':{fit:'座寬 42 × 座深 43 公分；後座高 68 公分；整椅寬 52 公分（尺寸 ±5%）',load:'120 公斤',detail:'整張座椅可後傾 3–32°；扶手可掀，頭頸支撐與胸帶未核實',arms:'可掀扶手；項次 170 由評估人員確認',wheelExtra:'原廠列 4 個煞車輪，骨盆帶未核實，不列身障 169 相符',tilt:'雖可傾倒 3–32°，頭頸支撐與胸帶未核實，不列 172 相符'},
    '光星 NOVA::8700EB 標準收合型便盆椅（軟座墊）':{fit:'座寬 40 × 座深 40 公分；座高 44–54 公分',load:'120 公斤',detail:'床邊定點如廁，可收合；手冊列防滑腳墊',baseCheck:'原廠列弧形靠背、防滑腳墊及可調座高；靠背是否合規請核對'},
    '均佳::JCS-102 鐵製軟墊收合便器椅':{fit:'座寬 18 吋 × 座深 16 吋（約 45.7 × 40.6 公分）；座高未核實',load:'90 公斤',detail:'左右收合，便盆向上取出',base:'commode'},
    '耀宏醫療 YAHO::YH121-4 左右收合便器椅（鐵製）':{fit:'座寬 43 × 座深 42 公分；座高 43–53 公分（尺寸 ±5%）',detail:'鐵製硬靠背、左右可收合；防水軟墊不代表可洗澡',baseCheck:'原廠列靠背及座高調整；腳墊止滑與靠背規格請核對'},
    '恆伸::ER50005 巧浴椅（加寬有扶手洗澡椅）':{fit:'座高可調；同型號尺寸請核對',detail:'寬座面設計、扶手可拆以利移位、止滑腳墊',ltc:'listed',base:'shower',arms:'原廠列項次 170（可拆扶手利於移位）；需評估',note:'原廠頁把沐浴椅寫成 166；依官方表更正為 167，166 是馬桶增高器。'},
    '耀宏儀器 YAHO::YH122-1 鋁合金洗澡椅（有背）':{fit:'座墊原廠標 50 × 30 公分；座高 37–49 公分（尺寸 ±5%）',detail:'有靠背、六段座高，原廠圖為無扶手配置',baseCheck:'原廠列靠背及座高調整；腳墊止滑與靠背規格請核對'}
  };
  function get(p){return checks[p.id]||null;}
  function usage(p){
    if(p.type==='純便盆椅')return '如廁用；原廠未標示可用於洗澡';
    if(p.type==='便盆／沐浴兩用')return '原廠列洗澡、如廁兩用';
    return '洗澡用；原廠未列便盆用途';
  }
  function rows(p){
    var r=get(p),e=old.info(p);
    if(!r)return {ltc:'本型號對照項目待確認',dis:'本型號對照項目待確認'};
    var purpose=p.type==='純便盆椅'?'便盆椅':p.type==='便盆／沐浴兩用'?'洗澡、如廁兩用椅':'沐浴椅';
    var base=p.type==='純便盆椅'?'168 便盆椅':p.type==='便盆／沐浴兩用'?'167 沐浴椅或 168 便盆椅；兩用不等於可領兩筆':'167 沐浴椅';
    var baseText=r.base==='commode'?'原廠資料列本體 168 便盆椅（一般型）':r.base==='shower'?'本體對照 167 沐浴椅（一般型；依官方表）':r.base==='listed'?'原廠列本體 '+base:'用途對照 '+base+'；'+(r.baseCheck||'本款靠背與配置仍須核對');
    return {ltc:r.ltc==='listed'?'原廠補助資料對照 EA01（'+purpose+'；限購置）':'用途對照 EA01（'+purpose+'；限購置）；本款規格請先核對',
      dis:baseText+(e.wheel==='wheeled'?'；'+r.wheelExtra:'')+(r.arms?'；'+r.arms:'')+(r.tilt?'；'+r.tilt:'')};
  }
  function facts(p){
    var r=get(p)||{},e=old.info(p);
    return [['用途',usage(p)],['輪具與鎖定',e.wheel==='none'?e.wheels:e.wheels+'；'+e.locks],
      ['骨盆帶',e.wheel==='none'?'無輪；身障附輪項次不適用':e.pelvic],
      ['座椅尺寸／座高',r.fit||'同型號尺寸未核實'],['原廠最大荷重',r.load||'同型號荷重未核實'],['其他差異',r.detail||'同型號配備未核實']];
  }
  function brief(p){
    var r=get(p),e=old.info(p);
    if(!r)return null;
    return {what:usage(p),difference:(e.wheel==='none'?'無輪。':e.wheel==='wheeled'?'有輪。':'輪具未核實。')+r.detail+'。',
      check:e.wheel==='wheeled'?'先核對實品的輪鎖和骨盆帶，並請專業人員確認坐姿、上下椅方式與浴廁空間。':'先量座高和浴廁空間，確認坐姿與上下椅方式。不確定可請臺東輔具中心協助評估。'};
  }
  cat.items.forEach(function(p){
    var e=old.items[p.id],r=get(p);if(!e||!r)return;
    if(p.id.indexOf('JCS-102')>=0)e.wheels='無輪；原廠同號圖為四腳椅';
    if(p.id.indexOf('YH121-4')>=0)e.wheels='無輪；原廠同號圖為四腳椅，未確認腳墊止滑規格';
    if(p.id.indexOf('AQUA 介護')>=0)e.locks='原廠列 4 個煞車輪';
    if(p.id.indexOf('AMiGO')>=0)e.locks='原廠列使用者手煞車；可鎖輪數未核實';
    if(e.wheel==='none')e.pelvic='無輪；身障附輪項次不適用';
    e.facts=[r.detail].concat(e.facts||[],r.note?[r.note]:[]);
    if(r.ltc==='listed'&&e.source!==p.site){
      var ce=window.AT_CATALOG_EVIDENCE.get(p);
      if(ce&&(!ce.links||!ce.links.some(function(x){return x.url===e.source;})))ce.links=(ce.links||[]).concat([{url:e.source,label:'原廠配備／補助文件',detail:'同一型號；不等於個人核定',main:false,status:'readable'}]);
    }
  });
  cat.footerNote='逐款查核：2026-12-11。這裡是型號資料，不是臺東現貨清單，也不是補助核定。';
  cat.subtitle='先選洗澡、如廁或兩用，再看要有輪還是無輪。';
  cat.guideHtml=cat.guideHtml.replace('本頁先以純沐浴、純便盆、便盆／沐浴兩用分組，再獨立查看有輪／無輪；不以輪具推定可領補助。兩用款不自動取得167及168兩筆。純便盆款僅列如廁用途，未核實可洗澡；兩用款則可如廁，也可洗澡。','洗澡椅、如廁用便盆椅、兩用椅分開；有輪與無輪另選。兩用不等於可同時請領 167 和 168。');
  window.AT_BATH_REVIEW={get:get,rows:rows,facts:facts,brief:brief,checkedAt:reviewedAt};
})();
