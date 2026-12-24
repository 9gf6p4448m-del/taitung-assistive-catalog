(function(root){
'use strict';
const shop=(name,place,phone)=>({name,place,phone});
const geng=shop('更生醫療儀器','臺東市長沙街 176 號','089341097');
const dong=shop('東美醫療器材行','臺東市博物館路 3-2 號','0958597976');
const an=shop('安康健康生活館','臺東市長沙街 186 號','089331067');
const ke=shop('東科醫療儀器材料行','臺東市開封街 346 號','089322555');
const karma={kind:'品牌經銷點',url:'https://www.karma.com.tw/store-6/',shops:[geng]};
const nova={kind:'品牌銷售據點',url:'https://www.novaortho.com.tw/store?county=19'};
const heng={kind:'品牌經銷點',url:'https://www.hengshen-tw.com/custom_124618.html',shops:[geng,ke]};
const oem='https://www.novaortho.com.tw';
const novaForearm=(product)=>({kind:'原廠列出的同款銷售據點',url:oem+'/store?category=10&product='+product+'&subcategory=24'});
const hengBook='https://drive.google.com/file/d/1gYyrBNJRyJNDPDBdGuvhRpve19yczOpM/view?usp=sharing';
const front5={id:'光星 NOVA::4080 推推GO 5 前兩輪助行器',brand:'光星 NOVA',name:'4080 推推GO 5 前兩輪助行器',model:'4080 推推GO 5',type:'前兩輪助行器',searchAliases:['4080 GO5','推推GO 5','五吋前兩輪']};
const frontRh={id:'感恩使者::ZHCN1921-2 健步前兩輪助行器',brand:'感恩使者',name:'ZHCN1921-2 健步前兩輪助行器',model:'ZHCN1921-2',type:'前兩輪助行器',searchAliases:['日華國際','感恩使者','ZHCN1921-2']};
const extraItems={walker:[front5,frontRh],hoist:root.AT_DM_HOIST?.extras||[],transfer:root.AT_DM_TRANSFER?.extras||[],mattress:root.AT_DM_MATTRESS.extra,cushion:root.AT_DM_CUSHION.extra,scooter:root.AT_DM_SCOOTER.extra};
const exact={
  [frontRh.id]:{model:frontRh.model,url:'https://www.zuhua.com.tw/page/product/show.aspx?kind=69&lang=TW&num=247&page=1',label:'看臺灣進口商產品頁（選項 ②）',
    manual:'https://www.zuhua.com.tw/upload/web/images/ZHCN1921/zhcn1921-%e5%81%a5%e6%ad%a5%e5%8a%a9%e8%a1%8c%e5%99%a8-2025_%e7%b6%b2%e8%b7%af%e4%b8%8a%e6%9e%b6%e7%94%a8dm_%e6%95%b4%e9%a0%81.jpg',
    manualLabel:'看進口商尺寸圖（選項 ②）',facts:['地面到握把頂 81–86 公分','前方兩個 5 吋定向輪；後方是橡膠止滑腳套','底部寬 52 公分、深 41 公分',''],
    note:'僅選項 ② ZHCN1921-2，採臺灣進口商 2025 尺寸圖；產品頁預設為另一個輪組，請切到選項 ②。'},

  '光星 NOVA::4080 推推GO 3.5 前兩輪助行器':{model:'4080 推推GO 3.5',url:oem+'/product/174',
    facts:['展開整體高 84–94 公分','前兩個 3 吋定向輪；後腳是止滑套管','下壓止滑；可收合','120 公斤'],
    note:'原廠列的是展開整體高度，不當成握把高度。'},
  [front5.id]:{model:front5.model,url:oem+'/product/122',manual:oem+'/uploads/iTiIDeLjQOYAnLFQ.pdf',manualLabel:'看原廠使用說明 PDF',dealer:{kind:'原廠提供同款查詢入口',url:oem+'/store?category=4&product=122&subcategory=36'},
    facts:['原廠手冊：展開全高 80–90 公分','前兩個 5 吋定向輪；後腳是止滑套管','收合 67.5 × 13.5 × 83 公分（寬 × 深 × 高）','120 公斤'],
    note:'GO 5 的兩種顏色是同一款，未拆成兩筆。原廠產品頁另列「調整高度 82–92 公分」，標示不同，不與手冊展開全高混用；兩者都不拿來當握把高度。'},

  '恆伸::ER2006 可調式腋下拐杖':{model:'ER2006',url:'https://www.hengshen-tw.com/hot_528431.html',label:'看恆伸原廠型錄入口',
    manual:hengBook+'#page=12',manualLabel:'看原廠型錄 PDF（印刷頁 10）',facts:['原廠列整體高度 99–147 公分','腋下拐；寬 20 公分','原廠列淨重 1.8 公斤',''],note:'原廠另列適用身高 135–185 公分，不是拐杖高度。'},

  '光星 NOVA::7752 標準型前臂拐杖':{model:'7752',url:oem+'/product/25',manual:oem+'/uploads/AZYPBlZjclMVlFPn.pdf',manualLabel:'看原廠使用手冊 PDF',dealer:novaForearm(25),
    facts:['握把 62–85 公分','前臂托環、單點腳墊','橡膠握把；原廠列重量 0.7 公斤','120 公斤']},
  '光星 NOVA::7801 工學握把前臂拐杖':{model:'7801',url:oem+'/product/26',manual:oem+'/uploads/fXiApRSHuEMiLmut.pdf',manualLabel:'看原廠使用手冊 PDF',dealer:novaForearm(26),
    facts:['握把 58–80 公分','前臂托環、單點腳墊','工學握把分左右手；原廠列重量 0.9 公斤','120 公斤'],note:'左手 B7801SA-L，右手 B7801SA-R，詢問時請報正確版本。'},
  '光星 NOVA::7815 旋轉握把前臂拐杖':{model:'7815',url:oem+'/product/27',manual:oem+'/uploads/wvYyIIohnthUrSWl.pdf',manualLabel:'看原廠使用手冊 PDF',dealer:novaForearm(27),
    facts:['握把 75–100 公分','前臂托環、單點腳墊','旋轉握把分左右手；原廠列每支 0.75 公斤','120 公斤'],note:'左手 B7815PD-L，右手 B7815PD-R，詢問時請報正確版本。'},
  '耀宏儀器 YAHO::YH127 不鏽鋼四腳拐杖':{model:'YH127',url:'https://www.yao-hong.com.tw/product/269',contact:'https://www.yao-hong.com.tw/contactus',
    facts:['原廠列高度 71–87 公分','四腳小底座（原廠標示小 K 爪 22 公分）','不鏽鋼主體、四個塑膠腳套','']},
  '恆伸::ER2037 小底座四腳拐杖':{model:'ER2037',url:'https://www.hengshen-tw.com/product_1406297.html',manual:hengBook+'#page=12',manualLabel:'看原廠型錄 PDF（印刷頁 10）',
    facts:['原廠列高度 78–101 公分','四腳小爪，底座 20 × 15 公分','問號型，鋁合金；淨重 0.8 公斤','']},

  '康揚::旅弧':{
    model:'KM-2501',url:'https://www.karma.com.tw/featured_item/km-2501/',
    config:'14 吋後輪；原廠標示總重 8.6／8.8 公斤，依座寬而異',
    facts:['有效座寬 40／45 公分；有效座深 42 公分','56／61 公分（依有效座寬 40／45 公分）','收合寬 27.5／28 公分（同一配置順序）','100 公斤'],
    note:'依康揚同型號臺灣規格表；採有效座深，與原廠的宣稱座深不同。'
  },
  '康揚::旅弧2':{
    model:'KM-2512',url:'https://www.karma.com.tw/featured_item/km-2512/',
    config:'20 吋後輪、腳靠可拆；原廠標示總重 10.9 公斤',
    facts:['有效座寬 45 公分；有效座深 43 公分','64.5 公分','收合寬 29.5 公分','100 公斤'],
    note:'依康揚同型號臺灣規格表；採有效座深，與原廠的宣稱座深不同。'
  },
  '康揚::仰樂多515':{
    model:'KM-1520.3T',url:'https://www.karma.com.tw/featured_item/km-1520-3t-2/',
    manual:'https://www.karma.com.tw/download/manual_km-1520-3t_vip-515/?wpdmdl=3017',manualLabel:'看原廠使用手冊',
    video:'https://www.karma.com.tw/karma-academy/vip515-howtoprepare/',
    config:'空中傾倒（座墊角度 1–37°）、後掀式可調高扶手；不當作椅背仰躺',
    facts:['訂購座寬 16／18 吋（有效 47.5／52 公分）；座深 41.5 公分（有效 42 公分）','14 吋後輪 63.5／68 公分；20 吋後輪 66／71 公分，各依訂購座寬 16／18 吋','14 吋後輪收合寬 35 公分；20 吋收合寬 37.5 公分','115 公斤'],
    note:'採原廠臺灣規格第 27 版（2026-04-23）；後輪大小會改變通過門口與收折所需寬度。'
  },
  '祥巽::MF-5620A-AB':{model:'MF-5620A-AB',url:'https://sanction.com.tw/products/cw-5620da-ab',
    config:'8 吋前輪／22 吋後輪；扶手可後掀、腳靠可外撥拆卸；淨重 13 公斤',
    facts:['座寬 16／18 吋；座深 42 公分','','椅背可折，原廠未列收折寬','100 公斤'],
    note:'依原廠頁面品名辨識：網址沿用舊字樣，不能把 MF-5220A-AB 或其他輪徑版本的尺寸套進來。'},
  '祥巽::MF-5220A-AB':{model:'MF-5220A-AB',url:'https://sanction.com.tw/products/mf-5220',
    config:'8 吋前輪／16 吋後輪；扶手可後掀、腳靠可外撥拆卸；淨重 12 公斤',
    facts:['座寬 16／18 吋；座深 42 公分','','椅背可折，原廠未列收折寬','100 公斤'],
    note:'資料是原廠頁標示的 MF-5220A-AB，與 22 吋後輪款分開。'},
  '祥巽::9D22':{model:'9D22',url:'https://sanction.com.tw/products/luxury-wheelchair-9d22',
    config:'22 吋後輪、固定扶手、腳踏板可旋轉；淨重 11.8 公斤',
    facts:['座寬 16／18 吋；座深 38 公分','','椅背可折，原廠未列收折寬','80 公斤（包含加掛的物品）']},

  '康揚::舒弧3':{model:'ERG 3',url:'https://www.karma.com.tw/featured_item/ergo3/',dealer:{kind:'原廠列出的同款體驗門市',shops:[an]},facts:[
    '標稱座寬 41／46 公分；座深 43.5 公分','14 吋後輪：57.5／62.5 公分；20 吋：59.5／64.5 公分，各依座寬','可收折；快拆與固定輪的收折尺寸不同','115 公斤'],note:'原廠列利於移位功能；後輪尺寸與快拆／固定版本請另核對。'},
  '康揚::KM-2500':{model:'KM-2500',url:'https://www.karma.com.tw/featured_item/km-2500/',facts:[
    '標稱座寬 42／47 公分；座深 40 公分','55／60 公分，依座寬','收折 74 × 25 × 68 公分','100 公斤'],note:'僅 KM-2500，與 KM-2500L 不同。'},
  '光星 NOVA::Caneo S 調整移位型手動輪椅(鼓剎版)':{model:'Caneo S 鼓剎版',url:oem+'/product/5',dealer:{kind:'原廠列出的同款銷售據點',url:oem+'/store?category=2&product=5&subcategory=3',shops:[geng,dong]},facts:[
    '座寬 36／39／42／45／48／51 公分；座深 41／44 公分','座寬加 21 公分','折背並拆腳踏與後輪後，收折寬 36 公分','125 公斤；48／51 公分座寬為 150 公斤'],note:'尺寸和承重依原廠配置；確認同款與鼓剎版本。'},
  '光星 NOVA::4081 標準型無輪助行器':{model:'4081',url:oem+'/product/28',manual:oem+'/uploads/fuFkKkEBCIUCpMOI.pdf',dealer:{kind:'原廠列出的同款銷售據點',url:oem+'/store?category=4&product=28&subcategory=10',shops:[geng,shop('杏一臺東東基門市','臺東市杭州街 263 號','089349969'),shop('杏一臺東東醫門市','臺東市五權街 1 號','089341137'),shop('杏一臺東馬偕門市','臺東市長沙街 190 號 1 樓','089348147'),shop('杏一臺東馬偕院內門市','臺東市長沙街 303 巷 1 號 1 樓','089345182')]},facts:['握把 76–86 公分','四腳無輪','可折疊，收合厚 10 公分','100 公斤']},
  '光星 NOVA::2060 經典調整手杖':{model:'2060',url:oem+'/product/19',manual:oem+'/uploads/cQlRYemvlhUigyhM.pdf',dealer:{kind:'原廠列出的同款銷售據點',url:oem+'/store?category=3&subcategory=8&product=19',shops:[geng,dong]},facts:['原廠標示 74–103 公分','單點杖','10 段高度調整','120 公斤']},
  '恆伸::ER3428 ㄇ型無輪助行器':{model:'ER3428',url:'https://www.hengshen-tw.com/product_1406307.html',manual:hengBook+'#page=14',manualLabel:'看原廠型錄 PDF（印刷頁 12）',facts:['原廠列高度 73–85 公分','標準四腳無輪；總寬 58 公分，最小內寬 44 公分','淨重 2.2 公斤；加裝配件請核對版本',''],note:'型錄寫「高度」，未特別標成握把高度；原廠另列適用身高 150–170 公分。'},
  '恆伸::ER3133 R型無輪助行器':{model:'ER3133',url:'https://www.hengshen-tw.com/product_1406305.html',manual:hengBook+'#page=14',manualLabel:'看原廠型錄 PDF（印刷頁 12）',facts:['上握把 73–85 公分；下握把 47–59 公分','標準四腳無輪；總寬 58 公分，最小內寬 44 公分','R 型助起；淨重 2.5 公斤',''],note:'原廠另列適用身高 150–170 公分，不是握把高度。'},
  '恆伸::ER2041 摺疊手杖':{model:'ER2041',url:'https://www.hengshen-tw.com/product_1406298.html',facts:['','單支杖','鋁合金，可摺疊','']}
};
const names={wheelchair:'手動輪椅',power:'電動輪椅',walker:'拐杖／助行器',bath:'沐浴椅／便盆椅',hoist:'移位機／吊帶',transfer:'人力移位輔具',smart:'智慧科技輔具',bed:'居家照顧床',mattress:'氣墊床',cushion:'輪椅坐墊',scooter:'電動代步車'};
// Confirmed against the government's product-page title, not the order of the product cards.
const exactSFAA={
 '康揚::旅弧':'2c90e4c76e7cc273016e7cc3b9240f03',
 '康揚::旅弧2':'2c90e4c76e7cc273016e7cc3ba1d122c'
};
const compareLabels={wheelchair:['座寬／座深','整車寬／收折','配備與調整','最大載重'],walker:['高度規格','底座／支撐','操作／收合','最大載重']};
const labels={wheelchair:['座寬／座深','整車寬','收折／操作','最大載重'],walker:['可調高度','底座／支撐','操作／收合','最大載重']};
const groups={walker:['全部','拐杖','助行器','帶輪助步車','步態訓練器']};
function group(p){return /拐杖/.test(p.type)?'拐杖':/步態訓練器/.test(p.type)?'步態訓練器':/帶輪型助步車|帶輪助步車或購物車/.test(p.type)?'帶輪助步車':'助行器';}
function scope(cat,p){if(cat==='scooter')return !!root.AT_DM_SCOOTER.get(p);if(p.portal8)return true;return (cat==='wheelchair'&&p.type==='手動輪椅')||(cat==='power'&&p.type==='電動輪椅')||cat==='walker'||cat==='bath'&&!!root.AT_DM_BATH.review(p)||cat==='hoist'&&!!root.AT_DM_HOIST.get(p)||cat==='transfer'&&!!root.AT_DM_TRANSFER.get(p)||cat==='smart'&&['rent','purchase','reference'].includes(p.statusGroup)||cat==='bed'&&!!root.AT_DM_BED.get(p)||cat==='mattress'&&!!root.AT_DM_MATTRESS.get(p)||cat==='cushion'&&!!root.AT_DM_CUSHION.get(p);}
const powerAudit=p=>root.AT_POWER_AUDIT.get(p);
const powerSpec=p=>root.AT_POWER_COMPARE.get(p);
const powerFacts=p=>root.AT_POWER_COMPARE.facts(p).map(([k,v])=>[k,v==='本站未核對同配置'?'尚未核對同型號、同配置':v]);
function hasSpecs(cat,p){if(cat==='scooter')return !!root.AT_DM_SCOOTER.get(p)&&!root.AT_DM_SCOOTER.get(p).regOnly;return cat==='cushion'?!!root.AT_DM_CUSHION.get(p):cat==='mattress'?!!root.AT_DM_MATTRESS.get(p):cat==='power'?!!powerSpec(p)&&!p.govOnly:!!exact[p.id]||!!root.AT_GAP_V74?.filled?.(p);}
const powerSubsidy=p=>root.AT_DM_POWER_POLICY.subsidy(p);
function dealer(p){
 const sc=root.AT_DM_SCOOTER.get(p);if(sc)return sc.dealer||null;
 if(p.type==='電動輪椅'){
  if(p.govOnly||!powerSpec(p))return null;
  if(p.id==='光星 NOVA::Caneo RX 電動輪椅 收合型')return {kind:'原廠列有同款銷售據點',url:oem+'/store?category=1&subcategory=1&product=3'};
  if(p.brand==='康揚')return {kind:'原廠品牌據點（含電動指定經銷查詢）',url:karma.url};
  return p.brand==='光星 NOVA'?nova:null;
 }
 const x=exact[p.id],v=x&&x.dealer;
 if(v)return {...v,url:v.url||x.url};
 if(p.govOnly||(root.AT_CATALOG_EVIDENCE.get(p)||{}).restricted)return null;
 return p.brand==='康揚'?karma:p.brand==='光星 NOVA'?nova:p.brand==='恆伸'?heng:null;
}
function model(cat,p){
 if(cat==='scooter')return root.AT_DM_SCOOTER.get(p)?.model||'';
 if(cat==='cushion')return root.AT_DM_CUSHION.get(p)?.model||'';
 if(cat==='mattress')return root.AT_DM_MATTRESS.get(p)?.model||'';
 if(cat==='bed')return root.AT_DM_BED.get(p)?.model||'';
 if(cat==='transfer')return root.AT_DM_TRANSFER.get(p)?.model||'';
 if(cat==='hoist')return root.AT_DM_HOIST.get(p)?.model||'';
 if(cat==='bath')return root.AT_DM_BATH.model(p);
 if(cat==='power')return powerAudit(p)?.model||p.model||'';
 const x=exact[p.id],manual=cat==='wheelchair'&&root.AT_MANUAL_COMPARE.get(p);
 return x?.model||p.model||manual?.model||'';
}
function facts(cat,p){
 if(cat==='scooter')return root.AT_DM_SCOOTER.facts(p);
 if(cat==='cushion')return root.AT_DM_CUSHION.facts(p);
 if(cat==='mattress')return root.AT_DM_MATTRESS.facts(p);
 if(cat==='bed')return root.AT_DM_BED.facts(p);
 if(cat==='smart')return root.AT_DM_SMART.facts(p);
 if(cat==='transfer')return root.AT_DM_TRANSFER.facts(p);
 if(cat==='hoist')return root.AT_DM_HOIST.facts(p);
 if(cat==='bath')return root.AT_DM_BATH.facts(p);
 if(cat==='power')return powerFacts(p);
 const e=root.AT_CATALOG_EVIDENCE.get(p)||{},x=exact[p.id];
 if(x)return x.facts.map((v,i)=>[labels[cat][i],v||'尚未核對']).concat(x.config?[['配備與調整',x.config]]:[]);
 if(e.restricted)return [['型號與配置','尚未核對，請以實品與原來源為準']];
 return root.AT_PUBLIC_REVIEW.compareFacts(p,root.AT_CATEGORIES[cat]).map(([k,v])=>[k,/^(?:資料待確認|未核實|本站未核對)/.test(v)&&v.length<17?'尚未核對':v]);
}
// Align shared columns without mistaking seat height for handle height, or standard options for confirmed equipment.
function comparisonFacts(cat,p){
 if(cat==='scooter')return root.AT_DM_SCOOTER.facts(p);
 if(cat==='cushion')return root.AT_DM_CUSHION.facts(p);
 if(cat==='mattress')return root.AT_DM_MATTRESS.facts(p);
 if(cat==='bed')return root.AT_DM_BED.facts(p);
 if(cat==='smart')return root.AT_DM_SMART.facts(p);
 if(cat==='transfer')return root.AT_DM_TRANSFER.facts(p);
 if(cat==='hoist')return root.AT_DM_HOIST.facts(p);
 if(cat==='bath')return root.AT_DM_BATH.facts(p);
 if(cat==='power')return powerFacts(p);
 const x=exact[p.id],raw=new Map(facts(cat,p));
 const fetch=k=>raw.get(k)||'';
 const useful=x=>x&&x!=='尚未核對';
 let values;
 if(cat==='wheelchair'){
  const pick=(...keys)=>keys.map(fetch).find(v=>useful(v))||'';
  const seat=pick('座寬／座深')||[pick('座寬')&&'座寬：'+pick('座寬'),pick('座深')&&'座深：'+pick('座深')].filter(Boolean).join('；');
  const joined=x?[(useful(x.facts[1])?'整車寬：'+x.facts[1]:''),useful(x.facts[2])?x.facts[2]:''].filter(Boolean).join('；'):pick('整車寬／收折','車身／收合寬度')||[pick('整車寬','總寬'),pick('收合寬','收折')].filter(Boolean).join('；');
  const config=pick('配備與調整','配置與調整','椅背／座姿調整')||[pick('後輪')&&'後輪：'+pick('後輪'),pick('移位時的腳靠')&&'腳靠：'+pick('移位時的腳靠')].filter(Boolean).join('；');
  values=[seat,joined,config,pick('最大載重','最大承重','最大荷重')];
 }else {
  const mixed=fetch('握把高度／座高');
  const cane=caneReview(p), extra=new Map(cane?.extra||[]);
  if(cane){
   values=[
    [extra.get('杖高'),extra.get('調整高度'),extra.get('杖身調整高度'),extra.get('握把調整')&&'握把另調：'+extra.get('握把調整')].filter(Boolean).join('；')||fetch('可調高度')||(useful(mixed)&&!/^可摺疊/.test(mixed)?mixed:''),
    extra.get('底座')||fetch('底座／支撐')||fetch('底座／支撐方式')||fetch('底座'),
    fetch('操作／收合')||fetch('左右手／收折／煞車')||fetch('主體／手把'),
    extra.get('最大承重')||extra.get('最大荷重')||fetch('最大載重')
   ];
  }else values=[fetch('可調高度')||(useful(mixed)?'原資料（握把或座高）：'+mixed:''),fetch('底座／支撐')||fetch('底座／支撐方式'),fetch('操作／收合')||fetch('左右手／收折／煞車'),fetch('最大載重')];
 }
 return compareLabels[cat].map((label,i)=>[label,values[i]||'尚未核對']);
}
function sources(cat,p){
 if(cat==='scooter')return root.AT_DM_SCOOTER.sources(p);
 if(cat==='cushion')return root.AT_DM_CUSHION.sources(p);
 if(cat==='mattress')return root.AT_DM_MATTRESS.sources(p);
 if(cat==='bed')return root.AT_DM_BED.sources(p);
 if(cat==='smart')return root.AT_DM_SMART.sources(p);
 if(cat==='transfer')return root.AT_DM_TRANSFER.sources(p);
 if(cat==='hoist')return root.AT_DM_HOIST.sources(p);
 if(cat==='bath')return root.AT_DM_BATH.sources(p);
 if(cat==='power'){
  const audit=powerAudit(p), spec=powerSpec(p), reg=root.AT_POWER_AUDIT.registered[p.id];
  if(!audit)return [];
  const links=[];
  if(spec)links.push({url:spec.url,label:spec.sourceType?'看'+spec.sourceType:/\.pdf(?:#|$)/i.test(spec.url)?'看原廠同型號手冊或型錄':'看原廠同型號產品頁'});
  if(p.id==='光星 NOVA::Caneo RX 電動輪椅 收合型')links.push({url:oem+'/product/view/3',label:'看原廠同型號產品頁'});
  const policy=root.AT_DM_POWER_POLICY.get(p);
  if(policy&&!links.some(s=>s.url===policy.url))links.push({url:policy.url,label:'看原廠型錄的補助分類'});
  if(reg)links.push({url:reg[1],label:'看輔具資源入口網的同型號登錄'});
  return links;
 }
 const x=exact[p.id],ev=root.AT_CATALOG_EVIDENCE.get(p)||{},manual=cat==='wheelchair'&&root.AT_MANUAL_COMPARE.get(p);
 const a=[];
 if(x){a.push({url:x.url,label:x.label||'看同型號原廠規格與照片'});if(x.manual)a.push({url:x.manual,label:x.manualLabel||'看原廠 PDF 型錄'});if(x.video)a.push({url:x.video,label:'看原廠同型號操作影片'});}
 else if(manual?.url&&!ev.restricted)a.push({url:manual.url,label:'看此款規格來源'});
 if(exactSFAA[p.id])a.push({url:'https://newrepat.sfaa.gov.tw/home/pavs/product/detail/'+exactSFAA[p.id],label:'看輔具資源入口網的同型號資料'});
 (ev.links||[]).filter(s=>s.main&&!/補助|給付|法規|基準|附表/.test(s.label)).forEach(s=>{
  if(exactSFAA[p.id]&&(/newrepat\.sfaa\.gov\.tw/.test(s.url)||(/karma\.com\.tw\/(?:product|featured_item)\//.test(s.url))))return;
  if(!a.some(x=>x.url===s.url))a.push({url:s.url,label:/登錄/.test(s.label)?'看官方產品登錄':'查看產品資料來源'});
 });
 if(!a.length){const url=ev.links?.find(s=>/品牌|原廠/.test(s.label))?.url;if(url)a.push({url,label:'看品牌資料（非同型號證明）'});}
 return a.filter(s=>/^https:\/\//.test(s.url)).slice(0,4);
}
const featureGroups={
 wheelchair:[['fold','可收折'],['transfer','方便移位'],['recline','椅背可仰躺'],['tilt','整張座椅可傾倒'],['position','有擺位支撐']],
 cane:[['height','可調高度'],['fold','可折疊收納'],['quadsmall','小底座'],['quadlarge','大底座'],['grip','握把可獨立調高低'],['handed','握把分左／右手'],['rotate','握把可旋轉'],['shock','有吸震設計']],
 walk:[['nowheel','無輪'],['fronttwo','前兩輪']],
 roll:[['fourwheel','四輪']]
};
const walkerFeatureGroup={'拐杖':'cane','助行器':'walk','帶輪助步車':'roll'};
const moveIds=new Set(['康揚::仰樂多515','康揚::舒弧3','康揚::KM-8520','康揚::KM-8520X','康揚::潛隨挺502','祥巽::MF-5620A-AB','祥巽::MF-5220A-AB','光星 NOVA::Caneo S 調整移位型手動輪椅(鼓剎版)']);
const novaPosition='光星 NOVA::NOVARC 擺位型輪椅';
const novaTransfer='光星 NOVA::Caneo S 調整移位型手動輪椅(鼓剎版)';
const typeSources={
 [novaPosition]:'https://www.novaortho.com.tw/product/125',
 [novaTransfer]:'https://www.novaortho.com.tw/product/view/5'
};
const positionNotes={
 [novaPosition]:'原廠列為擺位型輪椅，請核對支撐配備。',
 '康揚::仰樂多2':'原廠另列頭靠，請核對實際配置。',
 '康揚::擺變袋鼠 (Flexx Adapt)':'原廠列可搭配擺位支撐，請核對選配。'
};
const wheelTypes=[
 ['b','一般輕量型'],['c','量身訂製型'],['position','擺位型'],['active','高活動型'],
 ['transfer','調整移位型'],['recline','高背仰躺型'],['basic','一般基本型'],['bc','型式依配置'],['a','非輕量型'],['unknown','其他手動輪椅']
];
function wheelBase(p){
 if(p.govOnly||p.unk||(root.AT_CATALOG_EVIDENCE.get(p)||{}).restricted)return 'unknown';
 if(['B','BA','BAB','BAC','BABC+D'].includes(p.ltc))return 'b';
 if(['C','CA','CABC+ACD'].includes(p.ltc))return 'c';
 if(p.ltc==='B/C+A')return 'bc';
 return p.ltc==='A'?'a':'unknown';
}
function wheelReview(p){return root.AT_DM_WHEEL_REVIEW?.[p.id]||null;}
function wheelType(p){
 if(p.govOnly||(root.AT_CATALOG_EVIDENCE.get(p)||{}).restricted)return 'unknown';
 if(wheelReview(p))return wheelReview(p).k;
 if(p.id===novaPosition)return 'position';
 if(p.id===novaTransfer)return 'transfer';
 if(p.disTags?.includes('高活動型')&&root.AT_MANUAL_COMPARE.get(p))return 'active';
 return wheelBase(p);
}
function wheelTypeLabel(p){return wheelTypes.find(([k])=>k===wheelType(p))[1];}
function wheelAdd(p){
 const v=root.AT_WHEEL_ADD_VERIFIED?.[p.id];
 return v&&wheelBase(p)!=='unknown'&&p.ltc===v.legacy?v.key:'';
}
const wheelAddTitles={a:'A 利於移位',ab:'A 利於移位＋B 椅背可仰躺',ac:'A 利於移位＋C 整張座椅可傾倒',abc:'A 利於移位＋B 椅背可仰躺＋C 整張座椅可傾倒',variants:'依配置：CP32 為 A＋C；CP33 為 A＋B＋C'};
function wheelAddLabel(p){return wheelAddTitles[wheelAdd(p)]||'';}
function wheelSubsidy(p){
 const missing='同型號補助項目尚未核對';
 if(p.govOnly||(root.AT_CATALOG_EVIDENCE.get(p)||{}).restricted)return [['長照',missing],['身障',missing]];
 const map={
  a:['EC01（A 款，非輕量化量產型）','項次 4（非輕量化量產型）'],
  b:['EC02（B 款，輕量化量產型）','項次 5（輕量化量產型）'],
  c:['EC03（C 款，量身訂製型）','項次 6（客製型）'],
  bc:['EC02（B 款）或 EC03（C 款），依配置擇一','項次 5（輕量化量產型）或 6（客製型），依配置擇一']
 };
 const base=wheelBase(p), add=wheelAdd(p), v=map[base];
 let ltc=missing,dis=missing;
 if(v&&add){
  const x={a:['EC04','7'],ab:['EC04、EC05','7、8'],ac:['EC04、EC06','7、9'],abc:['EC04、EC05、EC06','7、8、9']}[add];
  ltc='本體 '+v[0]+'；'+(x?'附加 '+x[0]:'CP32 附加 EC04、EC06；CP33 附加 EC04、EC05、EC06');
  dis='本體 '+v[1]+'；'+(x?'附加項次 '+x[1]:'CP32 附加項次 7、9；CP33 附加項次 7、8、9');
 }else{
  if(v&&['A','B','C'].includes(p.ltc)&&!p.vend)ltc=v[0];
  if(!p.unk&&p.dis==='非輕量化量產型')dis=map.a[1];
  if(!p.unk&&p.dis==='輕量化量產型')dis=map.b[1];
  if(!p.unk&&/^(客製型|量身訂製型)$/.test(p.dis))dis=map.c[1];
  if(wheelType(p)==='active'&&p.dis==='高活動型輪椅-基礎型')dis='項次 10（高活動型輪椅・基礎型）';
  if(wheelType(p)==='active'&&p.dis==='高活動型輪椅-進階型')dis='項次 11（高活動型輪椅・進階型）';
 }
 return [['長照',ltc],['身障',dis]];
}

const fourWheelIds=new Set(['台灣製造與其他入口網品牌::均佳 JK-005 鋁合金四輪助行車（一般型）','樂齡生活代理品牌::Eurovema S7 步行助行器（Discovery／Compact）']);
const caneTypes={'單點拐杖':'single','四腳拐杖':'quad','前臂拐杖':'elbow','腋下拐杖':'underarm'};
const caneKinds=[['single','單點手杖'],['quad','四腳拐杖'],['elbow','前臂拐杖'],['underarm','腋下拐杖']];
const mobilityGroup='助行器／助步車';
const mobilityKinds=[['none','無輪助行器'],['two','前兩輪助行器'],['four','四輪助步車'],['fore','前臂支撐助步車'],['rear','後拉式助行器'],['cart','散步購物車']];
const mobilityFeatures=[['H','握把／高度可調'],['F','可收折'],['S','有座椅'],['B','有煞車'],['P','有駐車固定'],['D','後腳下壓止滑']];
const mobilityLabels=['握把高度','展開整車高度','座面高度','前臂台／扶手高度','煞車／止滑','使用者承重'];
function walkReview(p){return root.AT_DM_MOBILITY_REVIEW?.[p.id]||null;}
function mobilityKind(p){return walkReview(p)?.k||'';}
function mobilityLabel(p){return mobilityKinds.find(([k])=>k===mobilityKind(p))?.[1]||'型式待核對';}
function walkFields(p){
 const r=walkReview(p);if(!r)return [];
 const f=r.fields;
 return [f[0],f[1],f[2],r.arm||'',f[3]||(r.flags.includes('D')?'後腳下壓止滑；非手煞車':r.k==='none'?'無輪，沒有輪煞可比較':''),f[4]].map((v,i)=>[mobilityLabels[i],v||'尚未核對']);
}
function matchesGroup(p,g){return g===mobilityGroup?(!!walkReview(p)||group(p)==='助行器'||group(p)==='帶輪助步車'):group(p)===g;}
const directoryGroups=['全部','拐杖',mobilityGroup,'步態訓練器'];
function caneReview(p){return root.AT_DM_CANE_REVIEW?.[p.id]||null;}
function caneKind(p){return caneReview(p)?.type||caneTypes[p.type]||'';}
function caneSubsidy(p){if(mobilityKind(p)==='cart')return [['長照','不直接對照帶輪型助步車項目'],['身障','不直接對照帶輪型助步車項目']];const r=root.AT_WALKER_REVIEW.rows(p);return [['長照',r?.ltc||'同型號補助項目尚未核對'],['身障',r?.dis||'同型號補助項目尚未核對']];}
function featureOptions(cat,grp){if(cat==='walker'&&grp===mobilityGroup)return mobilityFeatures;return featureGroups[cat==='wheelchair'?'wheelchair':walkerFeatureGroup[grp]]||[];}
function features(cat,p){
 const e=root.AT_CATALOG_EVIDENCE.get(p)||{};
 if(p.govOnly)return [];
 if(cat==='walker'&&walkReview(p))return [...walkReview(p).flags,...({none:['nowheel'],two:['fronttwo'],four:['fourwheel']}[mobilityKind(p)]||[])];
 if(e.restricted)return [];
 if(cat==='wheelchair'){
  const m=root.AT_MANUAL_COMPARE.get(p);
  const w=m?.fields[1]||'';
  const supportedFold=/收[折合]寬\s*\d|可收折/.test(w)||p.id==='康揚::舒弧3';
  const audit=wheelReview(p);
  if(audit)return [supportedFold||audit.f.includes('fold')?'fold':'',...audit.f.filter(k=>k!=='fold'),audit.f.some(k=>k==='recline'||k==='tilt')?'posture':''].filter(Boolean);
  const a=wheelAdd(p);
  const tilt=['ac','abc','variants'].includes(a)||p.id===novaPosition;
  const recline=['ab','abc','variants'].includes(a)||p.id===novaPosition;
  return [supportedFold?'fold':'',a||moveIds.has(p.id)?'transfer':'',recline?'recline':'',tilt?'tilt':'',tilt||recline?'posture':'',positionNotes[p.id]?'position':''].filter(Boolean);
 }
 if(cat!=='walker')return [];
 if(caneTypes[p.type])return caneReview(p)?.features||[];
 if(p.type==='無輪助行器')return ['nowheel'];
 if(p.type==='前兩輪助行器')return ['fronttwo'];
 if(fourWheelIds.has(p.id))return ['fourwheel'];
 return [];
}
function listFact(cat,p,feature){
 const d=features(cat,p);if(!d.includes(feature))return null;
 const mob=cat==='walker'&&walkReview(p);
 if(mob&&mobilityFeatures.some(([k])=>k===feature)){
  const exact=feature==='H'?[mob.fields[0]&&'握把高 '+mob.fields[0],mob.fields[1]&&'整車高 '+mob.fields[1],mob.arm&&'支撐高度 '+mob.arm].filter(Boolean).join('；'):feature==='S'?mob.fields[2]:['B','P','D'].includes(feature)?mob.fields[3]:null;
  return [mobilityFeatures.find(([k])=>k===feature)[1],exact||mob.note];
 }
 const cane=cat==='walker'&&caneReview(p);if(cane)return [featureGroups.cane.find(([k])=>k===feature)?.[1]||'功能',cane.note];
 const x=exact[p.id],m=cat==='wheelchair'&&root.AT_MANUAL_COMPARE.get(p);
 const review=cat==='wheelchair'&&wheelReview(p);
 if(review)return [featureOptions(cat,'').find(([k])=>k===feature)?.[1]||'座姿調整',review.note];
 if(feature==='fold')return ['收折',x?.facts[2]||m?.fields[1]||'尺寸以原廠規格與配置為準'];
 if(feature==='transfer')return ['移位',p.brand==='祥巽'?'扶手可後掀、腳靠可外撥拆卸':p.id.includes('Caneo S')?'扶手上掀、腳踏可拆外撥':x?.note?.includes('利於移位')?'原廠列利於移位':'原廠列移位相關配備；以實際配置為準'];
 if(feature==='position')return ['擺位支撐',positionNotes[p.id]];
 if(['posture','recline','tilt'].includes(feature))return ['座姿調整',x?.config||m?.fields[2]||'看原廠列出的傾倒／仰躺方式'];
 if(feature==='fronttwo'||feature==='nowheel')return ['高度',x?.facts[0]||'量法與尺寸請看原廠'];
 if(feature==='fourwheel')return ['輪具','四輪配置；按此款核對輪徑與煞車'];
 const v=x?.facts?.[0];return v?['高度',v]:['支撐',featureGroups.cane.find(t=>t[0]===feature)?.[1]||''];
}
root.AT_DM={exact,hasSpecs,powerAudit,powerSpec,powerSubsidy,names,labels,groups,group,scope,dealer,model,facts,comparisonFacts,sources,extraItems,featureOptions,features,listFact,wheelTypes,wheelBase,wheelType,wheelTypeLabel,wheelAddLabel,wheelSubsidy,wheelReview,mobilityGroup,mobilityKinds,mobilityFeatures,directoryGroups,matchesGroup,walkReview,mobilityKind,mobilityLabel,walkFields,caneKinds,caneReview,caneKind,caneSubsidy,typeSource:p=>typeSources[p.id]};
})(window);
