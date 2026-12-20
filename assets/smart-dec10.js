/* Verified government listing snapshot, 2026-12-17; independent from availability. */
(function(rows,general){
'use strict';
var c=AT_CATEGORIES.smart, old=new Map(c.items.map(function(p){return [p.id,p];})), today='2026-12-17';
var checks={
  mobility:['由治療師或輔具專業人員確認支撐需求、場地及操作，先試用再選。','問清楚哪些感測套件、App 或配備包含在該租賃版本。'],
  bed:['確認感測位置、床墊相容與夜間由誰收通知、誰能到場。','生理趨勢或提醒不代替醫療診斷、翻身或照護。'],
  'bed-care':['請評估床墊、護欄、身體姿勢與空間，確認使用與照護方式。','先確認操作訓練、緊急停機及停電備援。'],
  location:['詢問實際定位環境（室內或戶外）、通訊費和充電方式。','尊重使用者的意願與位置隱私；家人應先約好收到警示後的做法。'],
  'home-safety':['先確認誰收到通知、誰能到場及網路中斷時怎麼辦。','問清楚感測範圍、資料存取、服務費及是否含監控中心。'],
  seating:['請找專業人員核對坐姿、尺寸、皮膚狀況及是否需使用減壓坐墊。','座面壓力或生理感測不代替照護、移重與皮膚檢查。'],
  excretion:['先由醫護人員評估禁忌、身體條件與照顧者能否操作。','確認配戴適配、清潔耗材、故障處理及維修服務。']
};
var types={mobility:'站立／步行與代步',bed:'離床／久臥提醒','bed-care':'照顧床與翻身',location:'定位／走失提醒','home-safety':'居家安全看視',seating:'座面感測',excretion:'臥床排泄照顧'};
var fullBrand={太白:'太白有限公司',磊星科技:'磊星科技有限公司',泰騰綠能科技:'泰騰綠能科技有限公司'};
function build(r){
 var is=r[5]==='R', codes=r[4].split('').map(function(n){return 'EI0'+n;}), key='ltcat::'+r[3], prior=old.get(key), tags=r[9].split(','), src='https://ltcat.mohw.gov.tw/Public/ProductDetail/'+r[0];
 var mode=is?'限租賃':'限購置', role=r[6]==='A'?'代理商':'製造商', names=fullBrand[r[7]]||r[7]+'股份有限公司';
 var p=Object.assign({},prior||{},{
  id:key,sourceId:r[0],brand:r[7],officialVendor:names,vendorRole:role,statusGroup:is?'rent':'purchase',name:r[1],model:r[2]==='-'?'官方未列型號':r[2],registry:r[3],codes:codes,disTags:codes.slice(),updated:r[8],
  type:types[tags[0]],types:tags,publicDifference:r[10],summary:prior?.summary||r[10],features:prior?.features||[r[10]],dispFeats:prior?.dispFeats||[r[10]],verify:prior?.verify||checks[tags[0]],source:src,gov:src,
  mode:is?'長照給付方式：限租賃（臺東品項與租金待確認）':'LTCAT 列限購置（不列入租賃清單；實際申請與交付待確認）',
  checkedAt:today,ltc:mode,ltcPlain:is?'LTCAT 列限租賃；不是個人補助核定，也不證明臺東可租這一款。':'LTCAT 列限購置；不是租賃品，先問核定與適用程序。',
  disPlain:'EI 是長照碼別，不是身障補助認證。',
  codeText:codes.join('／')+'；LTCAT '+r[3],feats:is?['local_pending']:[],optFeats:[],
  localRental:{status:is?'pending':'not-applicable',evidence:[],checkedAt:today},
  searchAliases:[r[3],names].concat(r[0]===95?['HB-PR-02']:r[0]===106?['BestShape VS']:[]),notes:r[10],
  govOnly:false,vend:false,featsChecked:true,unk:false,site:'',url:'',license:'',warranty:''
 });
 AT_CATALOG_EVIDENCE.records[p.id]={
  checkedAt:today,links:[{url:src,label:'LTCAT 官方產品資料',detail:mode+'；不代表臺東供應或個人核定',main:true,status:'readable'}],
  roles:[{label:'LTCAT 登錄'+role,names:[names]}],notes:[],attention:''
 };
 return p;
}
function buildGeneral(r){
 var src='https://newrepat.sfaa.gov.tw/home/pavs/product/detail/'+r[0];
 var p={id:'sfaa-smart::'+r[0],name:r[1],model:r[2],brand:r[3],officialVendor:fullBrand[r[3]]||r[3]+'股份有限公司',vendorRole:r[4],type:types[r[5]],types:[r[5]],summary:r[6],publicDifference:r[6],features:[r[6]],dispFeats:[r[6]],verify:checks[r[5]],statusGroup:'reference',mode:'社家署一般參考，未核實 LTCAT 給付、臺東供應',source:src,gov:src,checkedAt:'2026-12-10',ltc:'一般參考',ltcPlain:'社家署展示資料，不是 LTCAT 給付登錄或補助資格證明。',disPlain:'未核對此款身障補助基準。',disTags:[],codes:[],registry:'',updated:'',codeText:'社家署一般產品資料，未標 EI 碼',feats:[],optFeats:[],notes:r[6],govOnly:false,vend:false,featsChecked:true,unk:false};
 AT_CATALOG_EVIDENCE.records[p.id]={checkedAt:today,links:[{url:src,label:'社家署輔具資源入口網',detail:'一般參考；不與 LTCAT 給付登錄混用',main:true,status:'readable'}],roles:[{label:'入口網列'+r[4],names:[p.officialVendor]}],notes:[],attention:''};
 return p;
}
var entries=rows.map(build), references=general.map(buildGeneral);
var buckets=new Map();
entries.filter(function(x){return x.statusGroup==='rent';}).forEach(function(p){if(!buckets.has(p.brand))buckets.set(p.brand,[]);buckets.get(p.brand).push(p);});
var ordered=[];
for(var i=0; i<7;i++)buckets.forEach(function(x){if(x[i])ordered.push(x[i]);});
c.items=ordered.concat(entries.filter(function(x){return x.statusGroup==='purchase';}),references);
c.brandOrder=Array.from(new Set(c.items.map(function(p){return p.brand;}))).sort(function(a,b){return a.localeCompare(b,'zh-Hant');});
c.pageTitle='智慧科技輔具｜臺東輔具查詢';
c.subtitle='已核對 LTCAT 40 筆、19 家登錄廠商：37 筆限租賃、3 筆限購置。另列 4 筆社家署一般參考，不與給付品項混算。';
c.shopNote='臺東特約名冊與精確型號的供應、租金或購置備查要分開查；不能只憑廠商名稱或全國登錄推定。';
c.emptyText='這組條件目前沒有資料。可重選條件，或帶需求及型號撥 1966。查無結果只表示網站目前收錄或篩選未列，不代表官方沒有該給付項目。';
c.featSubNote='「臺東已核實可租」需要精確型號、特約資格與地方備查租金等證據。目前未標任何型號為臺東已核實可租。';
c.ltcHeading='資料類型：限租賃、限購置、一般參考';
c.ltcOrder=['限租賃','限購置','一般參考'];
c.ltcLabel={'限租賃':'LTCAT 限租賃','限購置':'LTCAT 限購置','一般參考':'社家署一般參考（非給付登錄）'};
c.footerNote='2026-12-17 核對 LTCAT 登錄。LTCAT 資料與社家署一般產品資料分列，均不是推薦、臺東現貨或個人核定。';
c.guideHtml='<p><b>先看照顧上的困難，再看哪個工具能幫忙。</b>用「更多篩選」分開看長照限租賃、限購置或社家署一般參考。不同來源不混作補助資格。</p>'
 +'<p>長照智慧科技輔具自 2026 年 7 月上路。本網站的收錄數不是官方現況。LTCAT 清單與型號明細若有出入，以單款明細核對；條件尚有疑問，帶 LTCAT 代碼詢問。EI 碼不是身障補助項次。</p>'
 +'<p>官方標示限購置的三筆為有創科技鞋墊、拖鞋、鞋款；不要把它們當成第二家臺東定位租賃商，也不以售價推月租。</p>'
 +'<p>先比較有沒有人能接通知和到場、會不會拍攝、斷電／斷網怎麼辦。看離床提醒和要動力翻身，應選不同的用途分類。</p>'
 +'<p><a href="https://ltcat.mohw.gov.tw/Public/Products">LTCAT 產品查詢</a>・<a href="https://ltcat.mohw.gov.tw/Public/AnnouncementDetail/307">官方 12/8 新增與異動</a>・<a href="https://newrepat.sfaa.gov.tw/home/pavs/product">社家署一般輔具產品</a>・<a href="https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0070059">法規與附表四之一</a></p>';
c.htmlOverrides['page-notice']='<b>長照登錄不是臺東供應。</b>每款依官方資料分成限租賃、限購置或一般參考。要申請，請先問專業評估與核定。';
c.htmlOverrides['subsidy-reminder']='<h2>租賃、購置與一般參考</h2><p>不要把建議售價當月租，也不要先購買再假定可報補助。帶正式型號與 LTCAT 代碼問 <a href="tel:1966">1966</a>。</p>';
c.htmlOverrides['shops-intro']='<p>請先問臺東受理的特約單位、確切型號、適用的服務方式及備查費用。臺東目前未逐款核實；不等於無服務。</p><p><a href="https://ttshbltc.ttshb.gov.tw/pro/unit/detail/FWN7R5TLT2">臺東智慧科技輔具特約資訊</a>　<a href="tel:1966">撥 1966</a></p>';
c.types.push({k:'bed-care',t:'照顧床與翻身',d:'會調整床架或輔助翻身，不是單純發通知。'},{k:'seating',t:'坐姿與座面感測',d:'先核對測的是壓力或生理資訊，不當成減壓效果。'});
var q=AT_QUICK_PICK.labels.smart;
q['bed-care']=['照顧床與翻身','會調整床架或輔助翻身，不是單純發通知。'];
q.seating=['坐姿與座面感測','先核對測的是壓力或生理資訊。'];
q.location=['定位與走失提醒','核對室內、戶外、通訊、訂閱與使用者意願。'];
AT_COVERAGE_NOTES.smart.location='限租賃、限購置與一般參考分開標示，請核對定位使用場域。';
AT_COVERAGE_NOTES.smart.excretion='本站收錄依型號明細核對；不把一般洗澡椅或未登錄商品列成 EI03。';
window.AT_SMART_DEC10={registryCount:entries.length,vendorCount:new Set(entries.map(function(p){return p.brand;})).size,referenceCount:references.length,checkedAt:today};
})([[156,"趴趴走智慧助行器","Let's Go-7","00019-000007","2","R","A","強生醫療儀器","2026-12-11 10:55","mobility","動態懸吊、軀幹支撐環與跨坐墊，搭配步行活動感測。"],[155,"Let's Go智慧助行器","Let's Go-6","00019-000006","2","R","M","強生醫療儀器","2026-12-11 10:11","mobility","環繞式軀幹支撐，可調整腋托與車架，搭配活動感測。"],[154,"向前走智慧助行器","Let's Go-5","00019-000005","2","R","M","強生醫療儀器","2026-12-11 10:18","mobility","以多部位可調的前臂支撐配合步行活動感測。"],[153,"連站3.0智慧助行器","Let's Go-4","00019-000004","2","R","M","強生醫療儀器","2026-12-11 10:21","mobility","帶支撐結構的步行輔具，登錄功能包含活動追蹤。"],[152,"行遍天下智慧助行器","Let's Go-3","00019-000003","2","R","A","強生醫療儀器","2026-12-11 10:23","mobility","可在助步和輪椅休息模式間切換，搭配活動感測。"],[151,"碳纖維智慧助行器","Let's Go-2","00019-000002","2","R","A","強生醫療儀器","2026-12-11 10:26","mobility","碳纖維車架，可收折，結合座椅、可調握把與活動感測。"],[150,"雅姿室內智慧助行器","Let's Go-1","00019-000001","2","R","A","強生醫療儀器","2026-12-11 10:28","mobility","室內步行輔具，官方頁列車寬 56 公分；須實際量門寬及轉彎空間。"],[149,"AI智慧健康守護鞋","UT-SNK01","00004-000003","5","P","M","有創科技","2026-12-14 17:35","location","將定位裝置放入鞋具。實際定位涵蓋、通訊方式及通知條件應先確認。"],[148,"AI智慧健康防護拖鞋","UT-SLP01","00004-000002","5","P","M","有創科技","2026-12-14 17:34","location","以拖鞋作為定位載體，登錄說明以居家、照護場域為主。不能直接當遠程戶外 GPS 用。"],[146,"50家智慧看視+臥床偵測","50homeB","00013-000003","5","R","M","立遠生醫","2026-12-11 10:33","bed,home-safety","結合緊急求救、活動及睡眠感測。這個組合在官方登錄列 EI05，不列 EI04。"],[145,"立維智慧能照顧床","LM-TF333","00018-000001","4","R","M","立明精密","2026-12-11 10:36","bed-care","快拆式照顧床架。搬運、更換床墊及停電備援需與服務方事先確認。"],[144,"Tack GPS Plus 追蹤守護器","Tack GPS Plus","00012-000001","5","R","A","太白","2026-12-14 16:41","location","隨身定位器，提供電子圍籬、位置查詢及求救通知。"],[142,"iSeat 智慧坐壓感測墊","IST","00017-000001","5","R","M","康揚","2026-12-11 10:40","seating","用於座面壓力感測及追蹤；不等於坐墊本身適合減壓或可代替翻身、移重。"],[140,"安心照護系統","SKH-7210","00016-000001","5","R","M","台灣新光保全","2026-12-11 10:46","home-safety","求救、不活動感測和雙向通話；方案列有監控中心，仍須確認臺東服務與回應。"],[139,"智世代變形電動車 銀翼BSG - 專業版","Go PW/BestShape Go","00010-000004","2","R","M","緯創醫學科技","2026-12-11 10:49","mobility","代步與步態訓練兩種模式；和一般版型號文字相同、官方登錄碼不同，請核對租賃配置。"],[117,"智慧感知氣墊+生理量測組-家庭版(基礎)","Std-RM 100C","00007-000003","45","R","M","輔人科技","2026-12-11 10:52","bed","臥床感測墊搭配生理量測包，可用 App 查看；配件和費用依租賃組合確認。"],[119,"幫你顧 安全照顧組合","C4U S-1000","00014-000001","5","R","M","科技城","2026-12-07 10:38","home-safety","空間感測與呼叫器，可將異常久留、離床或求救通知傳給家人。"],[118,"獨居者雲端照護系統","YM-TTDC-B001-00","00015-000001","5","R","M","台灣遠距醫療器材","2026-11-09 09:22","home-safety","家中感測器和接收器將資料送到雲端，可用網頁查看。"],[116,"50家智慧看視+生理量測","50homeC","00013-000002","5","R","M","立遠生醫","2026-12-04 19:19","home-safety","在居家求救、活動與熱顯像跌倒偵測外，另含血糖血壓量測設備。"],[115,"50家智慧看視","50homeA","00013-000001","5","R","M","立遠生醫","2026-11-30 16:06","home-safety","居家求救、活動感測及熱顯像跌倒偵測，主機支援語音通話。"],[114,"智能輔助站立步態訓練器","MW-111-1","00003-000001","2","R","M","睿德輔具","2026-12-14 17:25","mobility","吊帶、肘撐及電動推桿協助起立與步行訓練。官方詳頁只列 EI02，不當成 EI01。"],[113,"智能步態訓練器","MW-113-1","00003-000002","2","R","M","睿德輔具","2026-12-14 17:25","mobility","以臀部吊帶及肘撐協助步行訓練；不要套用 MW-111-1 的電動起立功能。"],[111,"小安照顧助理","ANT One","00006-000001","5","R","M","歐格電子","2026-12-04 14:06","home-safety","非穿戴感測與居家活動通知，可用按鍵或呼叫向主要照顧者求助。"],[108,"智慧光纖薄墊監視器","HIME-001-A","00011-000001","45","R","M","滙嘉健康生活科技","2026-12-16 11:30","bed","薄墊感測，不需配戴；官方列離床、床緣及久臥等提醒，並不是翻身設備。"],[107,"AI零接觸樂活偵測系統","BestShape Care","00010-000001","5","R","M","緯創醫學科技","2026-11-09 09:24","home-safety","官方列居家跌倒偵測與事件推播；偵測範圍及誰能及時回應須先確認。"],[106,"AI零接觸智能照護系統","VS/SleepTest","00010-000002","5","R","M","緯創醫學科技","2026-12-04 19:23","bed,home-safety","非接觸式生理趨勢與離床過久等警示。是看視用途，不作診斷。"],[105,"智慧光纖坐墊","USC-003B-10","00011-000002","5","R","M","滙嘉健康生活科技","2026-11-17 10:47","seating","放在輪椅、沙發等座面感測，可透過手機查看；不是床用 HIME 系列。"],[104,"伊鍵通-Ai+高齡智慧守護系統服務","OT Guard","00008-000001","5","R","M","瞬通科技","2026-11-09 09:26","home-safety","室內建置式安全看視設備。先確認需裝設的區域、手機和網路。"],[103,"AI智慧定位鞋墊","-","00004-000001","5","P","M","有創科技","2026-12-14 17:34","location","鞋墊含藍牙定位模組與圍籬警示，先確認網路與定位基礎設施，並非所有地點都能回傳。"],[102,"WhizPad安心臥智慧床墊","SP-600","00009-000001","45","R","M","世大福智科技","2026-12-04 19:19","bed,home-safety","床墊感測可用於坐起、床緣及離床提醒；與自動翻身不同。"],[101,"智慧光纖照護薄墊","HIME-001-E","00011-000003","45","R","M","滙嘉健康生活科技","2026-11-17 10:47","bed","放置於床墊下、無需穿戴的照護感測薄墊；與 HIME-001-A、USC-003B-10 分開。"],[100,"智慧感知氣墊(標準版)","Std-V101","00007-000001","45","R","M","輔人科技","2026-11-05 11:45","bed","床墊下感測，可查看離床、臥床及心率與呼吸趨勢。"],[99,"智慧感知氣墊(基礎版)","Lite-V101","00007-000002","45","R","M","輔人科技","2026-12-09 14:33","bed","主要是離床與臥床提醒；不要將標準版的生理量測功能套用到基礎版。"],[98,"iCue智慧照護幫手+生理量測組","SM_N01/iCue_Hah","00002-000001","45","R","M","維思感創","2026-12-14 17:11","bed","床下感測墊再搭配生理量測設備，和只有感測墊的方案分開。"],[97,"iCue智慧照護幫手","SM_N01","00002-000002","45","R","M","維思感創","2026-12-14 17:10","bed","放在床墊下的感測墊，登錄說明有離床及久臥通報。"],[96,"AIoT全自動排泄處理機","SL-EEI02M","00005-000001","3","R","M","碩享科技","2026-11-03 16:54","excretion","感測排泄後抽吸、溫水清洗與烘乾。使用前應由醫護專業評估適配。"],[95,"HipBO－智行寶下肢肢體裝具(未滅菌)","HB-PR-01","00001-000002","2","R","M","福寶科技","2026-12-14 17:13","mobility","穿戴式動力髖關節裝具，可調整助力或阻力；官方型號已由 HB-PR-02 改列 HB-PR-01。"],[94,"智世代變形電動車 銀翼BSG","Go PW/BestShape Go","00010-000003","2","R","M","緯創醫學科技","2026-12-08 11:50","mobility","可切換電動代步與步行支撐；與專業版分開核對登錄碼與配備。"],[92,"AIoT智慧型翻身輔助器","SL-BBI00M-EX","00005-000002","4","R","M","碩享科技","2026-11-05 11:43","bed-care","可設定翻身角度與時間的輔助器，不是僅發送離床提醒。"],[93,"FREE Walk自立行外骨骼輔助機器人","FW-PR-01/FW-PR-02","00001-000001","2","R","M","福寶科技","2026-12-14 17:12","mobility","穿戴式下肢外骨骼；兩個型號同一筆登錄。需專業評估及操作訓練。"]],[["4bc1e2b49ff927f601a031c8a29302da","Osmile ED1000 定位求救手錶","ED1000 沖澡款","微笑科技","販售商／租賃商","location","配戴式定位及求救手錶。請核對防水版本、通訊費與位置隱私，不以商品稱呼判定可入水。"],["4bc1e2b49be9195a019cb19bd68d7b69","毫米波動態偵測器","入口網未列精確型號","磊星科技","製造商／販售商／租賃商","home-safety","室內雷達偵測人體活動，不靠影像；請確認感測範圍、通知方式及安裝環境。"],["4bc1e2b497a5e5ae01980c1465432bd0","iTracker 走失偵測系統","iTracker（系統名）","維思感創","製造商／販售商／租賃商","home-safety","以室內藍牙定位與電子圍籬提醒，不把它當手機外出的 GPS 替代品。"],["4bc1e2b497a5e5ae0197d43ab6b137c2","i-Care 智慧全自動翻身輔助床架","i-Care（系列名；版本另核）","泰騰綠能科技","製造商／販售商／租賃商","bed-care","翻身輔助床架，入口網列不只一種配置。先確認床墊、護欄、緊急停機與適用性。"]]);
