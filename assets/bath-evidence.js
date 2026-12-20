(function(){
  // Source evidence overlay only. Original IDs, URLs and product records remain unchanged.
  var items={
    '康揚::好方便 201（CC5050）':{wheel:'none',wheels:'無輪；腳管配防滑腳墊',locks:'不適用（無輪）',pelvic:'原廠頁未明列，待確認',facts:['原廠頁列固定靠背、防滑腳墊及座高調整。'],source:'https://www.karma.com.tw/featured_item/cc5050/'},
    '康揚::保時潔（CC-5051／Ergo Aqua）':{wheel:'none',wheels:'無輪；手冊列四個椅腳及腳墊',locks:'不適用（無輪）',pelvic:'手冊未明列，待確認',facts:['手冊列腳墊防滑、座高調整及可掀扶手。','原廠提醒不可當作移位用凳子；可掀扶手不代表可載人搬運。'],features:['transfer_arm'],source:'https://www.karma.com.tw/download/cc5051/?ind=1726209976717&wpdmdl=46287'},
    '光星 NOVA::AQUA 介護移位型':{wheel:'wheeled',wheels:'有輪；四個5吋防鏽煞車輪',locks:'原廠標四個煞車輪；使用前仍須確認實品鎖定功能',pelvic:'原廠保固卡列骨盆帶；是否隨所購配置附上請確認',facts:['產品頁列四個煞車輪，保固卡另列骨盆帶及可掀式扶手。'],features:['wheels_belt'],source:'https://www.novaortho.com.tw/uploads/sNvkgKigbJysbCul.pdf#page=2'},
    '光星 NOVA::9020 背靠式洗澡椅':{wheel:'none',wheels:'無輪；手冊列四根腳管與防滑腳墊',locks:'不適用（無輪）',pelvic:'手冊未明列，待確認',facts:['原廠手冊已確認背靠、防滑腳墊及座高調整；不再沿用先前「腳墊待查」描述。'],source:'https://www.novaortho.com.tw/uploads/JfAFrDnyyyfMRMQU.pdf#page=1'},
    '光星 NOVA::KING plus 洗澡椅':{wheel:'none',wheels:'無輪；鋁合金椅腳配橡膠防滑腳墊',locks:'不適用（無輪）',pelvic:'原廠頁未明列，待確認',facts:['原廠列防滑腳墊及可調座高；可拆裝扶手不等同已證實供坐姿移位。'],source:'https://www.novaortho.com.tw/product/146'},
    '光星 NOVA::AMiGO 手推移位型':{wheel:'wheeled',wheels:'有輪；5吋前輪、24吋後輪',locks:'原廠保固卡列使用者手煞車；可鎖固輪數未明',pelvic:'原廠頁及保固卡未明列，待確認',facts:['保固卡列可拆式扶手及可外撥、可拆腳架。'],source:'https://www.novaortho.com.tw/uploads/eBcpJSKVSippXBSz.pdf#page=2'},
    '光星 NOVA::Baja 空中傾倒型':{wheel:'wheeled',wheels:'有輪；5吋防鏽煞車輪組',locks:'原廠列煞車輪組；鎖固輪數未明',pelvic:'原廠保固卡明列骨盆帶；出廠配置仍須確認',facts:['保固卡另列胸綁帶、PU擺位頭靠組及可掀式扶手。','原廠列空中傾倒5–25°，不等於仰躺。'],features:['transfer_arm','tilt_complete'],source:'https://www.novaortho.com.tw/uploads/oAtvcGmSRRdDIUUo.pdf#page=2'},
    '耀宏醫療 YAHO::YH125-5 不銹鋼空中傾倒便器椅':{wheel:'wheeled',wheels:'有輪；四個4吋煞車輪',locks:'原廠標四個煞車輪；使用前仍須確認實品鎖定功能',pelvic:'原廠頁未明列，待確認',facts:['可掀扶手、傾倒3–32°；頭頸支撐及胸帶未明，不推定完整附加要件。'],source:'https://www.yao-hong.com.tw/product/752'}
  };
  function info(p){return items[p.id]||{wheel:'unknown',wheels:'輪具待確認',locks:'待確認',pelvic:'待確認',facts:[],source:p.site||p.url};}
  function lines(p){var e=info(p);return ['輪具：'+e.wheels,'鎖輪：'+e.locks,'骨盆帶：'+e.pelvic].concat(e.facts);}
  var cat=window.AT_CATEGORIES.bath;
  cat.emptyText='目前既有資料沒有符合這組條件的款式。請減少條件或查看原廠完整配備；沒有結果不代表市場上沒有或臺東沒有供應。';
  cat.featSubNote='這裡篩選原廠明列的配備組合，不是補助核定。有輪請另用上方輪具選項；煞車輪與骨盆帶的文件標示，仍須核對實品鎖固功能及完整配置。';
  var featureLabels={wheels_belt:'原廠列煞車輪＋骨盆帶（鎖輪仍須確認）',transfer_arm:'原廠列可移開扶手',recline_complete:'原廠列仰躺≥30°＋頭頸支撐＋胸帶',tilt_complete:'原廠列傾倒≥20°＋頭靠＋胸帶'};
  cat.feats=cat.feats.map(function(f){return {k:f.k,l:featureLabels[f.k]||f.l};});
  cat.footerNote='資料及官方規則核對：2026-12-09。本類8款原廠產品不是完整市場或臺東庫存清單；功能證據不等於個人適用性或補助核定。';
  cat.guideHtml='<p><b>產品用途、實物輪具、補助項目是三件不同的事。</b>本頁先以純沐浴、純便盆、便盆／沐浴兩用分組，再獨立查看有輪／無輪；不以輪具推定可領補助。兩用款不自動取得167及168兩筆。本站目前未收錄純便盆椅。</p>'
    +'<h3>長照：EA01 馬桶增高器、便盆椅或沐浴椅</h3><p>限購置，購置價格上限<b>1,200元</b>，最低使用年限<b>3年</b>；不是每人固定領1,200元，亦無因附輪而另加一筆EA01給付。沐浴椅與便盆椅均須有平坦耐壓靠背；無輪者須有防滑腳墊及座高調整。個人給付依身分、評估與核定，不由本頁決定。</p>'
    +'<h3>身障：主體與附加項目分開確認</h3><p>下表金額為最高補助額，均為3年最低使用年限。169–172只能附加於167或168，不能獨立申請，也不能只看名稱或照片自動加總。長照與身障同一項目在最低使用年限內，不得重複領取。</p>'
    +'<table class="diff-table"><thead><tr><th>項次</th><th>最高補助額</th><th>完整規格與申請提醒</th></tr></thead><tbody>'
    +'<tr><td>167 沐浴椅（一般型）</td><td>900元</td><td>平坦耐壓靠背；無輪款須防滑腳墊與座高調整，椅蓋或橫桿不能代替靠背。</td></tr>'
    +'<tr><td>168 便盆椅（一般型）</td><td>1,200元</td><td>主體基本規格同上；兩用不等於可重複申請兩個主體。</td></tr>'
    +'<tr><td>169 附加附輪</td><td>1,000元</td><td>至少2輪可鎖固，且有骨盆安全帶。只有輪子或煞車，證據仍不足。</td></tr>'
    +'<tr><td>170 利於移位之扶手</td><td>1,000元</td><td>扶手可拆、掀或下降以利移位；另有個人條件與下肢無法承重移位者例外。</td></tr>'
    +'<tr><td>171 仰躺</td><td>1,500元</td><td>至少30°，且有頭頸支撐與胸帶；另有個人條件。</td></tr>'
    +'<tr><td>172 空中傾倒</td><td>3,500元</td><td>至少20°，且有頭頸支撐與胸帶；另有個人條件。傾倒不等於仰躺。</td></tr></tbody></table>'
    +'<p>167–169正式基準列「不需評估」，不等於免申請、免審核或可先買。170–172需評估報告書編號4；請由臺東窗口確認文件與個人條件。修正版評估表將便盆用途列EA01-2／168、沐浴用途列EA01-3／167，不能把同一兩用款的對應項目重複計算。</p>'
    +'<p>官方來源：<a href="https://law.moj.gov.tw/LawClass/LawGetFile.ashx?FileId=0000398331&lan=C#page=32">長照現行EA01表 ↗</a>；'
    +'<a href="https://ttshbltc.ttshb.gov.tw/ttshb/file/unit/112/%E8%A1%9B%E7%A6%8F%E9%83%A8%E5%87%BD%E9%87%8B-%E9%A6%AC%E6%A1%B6%E5%A2%9E%E9%AB%98%E5%99%A8%E3%80%81%E4%BE%BF%E7%9B%86%E6%A4%85%E6%88%96%E6%B2%90%E6%B5%B4%E6%A4%85%28EA01%29%EF%BC%8C%E5%85%B6%E8%A6%8F%E6%A0%BC%E5%8F%8A%E5%8A%9F%E8%83%BD%E8%A6%8F%E7%AF%84%E7%96%91%E7%BE%A91%E6%A1%88.pdf">衛福部EA01規格函釋（臺東公告） ↗</a>；'
    +'<a href="https://law.moj.gov.tw/LawClass/LawGetFile.ashx?FileId=0000326887&lan=C#page=75">身障167–172基準表 ↗</a>；'
    +'<a href="https://www.newtaipeipt.org.tw/uploads/4ef8c2e610c9e4c050bb9924de3633af.pdf#page=22">衛福部1141963386B修正版評估表 ↗</a>。</p>';
  window.AT_BATH_INFO={items:items,info:info,lines:lines,checkedAt:'2026-12-09'};
})();