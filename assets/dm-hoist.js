(function(root){
'use strict';
const best='https://tw.bestcare-md.com/?product/', th='https://www.theralife.com.tw/', yao='https://www.yao-hong.com.tw/product/';
const moliftManual='https://www.etac.com/globalassets/inriver-never-delete-this/resources/document/usermanual/bm09299.pdf#page=15';
const strong='';
const pads='https://www.padstaiwan.com/h/ProductDetail?key=779882251622&productId=';
const ltc='https://1966.gov.tw/LTC/cp-6453-69940-207.html';
const dis='https://law.moj.gov.tw/LawClass/LawGetFile.ashx?FileId=0000326887&lan=C';
const safety='https://www.fda.gov.tw/tc/csmnewsContent.aspx?id=8058&mid=270';
const types=[['electric','電動懸吊式'],['hydraulic','手動油壓式'],['stand','站立輔助式'],['track','軌道式']];
const opts={ltc:[['ED07','移位機']],ltcAdd:[['ED08','移位機吊帶']],dis:[['55','人力型移位機'],['56','電動型移位機']],disAdd:[['57','移位機吊帶']]};
const rows=[

 ['PL150NE','electric',best+'18.html','150 公斤','電動升降；腳座可開合'],
 ['PL150NP','electric',best+'19.html','150 公斤','可折疊收納；120 × 54 × 28 公分'],
 ['PL150NPY','electric',best+'20.html','150 公斤','可折疊；原廠另列乘車用途','pair'],
 ['SA150NE','stand',best+'29.html','150 公斤','電動輔助站立；有腳踏與膝靠'],
 ['PL400H','hydraulic','https://www.bestcarellc.com/product/pl400h/','','人力油壓；不同於電動版 PL400HE','overseas'],
 ['TL-450LE','electric',th+'product_cg9928.html#34002','180 公斤','腳踏開合底座；原廠列 6 爪吊鉤'],
 ['TL-450TF','electric',th+'product_cg9928.html#944332','180 公斤','可折疊、拆裝'],
 ['Eva450EE','electric',th+'product_cg9928.html#136864','205 公斤','底座電動開合；吊臂高度三段'],
 ['Vega505EE','electric',th+'product_cg9928.html#306835','230 公斤','底座電動開合'],
 ['TL-400SL','stand',th+'product_cg211837.html#944404','180 公斤','電動輔助站立；原廠列背部吊帶支撐'],
 ['MiniLift200','stand',th+'product_cg211837.html#944447','200 公斤','電動輔助站立'],
 ['TL-400SA','stand',th+'product_cg211837.html#944408','180 公斤','人力站立輔助；原廠列坐墊'],
 ['ReTurn7500i','stand',th+'product_cg211837.html#944411','150 公斤','人力站立移位平台'],
 ['P431','electric','https://www.noliftpolicy.com/h/ProductDetail?key=i53gf&productId=371023','','電動升降；可折疊'],
 ['Viking M','electric',pads+'1046','','電動升降與電動開合底座'],
 ['Golvo 9000','electric',pads+'1045','','活動式電動移位機'],
 ['Freestand','track',pads+'1038','','可拆組軌道系統；搭配的主機及吊帶須另核對'],
 ['Smart 150','electric',strong+'molift150','150 公斤','折疊式電動懸吊移位機','molift'],
 ['RgoSling MediumBack','sling',strong+'molift-rgosling-mediumback','','臺灣代理列 MediumBack 滑動吊環；原廠有不同材質版本','molift'],
 ['RgoSling Toilet','sling',strong+'molift-rgosling-toilet','','如廁用；固定式吊環',''],
 ['RgoSling Ambulating Vest','sling',strong+'molift-rgosling-ambulating-vest','','步行訓練用背心，非一般全身移位吊帶','training'],
 ['YH207-3','electric',yao+'162','150 公斤（原廠標示 ±10 公斤）','底座電動開合，寬 64–88 公分（±5%）','included','座式吊帶 1 組'],
 ['YH207-4','electric',yao+'746','','擔架式，含磅秤；磅秤量程不是移位機承重','included','擔架式吊帶，原廠標示 185 × 87 公分（±5%）'],
 ['Raiser Pro','stand','','','人力站立平台；助起帶不是懸吊移位機吊帶'],
 ['SL-GPH483','sling',best+'37.html','180 公斤','高背全身軟布；原廠列 4 個掛點'],
 ['SL-UMH833','sling',best+'36.html','180 公斤','高背全身透水網布；原廠列 8 個掛點'],
 ['SL-YPH400','sling',best+'38.html','220 公斤','高背乘車吊帶','pair']
];
const extras=['Smart 150','RgoSling MediumBack','RgoSling Toilet','RgoSling Ambulating Vest'].map(model=>({
 id:'強生醫療 Molift::'+model, brand:'強生醫療 Molift', name:'Molift '+model,
 type:model==='Smart 150'?'電動懸吊式移位機':model.endsWith('Vest')?'步行訓練背心':'移位機專用吊帶'
}));
const records=new Map();
for(const [model,kind,url,load,detail,flag='',included=''] of rows){
 const item=root.AT_CATEGORIES.hoist.items.concat(extras).find(p=>p.name.includes(model));
 if(!item)throw Error('找不到型號：'+model);
 records.set(item.id,{id:item.id,model,kind,url,load,detail,flag,included});
}
const get=p=>records.get(p.id), fields=[['型式',x=>label(x)],['原廠標示承重（非整組）',x=>x.load||'此處未列；以原廠或銘牌為準'],['構造／配備',x=>x.detail],['吊帶配對資料',x=>status(x)]];
function label(x){return x.flag==='training'?'站立／步態訓練背心':x.kind==='sling'?'替換吊帶':types.find(([k])=>k===x.kind)[1];}
function status(x){
 if(x.flag==='molift')return '原廠手冊列 Smart 150 可搭配 MediumBack Padded（XS 至 XXL）及 MediumBack Net（XXS 至 XXL）。臺灣代理頁未分材質與料號，請核對實際版本及吊架。原廠料號可按版本與尺寸查表。';
 if(x.flag==='training')return '不同於全身懸吊移位吊帶；可以搭配哪幾台移位機，請向廠商確認。';
 if(x.flag==='pair')return '原廠明列配對：PL150NPY × SL-YPH400。請再核對實機吊架／接頭、適用尺寸與整組承重。';
 if(x.flag==='included')return '原廠列隨附：'+x.included+'；未查到替換料號。';
 if(x.flag==='overseas')return '海外原廠列標準六點吊架及網布吊帶 S／M／L（SL-UMH831／832／833）；臺灣實機配置未核實，不列為已確認配對。';
 if(x.kind==='stand'&&['TL-400SA','ReTurn7500i','Raiser Pro'].includes(x.model))return '這台是站立型移位機，用的是助起帶，不是懸吊吊帶。';
 return '未查到原廠明列的相容配對；不能靠掛點數或同品牌判定。';
}
function pairing(p){
 const x=get(p);if(!x||!['pair','molift'].includes(x.flag))return null;
 const other=[...records.values()].find(v=>v.flag===x.flag&&v.id!==x.id);
 return other||null;
}
function lookup(p){
 const x=get(p);
 if(!x||['training','molift'].includes(x.flag)||root.AT_HOIST_REVIEW.oldLicense(p))return {l:[],d:[]};
 if(x.kind==='sling')return {l:x.flag==='pair'?[]:['ED08'],d:['57']};
 if(x.kind==='hydraulic')return {l:[],d:['55']};
 if(x.kind==='electric'&&x.model!=='YH207-4')return {l:['ED07'],d:['56']};
 return {l:[],d:[]};
}
function subsidy(p){
 const x=get(p), m=lookup(p);
 return [
  ['長照',m.l.includes('ED07')?'ED07 移位機：懸吊式電動設備，配套應含吊帶；可租賃或購置。此處僅依型式對照，須核對完整規格與配套。':
  m.l.includes('ED08')?'ED08 移位機吊帶：限購置，原依 ED07 購置滿 3 年後更換；須核對配置。':
  x.kind==='hydraulic'?'手動油壓不是 ED07 懸吊式電動移位設備。':x.flag==='pair'&&x.kind==='sling'?'此為乘車專用吊帶，本站不列入長照 ED08 對照。':'不單憑型式判定 ED07；請向承辦確認。'],
  ['身障',m.d.includes('55')?'55 移位機－人力型：依人力構造對照，實機配置與補助由承辦核對。':m.d.includes('56')?'56 移位機－電動型：依電動構造對照，非個人核定。':m.d.includes('57')?'57 移位機吊帶：曾依身障補助取得移位機滿 3 年後可詢問更換；款式與用途仍須核對。':'不單憑型式判定身障項次；請向承辦確認。']
 ];
}
function facts(p){const x=get(p);return fields.map(([k,f])=>[k,f(x)]);}
function sources(p){
 const x=get(p);if(!x)return [];
 const a=[{url:x.url==='molift-rgosling-toilet'?'https://www.etac.com/products/patient-handling/slings/molift-rgosling-toilet-highback/':x.url==='molift-rgosling-ambulating-vest'?'https://www.etac.com/products/patient-handling/slings/molift-rgosling-ambulating-vest/':x.url,label:x.flag==='overseas'?'看海外原廠同型號頁（臺灣配置另核）':/padstaiwan|noliftpolicy|just4u/.test(x.url)?'看臺灣品牌／代理同型號資料':'看原廠同型號規格與照片'}];
 if(x.flag==='pair'&&x.kind!=='sling')a.push({url:best+'38.html',label:'核對原廠吊帶配對'});
 if(x.flag==='overseas')a.push({url:'https://www.bestcarellc.com/wp-content/uploads/2024/05/OM_PL400H_PL400HE-20211104.pdf',label:'看海外原廠 PL400H／PL400HE 手冊'});
 if(x.flag==='molift')a.push({url:moliftManual,label:'核對 Molift 原廠手冊的吊帶版本'});
 if(x.model==='RgoSling Toilet')a.push({url:'https://www.etac.com/products/patient-handling/molift-rgosling-toilet-lowback/',label:'看原廠 LowBack 版（配置另核）'});
 if(x.model==='RgoSling MediumBack')a.push({url:'https://www.etac.com/products/patient-handling/slings/molift-rgosling-mediumback-padded/',label:'查原廠 Padded 版尺寸及料號'});
 if(p.gov&&!root.AT_HOIST_REVIEW.oldLicense(p))a.push({url:p.gov,label:'看輔具資源入口網同型號登錄'});
 const valid=a.filter(x=>/^https?:\/\//.test(x.url||''));
 const ev=root.AT_CATALOG_EVIDENCE?.get?.(p)?.links||[];
 const exact=ev.filter(x=>x.main&&/^https?:\/\//.test(x.url||'')).map(x=>({url:x.url,label:x.label}));
 if(root.AT_GAP_V74?.withdrawn?.(p))return [...exact,...valid.filter(x=>/\.gov\.tw\//.test(x.url))].filter((x,i,a)=>a.findIndex(v=>v.url===x.url)===i);
 return [...valid,...exact].filter((x,i,a)=>a.findIndex(v=>v.url===x.url)===i);
}
function copy(p){
 const x=get(p);
 return [status(x),'請核對：實機完整型號／版本、吊架或接頭、吊帶料號／尺寸，以及原廠確認的整組承重。','規格來源：'+(sources(p)[0]?.url||'尚未查到同型號原廠資料')];
}
root.AT_DM_HOIST={get, extras, label, status, pairing, facts, lookup, subsidy, sources, copy, types, opts, ltc, dis, safety};
})(window);
