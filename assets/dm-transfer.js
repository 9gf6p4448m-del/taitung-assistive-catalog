(function(root){
'use strict';
const ez='https://www.gumt.com.tw/products/display/', just='https://www.just4u.tw/products/';
const th='https://www.theralife.com.tw/product_cg211838.html';
const oo='https://www.ourobligation.com.tw/product_d.php?lang=tw&tb=1&id=';
const pro='https://www.promedical.com.tw/page/products_v2/tw/36/78/149/';
const ltc='https://1966.gov.tw/LTC/cp-6453-69940-207.html';
const dis='https://law.moj.gov.tw/LawClass/LawGetFile.ashx?FileId=0000326887&lan=C';
const situations=[['seat','坐著從床換到輪椅'],['stand','站起來、轉方向'],['bed','在床上翻身或挪動'],['lateral','躺著從一張床移到另一張']];
const types=[['belt','移位腰帶'],['board','坐姿移位板'],['carry','人力搬移帶'],['slide','坐姿滑布／滑墊'],['long','躺式移位滑墊'],['standturn','站式轉盤'],['seatturn','坐式旋轉墊'],['turn','床上翻身帶／墊'],['kit','板＋布／滑墊組'],['other','其他支撐帶']];
const criteria={
 b:['ED01','49','移位腰帶','帶寬至少 10 公分、至少 4 個提把，接觸面不可有銳利處。'],
 p:['ED02','51','移位板','坐姿用橋板至少長 60、寬 20 公分，厚度不超過 1 公分。'],
 h:['ED03','52','人力移位吊帶','供照顧者以人力搬移，至少 4 個提把；不是移位機吊帶。'],
 a:['ED04','53','移位滑墊 A 款','長照看坐姿平移及減摩，長、寬各至少 50 公分；身障項次 53 是移位滑布，另核上下低摩擦層。','移位滑布'],
 d:['ED05','54','移位滑墊 B 款','長照看臥姿平移、低摩擦，至少長 170、寬 45 公分；身障另核是否為躺式平移用低摩擦雙層墊或包覆滑布的板材。','躺式移位滑墊'],
 t:['ED06','50','移位轉盤','兩接觸面須防滑；長照另要求總厚度不超過 2 公分。']
};
const opts={ltc:Object.values(criteria).map(([l,,n])=>[l,n]),ltcAdd:[],
 dis:Object.values(criteria).sort((a,b)=>+a[1]-+b[1]).map(([,d,n,,dn])=>[d,dn||n]),disAdd:[]};
// Match exact variants only. The situation shortcuts use source-backed uses, not subsidy codes.
const specs=[
 ['EZ-900／EZ-910','belt','seat stand',ez+'EZ900-EZ910','EZ-900：107 × 16；EZ-910：128 × 16 公分','協助者抓握；含胯下帶的 B 版是其他型號','b','提把數及接觸面仍需核對。'],
 ['EZ-510','board','seat','https://gumt.com.tw/products/display/EZ-510','76 × 25 × 1 公分（±3%）','弧形坐姿移位板','p','標稱厚度在 1 公分邊界，請核對實品厚度。'],
 ['豪紳 翻身移位輔助墊','turn','bed','https://asiatic.com.tw/product/positioning-bed-pad/','','原廠列 6 個拉環，作翻身及人力移位；原廠對照人力移位吊帶','h','原廠承載數值不是照顧者可抬重量；不可自行接到移位機。'],
 ['EZ-950','turn','bed',ez+'EZ-950','160 × 35 公分（±3%）','原廠列床上翻身用途','','不因可翻身就當成可搬運或可接移位機的吊帶。'],
 ['EZ-251','slide','seat',ez+'27','','天群列短版滑布（A 款）','a','仍須核對同型號尺寸與低摩擦結構。'],
 ['EZ-221','long','lateral',ez+'27','展開 172 × 70 公分（±3%）','天群列長版滑布','d','標稱長度含公差，實品是否至少 170 公分須核對。'],
 ['EZ-150','slide','',ez+'27','','天群列短版硬式滑墊（A 款）','','原廠標示不直接當成符合；未核實本款適用姿勢，不放入床椅捷徑。'],
 ['EZ-100','long','lateral',ez+'27','','天群列長版硬式滑墊','d','適用配置與尺寸另查原廠。'],
 ['EZ-110','long','lateral',ez+'27','滑墊 171 × 51 公分（±3%）','天群列長版可捲移位滑墊','d','原廠列可搭 EZ-110T 拉帶，不當標配。'],
 ['EZ-410','standturn','stand',ez+'EZ300','','站立時轉向；不是坐式款','t','厚度與上下兩面防滑需分開確認。'],
 ['EZ-300','seatturn','',ez+'EZ300','','坐式旋轉墊；不是站式轉盤','','不當成橋板，也不直接套 ED06／身障 50。'],
 ['TV-116N','belt','stand',just+'tv-116n-2017','腰圍 M 26–35、L 33–40、XL 40–50 吋','由照顧者抓握的腰帶','b','腰圍不是帶寬，仍須核對帶寬與提把數。'],
 ['TV-106N','belt','stand',just+'tv-106n-2017','腰圍 M 26–34 吋、L 32–44 吋','由照顧者抓握的腰帶','b','腰圍不是帶寬，仍須核對帶寬與提把數。'],
 ['TV-122','carry','',just+'tv-122-2017','98 × 100 公分（±5%）','原廠列兩人操作搬運帶','h','不是移位機吊帶；搬運條件與提把應核對，不把性別估算當安全承重。'],
 ['TV-126','kit','seat',just+'tv-126-2017','短板 60 × 22 公分；滑布 90 × 65 公分','板與布分開看的坐姿組合','pa','短板要核厚度，布要核結構與實際用途，不能依套組一次認定。'],
 ['TV-120-ST','long','lateral',just+'tv-120-2017','175 × 48.5 公分（±5%）','現行 TV-120-ST 長版躺式移位滑板','d','不合併舊 TV-120。標稱長度含公差，不保證實品達 170 公分。','TV-120 Flyer'],
 ['TV-123-ST','kit','lateral',just+'tv-123-set-2017','長墊 180 × 65 公分（±5%）；附板 TV-126-WB：60 × 22 公分','長墊與附板是不同部件','d','附板厚度未核對；不因附板就列入坐姿移位板補助。','TV-123 任我行'],
 ['R143（KAB21）','other','','https://www.ez66.com.tw/products/r1bt4501org0000','','照顧者穿戴的入浴輔助帶','','不是讓被照顧者穿的移位腰帶；不與 KAB11 混用。'],
 ['R147（KAB11）','other','','https://www.ez66.com.tw/products/r1bt4503lbl000m','腰圍約 80–100、大腿圍 50–65 公分','被照顧者穿的入浴輔助帶，含 X 形胯下帶','','不與照顧者穿的 KAB21 混用；不直接套補助。'],
 ['NS-MAT02','long','lateral','https://www.welllands.com/tw/product/427','品牌原頁 182 × 55 公分；另一份資料寫寬 58 公分','硬式搬運滑墊，供臥姿平移','d','不同來源寫的寬度不同（55 或 58 公分），購買前請確認實品。'],
 ['HA-4710','belt','stand',oo+'1640','帶寬 14 公分；腰圍 28–54 吋','有 4 個提把（品牌標示）','b','接觸面與實配仍要核對，不用於吊起人體。'],
 ['HA-4770','standturn','stand',oo+'1394','直徑 40.5、厚 1.7 公分','底面有止滑墊；原廠限站立、有旁人協助','t','原廠只寫底面有止滑墊，上面是否防滑，請向廠商確認。'],
 ['普達康 移位轉盤','standturn','stand',pro+'268','','品牌列站立轉位用','t','核對上下兩面防滑與厚度。'],
 ['5020','board','seat',th,'60 × 33 公分','Easy Glide 坐姿移位板','p','厚度未取得同款證據。'],
 ['5050','board','seat',th,'75 × 33 公分','Easy Glide 坐姿移位板','p','厚度未取得同款證據。'],
 ['5060','board','seat',th,'60 × 25 公分','Easy Glide 坐姿移位板','p','厚度未取得同款證據。'],
 ['5070','board','seat',th,'45 × 20 公分','Easy Glide 短版坐姿移位板','','原廠長 45 公分，未達 ED02／身障 51 的 60 公分。'],
 ['5085','standturn','stand',th,'直徑 38 公分','弘采站式移位轉盤','t','核對上下兩面防滑與厚度。'],
 ['5086','seatturn','',th,'直徑 45 公分','弘采座椅轉盤（坐著轉身用）','','這是坐著轉身用的轉盤，和站立轉位盤不同；能不能用長照 ED06 或身障項次 50，請先問輔具中心。'],
 ['6080','carry','',th,'140 × 13 公分','弘采坐姿搬運帶（4 個把手）','h','確認適合的操作情境與照顧者人數；不可裝到移位機。']
];
const extras=specs.filter(([m])=>/^50\d\d$|^6080$/.test(m)).map(([m,k,,,,detail])=>({
 id:'弘采介護 Theralife::'+m,brand:'弘采介護 Theralife',name:detail+' '+m,type:types.find(([key])=>key===k)[1]
}));
const records=new Map(),items=root.AT_CATEGORIES.transfer.items.concat(extras);
for(const [model,kind,use,url,size,detail,codes,check,oldName] of specs){
 const p=items.find(v=>v.id.includes(oldName||model));if(!p)throw Error('找不到移位輔具 '+model);
 if(records.has(p.id))throw Error('重複移位輔具 '+p.id);
 records.set(p.id,{model,kind,use:use.split(' ').filter(Boolean),url,size,detail,codes,check,oldName});
}
const get=p=>records.get(p.id);
const label=x=>types.find(([k])=>k===x.kind)[1];
function lookup(p){
 const rules=Array.from(get(p)?.codes||'',k=>criteria[k]);
 return {l:rules.map(x=>x[0]),d:rules.map(x=>x[1])};
}
function subsidy(p){
 const x=get(p),rules=Array.from(x.codes,k=>criteria[k]);
 const show=(tag,add)=>rules.length?rules.map(row=>add(row)).join('；')+'。僅用途對照，還須核對實品規格及個人核定。':x.kind==='board'?'這款長度未達基準，不列入補助項目篩選。':'本款未列補助項目對照；勿用相同名稱推定。';
 return [['長照',show('l',([l,,n])=>l+' '+n+'（限購置）')],['身障',show('d',([,d,n,,dn])=>'項次 '+d+' '+(dn||n))]];
}
function requirements(p){return Array.from(get(p).codes,k=>criteria[k][3]).join(' ');}
function facts(p){
 const x=get(p);
 return [['產品型式',label(x)],['用途與配備',x.detail],['尺寸／配置',x.size||'此處未列同款尺寸，請以原廠與實品為準'],['選購前先核對',x.check]];
}
function sources(p){
 const x=get(p);
 const a=[{url:x.url,label:x.url===th||x.url===ez+'27'||x.url===ez+'EZ300'?'看原廠頁（請找本型號）':/ez66/.test(x.url)?'看臺灣代理同型號產品頁':'看原廠同型號資料'}];
 if(p.gov&&!x.oldName)a.push({url:p.gov,label:'看輔具資源入口網的同型號登錄'});
 return a;
}
root.AT_DM_TRANSFER={get,extras,label,facts,sources,lookup,subsidy,requirements,situations,types,opts,ltc,dis};
})(window);
