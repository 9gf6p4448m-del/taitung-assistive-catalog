(function(){
  // Same brand or hook count is not evidence of compatibility.
  var main='樂輔 Bestcare::PL150NPY 輕型迷你乘車電動移位機';
  var sling='樂輔 Bestcare::SL-YPH400 高背全身乘車移位吊帶';
  var soft='樂輔 Bestcare::SL-GPH483 高背全身通用吊帶';
  var mesh='樂輔 Bestcare::SL-UMH833 高背全身網狀洗澡吊帶';
  var pair={mainId:main,slingId:sling,source:'https://tw.bestcare-md.com/?product/38.html',
    text:'原廠列 PL150NPY 搭配 SL-YPH400。主機標示 150 公斤，吊帶標示 220 公斤；220 公斤不是整組可載重量。',
    check:'請核對實際吊架／接頭、吊帶尺寸、是否隨附，以及原廠確認的整組承重。'};
  var legacy='衛部醫器輸壹字第015049號';
  var legacySource='https://www.fda.gov.tw/tc/siteListContent.aspx?id=52066&sid=4275';
  var accessoryAlert='https://www.fda.gov.tw/tc/siteListContent.aspx?id=49164&sid=4275';
  var publicSources={ltc:'https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg031113/ch08/type1/gov70/num29/Eg.pdf#page=45',dis:'https://www.mohw.gov.tw/dl-101150-4a11b900-418b-4d24-9689-da22b6d58b0d.html'};
  var records={
    '樂輔 Bestcare::PL150NE 輕型迷你電動移位機':{load:'原廠主機標示 150 公斤；未核對吊帶料號與整組承重。',source:'https://tw.bestcare-md.com/?product/18.html',electric:true},
    '樂輔 Bestcare::PL150NP 輕型迷你電動移位機（可折疊站立收納）':{load:'原廠主機標示 150 公斤；未核對吊帶料號與整組承重。',source:'https://tw.bestcare-md.com/?product/19.html',electric:true},
    '樂輔 Bestcare::SA150NE 輕型迷你站立移位機（電動輔助）':{load:'原廠主機標示 150 公斤；此款是站立輔助，未核對吊帶料號。',source:'https://tw.bestcare-md.com/?product/29.html'},
    '耀宏儀器 YAHO::YH207-3 電動移位機':{role:'移位機套組',load:'原廠列附座式吊帶 1 組；未列替換吊帶料號。',source:'https://www.yao-hong.com.tw/product/162',electric:true},
    '耀宏儀器 YAHO::YH207-4 擔架式電動移位機（含磅秤）':{role:'擔架式移位機套組',load:'原廠列擔架式吊帶；磅秤可秤到 300 公斤，不是移位機承重。',source:'https://www.yao-hong.com.tw/product/746',electric:true},
    '耀宏儀器 YAHO::YH207-2 手動移位機':{role:'手動移位機套組',load:'社家署資料列附座式吊帶 1 組；未列替換吊帶料號。',manual:true},
    '其他入口網登錄品牌::穩得福 移位機（含移位帶）':{role:'移位機套組（登錄資料）',load:'登錄品名列含移位帶；主機版本、帶子料號與整組承重請再確認。'},
    '樂輔 Bestcare::PL400H 手動移位機（油壓手動）':{manual:true},
    '強生醫療 Molift::Molift Raiser Pro 魔立站立式移位機':{role:'人力站立輔助（登錄套組含助起帶）',manual:true,load:'助起帶不是懸吊用吊帶。'},
    '弘采介護 Theralife::TL-450LE 電動移位機':{electric:true},
    '弘采介護 Theralife::TL-450TF 攜帶式電動移位機':{electric:true},
    '弘采介護 Theralife::RoMedic Eva450EE 電動移位機':{electric:true},
    '弘采介護 Theralife::RoMedic Vega505EE 電動移位機':{electric:true}
  };
  records[main]={electric:true,model:'PL150NPY',source:'https://tw.bestcare-md.com/?product/20.html'};
  records[sling]={model:'SL-YPH400',role:'移位機配件｜替換吊帶',source:pair.source};
  records[soft]={model:'SL-GPH483',title:'SL-GPH483 高背全身軟布吊帶',role:'移位機配件｜替換吊帶',load:'原廠列軟布、4 個掛點、吊帶標示 180 公斤；未核對相容主機。',source:'https://tw.bestcare-md.com/?product/37.html'};
  records[mesh]={model:'SL-UMH833',role:'移位機配件｜替換吊帶',load:'原廠列透水網布、8 個掛點、吊帶標示 180 公斤；未核對相容主機。',source:'https://tw.bestcare-md.com/?product/36.html'};
  function get(p){return Object.prototype.hasOwnProperty.call(records,p.id)?records[p.id]:{};}
  function exactPair(p){return p.id===main||p.id===sling?pair:null;}
  function other(p){var q=exactPair(p);return q?(p.id===main?{id:sling,model:'SL-YPH400'}:{id:main,model:'PL150NPY'}):null;}
  function oldLicense(p){return p.license===legacy;}
  function oldNote(p){return oldLicense(p)?'原資料字號 '+legacy+' 已註銷；本站未核實此型號的現行字號。請用實機銘牌的完整型號、批號及字號詢問。這不表示整個系列皆受安全警訊影響。':'';}
  function isSling(p){return p.type==='移位機專用吊帶';}
  function rows(p,flag){
    var e=get(p);
    if(isSling(p))return {ltc:'更換吊帶可問 ED08（限購置）；須原以長照購置移位機滿 3 年，不是首次配套。',dis:'可問項次 57 移位機吊帶；曾依身障補助取得移位機滿 3 年，再依個人核定。'};
    if(oldLicense(p)||flag&&flag.restricted)return {ltc:'本型號待確認；請先核對實際配置及現行字號。',dis:'本型號對照項次待確認，請先核對實機。'};
    if(e.manual)return {ltc:'此款為人力／手動設備，不套用電動移位機 ED07。',dis:'可問項次 55 人力型移位機；適用性由評估及核定確認。'};
    if(e.electric)return {ltc:'懸吊式電動移位機可問 ED07（可租可購）；首次配套應含相容吊帶。',dis:'可問項次 56 電動型移位機；依實際配置、評估及核定。'};
    if(/^電動站立式/.test(p.type)&&!p.unk)return {ltc:'站立式能否使用 ED07，請依實際型號及評估向承辦確認。',dis:'可詢問電動型項次 56；本型號及個人適用性待確認。'};
    return {ltc:'本型號給付項目待確認；請先核對主機、動力及配套。',dis:'本型號對照項次待確認；不沿用長照碼別。'};
  }
  function role(p){return get(p).role||(isSling(p)?'移位機配件｜替換吊帶':'');}
  function inquiry(p){
    var q=exactPair(p),e=get(p);
    if(q)return [q.text,q.check,'臺灣原廠配對來源：'+q.source];
    var note=isSling(p)?'本站未核對相容主機。請提供主機、吊架及吊帶完整型號，再確認接頭、尺寸和整組承重。':'如使用吊帶，請確認主機、吊架與吊帶的完整型號及整組承重；不要自行互換。';
    return [e.load,note,oldNote(p)].filter(Boolean);
  }
  window.AT_HOIST_REVIEW={get:get,role:role,isSling:isSling,rows:rows,exactPair:exactPair,other:other,oldLicense:oldLicense,oldNote:oldNote,inquiry:inquiry,legacySource:legacySource,accessoryAlert:accessoryAlert,publicSources:publicSources};
})();
