(function(root){
'use strict';
const y=n=>'https://www.yao-hong.com.tw/product/'+n;
const j=n=>'https://www.joson-care.com/product_d.php?lang=tw&tb=1&id='+n;
const g=n=>'https://www.green-may.com.tw/products/info.php?id='+n;
const pl=n=>'https://www.plsb.com.tw/products_detail/'+n+'.htm';
const ck=n=>'https://medical-bed.com/en/nursing-care/55-home-care-electric-beds/'+(n===835?'141-ck-835':'142-ck-500')+'-homecare-electric-bed-3-motors';
const ltc='https://1966.gov.tw/LTC/cp-6453-69940-207.html';
const dis='https://law.moj.gov.tw/LawClass/LawGetFile.ashx?FileId=0000326887&lan=C';
const opts={ltc:[['EH01','居家用照顧床本體']],ltcAdd:[['EH02','附加 A：床面升降'],['EH03','附加 B：電動升降']],
 dis:[['123','居家用照顧床本體']],disAdd:[['124','電動獨立抬背、抬腿'],['125','手動調整床面高度'],['126','電動調整床面高度'],['127','電動高升降行程']]};
const features=[['back','可抬背'],['leg','可抬腿'],['electric','電動整床升降'],['manual','手搖整床升降'],['fixed','能調姿勢，不能整床升降'],['low','最低床面標稱 ≤ 30 公分']];
const type={electric:'電動整床升降',manual:'手搖整床升降',fixed:'固定床高',insert:'床墊式調姿設備，非獨立照顧床本體'};

const rows=[
 ['YH323',y(775),'electric','bk','212 × 103 公分（原廠註不含護欄；±5%）','27–61 公分（不含床墊；±5%）',27,34,'','先量加護欄後的最寬處。'],
 ['YH322',y(750),'electric','bk','210 × 95 公分','30–60 公分（不含床墊）',30,30,'','停電時供緊急操作的 9V 電池方式，請核對是否隨附。'],
 ['YH321',y(749),'electric','bk','205 × 97 公分','規格列 30–60 公分（不含床墊）；原廠文案另寫最高 65 公分',null,null,'','規格表和原廠文案寫的最高高度不同（60 或 65 公分），請向廠商確認。'],
 ['YH315',y(8),'electric','bk','210 × 95 公分（±5%）','26–70 公分（不含床墊；±5%）',26,44,'','床面可降到低位不代表床底放得進移位機。'],
 ['YH316',y(10),'electric','bk','200 × 95 公分','規格列 35–65 公分（不含床墊）；原廠文字另有最高 64 公分',35,null,'','資料有出入；原廠列床墊 185 × 84 × 8 公分，與外徑分開。'],
 ['YH306',y(7),'electric','bk','210 × 112 公分（±5%）','45–75 公分（不含床墊；±5%）',45,30,'','原廠列蓄電功能及四片式護欄；四片護欄不是四段床板。'],
 ['YH304',y(16),'electric','bk','202 × 97 公分（±5%）','36–66 公分（不含床墊；±5%）',36,30,'','木質外觀不改變床板與護欄的核對要求。'],
 ['YH302',y(5),'electric','bk','214 × 95 公分（±5%）','35–65 公分（不含床墊；±5%）',35,30,'','原廠列床內徑 203 × 86 公分；不是整床外徑。'],
 ['YH319',y(6),'electric','bk','200–220 × 100 公分（±5%）','42–67 公分（不含床墊；±5%）',42,25,'','原廠列腳段可下放，請核同配置尺寸與空間。'],
 ['YH002-1',y(23),'manual','bk','210 × 95 公分（±5%）','38–72 公分（不含床墊；±5%）',38,34,'','三個手搖桿；升降搖桿有氣壓棒輔助，不是電動。'],
 ['ES-05HDS',j(597),'electric','bks','211.5 × 100 公分（護欄升）；寬 91 公分（護欄降）','39.5–69.5 公分（一般輪）；45.5–75.5 公分（中控防塵輪）',39.5,30,'','原廠列 ±2 公分；床面高跟輪組有關，詢問時要說是一般輪或中控輪。'],
 ['ES-18UDS',j(687),'electric','bks','208 × 105 公分（原廠所列配置）','23.5–53.5 公分（4 吋中控防塵輪；±2 公分）',23.5,30,'','原廠列多種護欄選配；出貨含哪一組護欄，請向廠商確認。'],
 ['CK500',ck(500),'electric','bk','215 × 105 公分（±5%）','38–68 公分（±5%）',38,30,'','原廠對照舊號 EAL-WA3；床面升降行程標 30 公分（±5%）。'],
 ['CK835',ck(835),'electric','bk','205 × 99 公分（±5%）','41–75 公分（±5%）',41,34,'','原廠對照舊號 EAL-WS3；標配鋁合金側護欄，其他護欄版本不混用。'],
 ['Rafio',pl(22),'electric','bkf','','臺灣頁列最低 15 公分；日本原廠標示部分配置 15–57 公分，其他尺寸另核。',15,null,'日本同系列原廠列部分標準底座是 1 公分（地面到基座框架）；臺灣實配需確認。','原廠有 2 馬達（背膝連動、不能獨立）及 3 馬達（背膝可獨立）配置，臺灣實際馬達、型號、床長、護欄還沒查到，請向廠商確認。X 型升降結構不代表整個床底都能伸入。'],
 ['Miolet III Next',pl(175),'electric','bk','','臺灣頁列可電動調整；數值按實際床架版本核對',null,null,'日本原廠列標準地面到基座框架 7.5 公分，另購加高墊塊可為 12 公分；臺灣同配置仍需確認。','12 公分是另購配件組態，不是標配，仍需量移位機腳座和阻擋處。'],
 ['Miolet III 妙樂3',pl(58),'electric','bksf','','原廠列可垂直升降；完整高度請按所選床長與配置核對',null,null,'','有三段床長配置。妙樂 3 與 Next 不混用。'],
 ['GM-10S1','','electric','bk','203 × 97 公分（外框）','30–65 公分（床板高度）',30,35,'','原廠列搭配床墊寬 90、長 195 公分，不是床架外寬。'],
 ['GM-01S2','','fixed','bk','203 × 100 公分（外框）','固定床高；原廠另列 15／20 公分床腳，不等於床面高或床底淨空',null,null,'','床架條件及護欄須另核；不列整床升降。'],
 ['GM-08S','','insert','bk','床面尺寸有不同版本，請向廠商確認（這款放在床架上，沒有自己的床架外徑）','無整床升降（品名標示）；床腳高度不可當床底淨空',null,null,'','這是放在床架上的床墊式電動床，不是獨立照顧床，所以不對應長照 EH01 或身障項次 123。']
];
const records=new Map();
for(const [model,url,kind,flags,outer,height,min,travel,clearance,detail] of rows){
 const p=root.AT_CATEGORIES.bed.items.find(x=>x.id.includes(model));if(!p)throw Error('找不到照顧床 '+model);
 if(records.has(p.id))throw Error('重複照顧床 '+model);
 records.set(p.id,{model,url,kind,flags,outer,height,min,travel,clearance,detail});
}
const get=p=>records.get(p.id);
const label=x=>x.model==='Rafio'?'電動床－馬達配置需再確認':type[x.kind];
function matches(p,f){
 const x=get(p);
 return !f||f==='back'&&x.flags.includes('b')||f==='leg'&&x.flags.includes('k')||f==='fixed'&&['fixed','insert'].includes(x.kind)||f===x.kind||f==='low'&&Number.isFinite(x.min)&&x.min<=30;
}
function lookup(p){
 const x=get(p);
 if(!x||x.kind==='insert')return {l:[],d:[]};
 const yes=c=>x.flags.includes(c), base=yes('f');
 return {
  l:[...(base?['EH01']:[]),...(x.kind==='manual'?['EH02']:x.kind==='electric'?['EH03']:[])],
  d:[...(base?['123']:[]),...(yes('s')?['124']:[]),...(x.kind==='manual'?['125']:x.kind==='electric'?['126']:[]),...(x.kind==='electric'&&x.travel>30?['127']:[])]
 };
}
function subsidy(p){
 const x=get(p),a=lookup(p), title=n=>Object.values(opts).flat().find(([k])=>k===n)?.[1];
 if(x.kind==='insert')return [['長照','床墊式調姿設備，不列 EH01 獨立照顧床本體。'],['身障','不列項次 123 獨立照顧床本體。']];
 return [['長照：本體',a.l.includes('EH01')?'EH01 居家用照顧床，依臺灣分公司所列配置對照，核對所選款式與配備。':'尚未核齊 EH01 本體規格。依現行長照附表，床面至少三片，且頭部及腿靠可升降。'],
 ['長照：附加功能',a.l.filter(n=>n!=='EH01').map(n=>n+' '+title(n)).join('；')||'未列整床升降附加功能。'],
 ['身障：本體',a.d.includes('123')?'123 居家用照顧床，依臺灣分公司所列配置對照，核對所選款式與配備。':'身障 123 另要求獨立床架、四段以上床板、側護欄，並可抬背及抬腿；同配置仍需核對。'],
 ['身障：附加功能',a.d.filter(n=>n!=='123').map(n=>n+' '+title(n)).join('；')||'本款未核到可列的附加功能。'],...(x.model==='Rafio'?[['身障：附加功能 124','可能符合：項次 124（獨立電動抬背抬腿），需再確認。2 馬達不能獨立抬背抬腿；3 馬達可獨立，臺灣實際配置還沒查到，請向廠商確認。']]:[])];
}
function facts(p){
 const x=get(p);return [
  ['調整功能',[x.flags.includes('b')?'可抬背':'',x.flags.includes('k')?'可抬腿':'',x.model==='Rafio'?'電動整床升降；抬背、抬腿能否獨立需依馬達配置確認':label(x)].filter(Boolean).join('；')],
  [x.model==='Miolet III Next'?'床體全長（寬度依版本確認）':'床體外徑（長 × 寬）',x.outer||'床體外徑還沒查到'],
  ['床面高度',x.height||'尚未核對'],
  ['床底淨空',x.clearance||'未核到原廠同配置數值；床面高或床腳高不能代替。'],
  ['版本與配備',x.detail]
 ];
}
function sources(p){
 const x=get(p),a=[{url:x.url,label:x.url.includes('plsb')?'看 PLATZ 臺灣分公司同款產品頁':'看原廠同型號資料'}];
 if(x.model==='Rafio')a.push({url:'https://www.platz-ltd.com/product/rafio/rafio/',label:'看日本原廠部分配置的床底與尺寸'});
 if(x.model==='Miolet III Next')a.push({url:'https://www.platz-ltd.co.jp/product/miolet3next/',label:'看日本原廠加高選配與床底規格'});
 if(p.gov&&/^https:\/\/newrepat\.sfaa\.gov\.tw\//.test(p.gov))a.push({url:p.gov,label:'看輔具資源入口網的產品登錄'});
 return a;
}
function copy(p){return [...facts(p).map(([k,v])=>k+'：'+v),'若搭移位機，請核對這款床在實際高度下的床底淨空、橫桿位置及移位機腳座尺寸。','原廠／代理：'+get(p).url];}
root.AT_DM_BED={get,label,matches,lookup,subsidy,facts,sources,copy,opts,features,ltc,dis};
})(window);
