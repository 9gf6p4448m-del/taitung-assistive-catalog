(function(){
  var cat=AT_CATEGORIES.transfer, source=AT_CATALOG_EVIDENCE;
  var ltcUrl='https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg031113/ch08/type1/gov70/num29/images/Eg01.pdf#page=40';
  var disUrl='https://wd.vghtpe.gov.tw/rc/files/%E8%BA%AB%E5%BF%83%E9%9A%9C%E7%A4%99%E8%80%85%E8%BC%94%E5%85%B7%E8%B2%BB%E7%94%A8%E8%A3%9C%E5%8A%A9%E8%B3%87%E6%BA%90%E6%89%8B%E5%86%8A_1150421%E7%89%88.pdf#page=90';
  var groups=[
    ['ED01','49','移位腰帶','移位腰帶','協助起身或站著換方向','腰帶提供抓握，不是吊起人體的吊帶。請先確認下肢承重、腰圍與操作方式。','帶寬至少 10 公分、至少 4 提把、接觸面無銳利處'],
    ['ED02','51','移位板','移位板','坐著從床換到輪椅等相鄰平面','先確認坐姿能否維持、兩邊高度和空隙，以及照顧者是否需協助。','坐姿用橋板：至少 60 × 20 公分，厚度不超過 1 公分'],
    ['ED03','52','人力移位吊帶','人力移位吊帶','以人力協助翻身或搬移，依型號用途','不是移位機吊帶。先確認能否搬運、所需人數與手法；不要自行用於上下樓。','適用人力搬移且至少 4 提把'],
    ['ED04','53','移位滑墊 A 款','移位滑布','短版滑布、滑墊或組合；依款式看坐姿或床上用途','滑布用於減少摩擦，不等於抬舉吊帶；請核對實際滑動方向、用途和配件。','長寬各至少 50 公分，另核對材質與使用姿勢'],
    ['ED05','54','移位滑墊 B 款','躺式移位滑墊','躺著平移或過床，依型號用途','先請專業人員確認兩個平面的空隙、高差、配套和操作人數。','躺式平移，長至少 170、寬至少 45 公分；另核對結構'],
    ['ED06','50','移位轉盤','移位轉盤','轉方向：站在轉盤上與坐在旋轉墊上不同','站式盤需評估站立承重與平衡；坐式墊不可當站式盤。','上下接觸面都須防滑，厚度不超過 2 公分']
  ];
  var highlighted=[
    ['EZ-900／EZ-910',{name:'EZ-900／EZ-910 多功能移位腰帶',use:'腰帶供照顧者抓握；不是抬人的吊帶',spec:'原廠列 107 × 16／128 × 16 公分，依型號',features:'含可拆胯下帶的是另列的 EZ-900B／910B，不能視為同一版本',limit:'不能用本腰帶抬起使用者；帶寬有資料，提把數與無銳利接觸面未核實'}],
    ['EZ-950',{use:'床上翻身；不當成可抬人的吊帶',spec:'原廠列 160 × 35 公分（±3%）',features:'雙側織帶輔助翻身',limit:'提把數量待確認；不能從翻身用途推定人力搬運'}],
    ['EZ-510',{use:'坐姿用弧形移位板',features:'原廠索引可對到同型號；詳頁讀取不穩，規格不先代填',limit:'完整長、寬、厚度及原廠間距條件待確認'}],
    ['EZ-251',{use:'短版移位滑布',features:'原廠系列頁列 A 款；買前核對尺寸與用途',limit:'未核實完整同配置尺寸',brandPage:true}],
    ['EZ-221',{group:4,use:'長版滑布；原廠列 B 款',features:'原廠系列頁列 B 款，不再混在短版 A 款',limit:'同型號長寬與躺式用途仍須核對',brandPage:true}],
    ['EZ-150',{use:'短版硬式滑墊',features:'原廠系列頁列 A 款',limit:'未核實完整同配置尺寸',brandPage:true}],
    ['EZ-610 Plus',{use:'多功能移轉位滑墊；用途按完整型號核對',features:'原廠現行系列的 EZ-610 未查到與登錄 EZ-610 Plus 為同一配置',limit:'不得沿用沒有 Plus 的規格或補助項目',special:'此型號用途與補助待確認；不能沿用 EZ-610 資料'}],
    ['EZ-100',{use:'長版硬式滑墊',features:'原廠系列頁列 B 款',limit:'完整尺寸與實配待確認',brandPage:true}],
    ['EZ-110',{use:'長版可捲移位滑墊組',features:'原廠系列頁列 B 款',limit:'尺寸、配件與操作人數依實品確認',brandPage:true}],
    ['EZ-410',{use:'站式轉位盤，不是坐墊',features:'原廠列站立式',limit:'站立承重能力與兩面防滑、厚度需分開確認',brandPage:true}],
    ['EZ-300',{use:'坐式旋轉墊，不可當站式盤',features:'原廠列坐式',limit:'厚度和上下防滑規格未核實',brandPage:true}],
    ['TV-116N',{use:'由照顧者抓握的腰帶',spec:'既有同型號資料：M 26–35、L 33–40、XL 40–50 吋腰圍',limit:'帶寬與提把數待確認'}],
    ['TV-106N',{use:'由照顧者抓握的腰帶',spec:'既有同型號資料：M 26–34、L 32–44 吋腰圍',limit:'帶寬與提把數待確認'}],
    ['TV-122',{use:'由兩人操作的搬運帶，不是移位機吊帶',spec:'既有同型號資料：98 × 100 公分（±5%）',limit:'不採用依操作者性別估算的負重；操作能力、提把與實際配置需核對'}],
    ['TV-126 移位',{use:'短板搭配滑布，供坐姿換位置',spec:'同型號資料列短板 60 × 22 公分；滑布 90 × 65 公分',features:'板與布是不同部件',limit:'板厚未核實；板與布不能沿用同一組補助判定',special:'可分別詢問 ED02 移位板、ED04 A 款；不能按套組名稱認定',specialDis:'可分別詢問項次 51 移位板、53 移位滑布；規格待評估'}],
    ['TV-120 Flyer',{use:'TV-120-ST 長版躺式移位滑板，不是短橋板',spec:'供應商列 175 × 48.5 公分（±5%）、載重 130 公斤以下',features:'現行 TV-120-ST 與舊登錄 TV-120 不直接混用',limit:'標稱長 175 公分含公差；請核對實品是否至少 170 公分'}],
    ['TV-123 任我行',{use:'長滑墊套組，附一塊短版移位板',spec:'同型號資料：滑墊 180 × 65 公分（±5%）；附板 60 × 22 公分',features:'短板不是長滑墊；請分開核對結構、用途與厚度',limit:'兩部件不得視為同一補助或一律可申請兩筆'}],
    ['R143（KAB21）',{use:'照顧者自己穿的入浴輔助帶',features:'不是綁在被照顧者身上的移位腰帶；不和 R147／KAB11 混用',limit:'來源腰圍範圍有差異，請確認實品',special:'照顧者穿戴款；不直接對照 ED01，本款項目待確認',specialDis:'照顧者穿戴款；不直接對照項次 49，本款項目待確認'}],
    ['R147（KAB11）',{use:'被照顧者穿戴的入浴輔助帶',spec:'供應商列腰圍約 80–100、大腿圍 50–65 公分；最大體重 80 公斤',features:'X 形胯下帶；不同於照顧者款 KAB21',limit:'提把數、接觸面與個別適配先核對'}],
    ['NS-MAT02',{use:'長版硬式躺式移位滑墊',spec:'品牌原頁 182 × 55 公分；販售／登錄標題另見 58 公分',features:'同型號來源有寬度差異，不用其中一個數字保證實品',limit:'核對購置批次、實際寬度與配置再評估'}],
    ['弘采 Easy Glide',{use:'座位之間使用的短橋板系列',features:'原資料含多種板長；版本不混用',limit:'逐一核對本款長、寬、厚；短版不能沿用長版補助標示'}],
    ['弘采 移位支撐帶',{use:'人力支撐帶，不等同環繞式腰帶',features:'既有登錄資料描述支撐帶；先核對操作方式及型號',limit:'不直接以移位腰帶對照補助',special:'支撐帶的本款對照項目待確認',specialDis:'支撐帶的本款對照項目待確認'}],
    ['弘采 Turn Table',{use:'系列含站式與坐式；先核對是哪一款',features:'不混用兩種轉向用途或尺寸',limit:'需分款核對實品厚度、上下防滑與承重'}],
    ['ZHCN2425',{use:'坐姿雙人操作移位墊',spec:'既有同型號資料列 65 × 47 × 50 公分',features:'有安全扣；不能從「雙人握把」推定提把總數',limit:'未核實最大承重及提把數'}],
    ['ZHCN2010',{use:'坐式旋轉坐墊',spec:'既有同型號登錄：43 × 38.5 公分、厚 2 公分',limit:'上下防滑未核實；不可當站式盤'}],
    ['HA-4710',{use:'由照顧者抓握的移位腰帶',spec:'同型號資料列帶寬 14 公分，腰圍 28–54 吋',features:'原廠列 4 提把',limit:'接觸面及實際尺寸仍須核對；不是抬起人體的吊具'}],
    ['HA-4770',{use:'站立轉向用轉盤，不是旋轉坐墊',spec:'同型號資料列直徑 40.5、厚 1.7 公分',features:'同型號資料列底面止滑；兩面止滑仍需確認',limit:'不可只以厚度判定符合補助'}],
    ['豪紳 翻身移位輔助墊',{use:'人力翻身移位輔助墊',spec:'原廠列 6 拉環與產品承載 200 公斤',features:'數值不是照顧者可抬重量，也不表示可接移位機',limit:'原廠未列尺寸；操作人數和是否適用由專業人員評估'}],
    ['Handy Tube',{use:'管狀減阻滑布；不是移位機吊帶',features:'同系列有不同尺寸，既有政府登錄未辨識版本',limit:'沒有完整型號前，不套用其他尺寸或臥姿補助'}],
    ['TAITUNG 移位滑墊',{use:'A700701 長版躺式移位滑墊',spec:'既有登錄列 180 × 50 公分；供應商同號頁未列尺寸',features:'TAITUNG 是品名片段，不代表臺東現貨',limit:'需核實實物與供應'}]
  ];
  var lookup={};
  function group(p){var r=get(p), i=r&&Number.isInteger(r.group)?r.group:groups.findIndex(function(g){return p.type.indexOf(g[0])>=0;});return groups[i];}
  function get(p){return lookup[p.id]||{};}
  function brief(p){
    var r=get(p),g=group(p);
    return {what:r.use||('類型用途：'+g[4]),difference:r.features||r.spec||'同款規格尚未核實；可用型號及來源詢問，不用類別猜尺寸。',
      check:p.id.indexOf('KAB21')>=0?'請先確認穿戴者是照顧者、實品腰圍及沐浴照護方式。':g[5]};
  }
  function facts(p){
    var r=get(p),g=group(p);
    return [['使用情境',r.use||('類型用途：'+g[4])],['同款尺寸／可比配置',r.spec||'同款數值待確認'],
      ['用途或配備差異',r.features||'同款其餘配備待確認'],['購置前先核對',r.limit||g[6]]];
  }
  function rows(p){
    var r=get(p),g=group(p);
    var lead=(r.brandPage&&/A 款|B 款/.test(r.use+' '+r.features))?'原廠系列標示；對照 ':'類型對照 ';
    return {ltc:r.special||lead+g[0]+' '+g[2]+'（限購置）；本款規格待確認，須評估',
      dis:r.specialDis||(r.special?'本款身障項次待確認':('類型對照項次 '+g[1]+' '+g[3]+'；本款規格待確認，須評估'))};
  }
  function wrong(p,u){
    return /\/display\/EZ-950(?:$|[?#])/.test(u)&&p.id.indexOf('EZ-950')<0 ||
      /\/tv-120-2017(?:$|[?#])/.test(u)&&p.id.indexOf('TV-120')<0 ||
      /[?&]kw=2204(?:&|$)/.test(u)&&p.id.indexOf('ZHCN2204')<0 ||
      /\/b2bd4508dbu000l(?:$|[?#])/.test(u)&&p.id.indexOf('NS-MAT02')<0 ||
      /[?&]id=1640(?:&|$)/.test(u)&&p.id.indexOf('HA-4710')<0;
  }
  var cleared=0;
  cat.items.forEach(function(p){
    var rec=highlighted.find(function(a){return p.id.indexOf(a[0])>=0;});
    if(rec)lookup[p.id]=rec[1];
    var r=get(p),e=source.get(p);
    if(r.name)p.name=r.name;
    if(Number.isInteger(r.group))p.type=cat.types.find(function(x){return x.k.indexOf(groups[r.group][0])>=0;}).k;
    if(!e)return;
    var len=e.links.length;
    e.links=e.links.filter(function(x){return !wrong(p,x.url);});
    if(e.links.length!==len){cleared++;e.reviewCheckedAt='2026-12-11';}
    e.links=e.links.map(function(x){
      if(/product_cg211838\.html/.test(x.url))return Object.assign({},x,{main:false,label:'品牌系列總覽',detail:'不同款式共用頁，不能當本款尺寸或供應證明'});
      return x;
    });
    if(r.brandPage&&!e.links.some(function(x){return x.url==='https://www.gumt.com.tw/products/102';}))
      e.links.push({url:'https://www.gumt.com.tw/products/102',label:'原廠系列頁',main:false,status:'readable',detail:'同頁含多款；請核對型號，不是現貨證明'});
  });
  cat.brands['天群 EZ-GO'].url='https://www.gumt.com.tw/products/102';
  cat.brands['強生醫療'].url='https://www.just4u.tw/';
  cat.brands['樂齡生活代理品牌'].url='https://www.ez66.com.tw/';
  cat.brands['日華國際 感恩使者'].url='https://www.zuhua.com.tw/';
  cat.brands['長陽國際 OO生活輔具'].url='https://www.ourobligation.com.tw/';
  cat.footerNote='分類、來源連結與比較欄更新：2026-12-11。保留同款已知資料；未核實的尺寸、實品配置及臺東供應請先詢問。';
  cat.subtitle='先分清是站著換方向、坐著換座位，還是躺著翻身／過床，再挑輔具。';
  var labels=AT_QUICK_PICK.labels.transfer;
  cat.types.forEach(function(t,i){var g=groups[i];if(g)labels[t.k]=[labels[t.k][0],g[4]+'。'];});
  window.AT_TRANSFER_REVIEW={get:get,group:group,brief:brief,facts:facts,rows:rows,wrong:wrong,repaired:cleared,checkedAt:'2026-12-11',ltcUrl:ltcUrl,disUrl:disUrl};
})();
