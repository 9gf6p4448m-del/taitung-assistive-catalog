(function(root){
'use strict';
const ltc='https://1966.gov.tw/LTC/cp-6453-69940-207.html';
const dis='https://law.moj.gov.tw/LawClass/LawGetFile.ashx?FileId=0000326887&lan=C';
const opts={ltc:[['EG03','A 款：塑膠連通氣囊'],['EG04','B 款：橡膠連通氣囊'],['EG05','C 款：液態凝膠'],['EG06','D 款：固態凝膠'],['EG07','E 款：填充式氣囊'],['EG08','F 款：電動交替充氣'],['EG09','G 款：取模量製']],ltcAdd:[],
 dis:[['114','連通氣囊基礎型'],['115','橡膠連通氣囊基礎型'],['116','橡膠連通氣囊分區型'],['117','液態凝膠'],['118','固態凝膠'],['119','填充式氣囊'],['120','客製化適形泡棉']],disAdd:[]};
const families=[['single','氣囊｜單區充氣'],['multi','氣囊｜多區調整'],['filled','氣囊｜填充式，不用打氣'],['liquid','液態凝膠'],['solid','固態凝膠'],['foam','泡棉擺位']];
const widths=[['40','座墊寬 40 公分'],['45','座墊寬 45 公分'],['16in','原廠標示 16 吋']];
const records=new Map(),extra=[];
const legacy=root.AT_CATEGORIES.cushion.items;
const novaDM='https://www.novaortho.com.tw/uploads/bCeoBRBlYhvBzdNY.pdf';
const tnCatalog='https://www.medical-truesource.com/wp-content/uploads/';
const tsLC=tnCatalog+encodeURIComponent('C款座墊-TS-LC07液態凝膠座墊_20241118.pdf');
const tsSC=tnCatalog+encodeURIComponent('淳碩固態凝膠輪椅座墊_TS-SC08-4540-DM-scaled.jpg');
const vicAdjust='https://www.vicair.com/products/wheelchair-cushion-vicair-adjuster-o2-6-cm/';
const vicVec='https://www.vicair.com/products/wheelchair-cushion-vicair-vector-o2-6-cm/';
const wellell='https://tw.wellell.com/zh-tw/products/ROHO_';
const hes='https://www.hueishen.com/productDetail.php?pId=';
const govUse=new Set(['Adjuster O2','TS-AR55','TS-AR85','TS-R55','TS-R06','TS-R10','TS-SC08','TS-LC07','HS-005','HS-018-3','HS-011','Fuddo']);
const third=(url,label='看原廠型錄或尺寸資料')=>({url,label});
const clean='不用打氣；布套與內層的清潔方式以說明書為準。';
const hand='用手泵調氣；請依同型號手冊檢查氣量及坐墊方向。';
const vac='依需求增減獨立填充氣囊，不用打氣；依原廠 O2 手冊清潔。';
const canonical={'Adjuster O2':'https://www.karma.com.tw/featured_item/vicair-adjuster-o2/','Vector O2':'https://www.karma.com.tw/featured_item/vicair-vector-o2/'};
const rubber='氯平橡膠連通氣囊';
const keys=['功能','座墊寬 × 深','厚度或氣囊高度','最大承重','調整與保養','選購時多問一句'];
const noteBase='先量輪椅可用座面寬、深；再確認坐墊放上去後的座高、移位及坐姿。標示尺寸不代表一定適配。';
function sourceItem(match){const p=legacy.find(p=>p.name.includes(match));if(!p)throw Error('找不到 '+match);return p;}
function add(p,x){
 if(records.has(p.id)||!/^https:\/\//.test(x.url||p.site||''))throw Error('重複或缺少來源 '+x.model);
 records.set(p.id,{...x,url:x.url||p.site});
}
function addNew(brand,model,name,url,x){
 const p={id:brand+'::'+model,brand,name,type:'輪椅坐墊',site:url,...(x.gov?{gov:x.gov}:{})};
 extra.push(p);add(p,{model,title:name,...x});
}
function row(match,model,title,kind,sz,sizes,h,load,operation,note,l='',d='',links=[]){
 add(sourceItem(match),{url:canonical[model],model,title,kind,sz,sizes,h,load,operation,note,l,d,links});
}
const baseSize='40 × 40、45 × 40 公分';
const fullSize=baseSize+'，另有 45 × 45 公分';
row('Vicair 專家五','Adjuster O2','Vicair 專家五 O2','filled','40 × 40、45 × 40 公分（原廠尺寸表；臺灣型錄列 16 × 16、18 × 16 吋）',['40','45','16in'],'6 或 10 公分','250 公斤（Vicair 原廠）',vac,'五個填充區。請問臺灣實際供應的高度與尺寸；臺灣型錄標示尺寸誤差 ±1 公分。','EG07','119',[third(vicAdjust)]);
row('Vicair 專家九','Vector O2','Vicair 專家九 O2','filled','40 × 40、45 × 40 公分（原廠尺寸表；臺灣型錄列 16 × 16、18 × 16 吋）',['40','45','16in'],'6 或 10 公分','250 公斤（Vicair 原廠）',vac,'九個填充區，不是電動交替充氣。請核臺灣實際高度與尺寸。','EG07','119',[third(vicVec)]);
row('GeLive','GeLive','GeLive 凝膠適型座墊','liquid','16 吋：40 × 40 公分；另有 18 吋版本',['40','16in'],'16 吋總高 8.2 公分','16 吋最大 100 公斤；18 吋手冊列 110 公斤',clean,'液態凝膠囊袋＋適形泡棉。手冊 18 吋尺寸那行的單位與 16 吋產品頁不一致，18 吋實測寬請問光星。','EG05','117',[third(novaDM,'看光星原廠手冊與補助欄')]);
for(const [name,depth,notes] of [
 ['Standard','16 或 18 吋','標準廓形，底部可調適型墊。'],
 ['High','16 或 18 吋','加深廓形，較強的大腿及外展方向支撐。'],
 ['SuperHigh','16、18 或 20 吋','超加深廓形，另有可拆側邊加固板。'],
 ['Flex','16、18 或 20 吋','可調底部適型墊，有可拆側邊加固板；有其他座寬。']
]) row('Spex '+name,'Spex '+name,'Spex '+name+' 擺位坐墊','foam','座寬 16 吋可配座深 '+depth+'；其他尺寸見臺灣代理表',['16in'],null,null,'不用打氣；多層廓形泡棉、凝膠泡棉與可調適型墊。',notes+'可調適型不等於按個人取模，不列 G 款或 120。');
const rohoSpecs=[
 ['QS89C','高型',8,'10.5','10'],
 ['QS99C','高型',9,'10.5','10'],
 ['QS89MPC','中型',8,'8.5','7.5'],
 ['QS99MPC','中型',9,'8.5','7.5'],
 ['QS89LPC','低型',8,'5.5','5'],
 ['QS99LPC','低型',9,'5.5','5']
];
for(const [model,v,w,cur,old] of rohoSpecs){
 const p=sourceItem(model), low=v==='低型';
 add(p,{model,title:'ROHO QS '+v+' '+model,kind:'multi',
  sz:w+' × 9 顆氣囊（此料號登錄）；尺寸要用同批規格核對',sizes:[],
  h:'臺灣原廠 '+v+'系列為 '+cur+' 公分；同料號入口網列 '+old+' 公分',
  operation:hand+' ISOFLO 可切換全區連通及四區。',
  note:(w===9?'臺灣原廠量尺表把座面寬 40 公分列到 9 顆範圍；這不是坐墊寬 40 公分。':'此料號為 8 顆寬；別把 8 顆版和 9 顆版當同尺寸。')+'同料號登錄與現行系列高度不同，先核實品。',
  l:low?'':'EG04',d:low?'':'116',govExact:true});
}
addNew('雃博／ROHO','ROHO SC','ROHO SC 單區氣囊坐墊',wellell+'Singlecompartment',{kind:'single',sz:'寬深依系列內實際型號，需核對原廠尺寸表；臺灣版實際尺寸還要確認',sizes:[],h:'5.5、8.5 或 10.5 公分（依版本）',operation:hand+' 一個連通氣室。',note:'原廠本頁補助問答混列其他系列，不把它當這款的補助證明。'});
addNew('雃博／ROHO','ROHO CS','ROHO CS 廓形四區氣囊坐墊',wellell+'Contourselect',{kind:'multi',sz:'國際原廠型錄：寬 36.5–62.5、深 38.5–51.5 公分（系列選項範圍，不可任意配對；臺灣供應尺寸需確認）',sizes:[],h:'5.5–10.5 公分（輪廓氣囊）',operation:hand+' 可調四區。',note:'原廠本頁補助問答混列其他系列，不直接沿用。',links:[{url:'https://permobilwebcdn.azureedge.net/media/sc1pb32p/roho_contour-select-cushion.pdf#page=1',label:'看國際原廠系列尺寸表（臺灣供應需確認）'}]});
const ar=sourceItem('TS-AR55 / TS-AR85');
for(const [model,h,z] of [['TS-AR55','5.5','兩區'],['TS-AR85','8.5','四區']]){
 addNew(ar.brand,model,model+' '+z+'橡膠氣囊坐墊',ar.site,{kind:'multi',sz:baseSize+'（同型號入口網）',sizes:['40','45'],h:h+' 公分',operation:hand+' '+rubber+'；可切換連通與分區。',note:'40 × 40 與 45 × 40 分別為 64、72 顆；詢問請帶完整尺寸料號。',l:'EG04',d:'116',gov:ar.gov,links:[third(tnCatalog+encodeURIComponent('DM-AR55AR85-4540-分區型.pdf'))]});
}
row('淳碩TS-R55','TS-R55','TS-R55 單區橡膠氣囊坐墊','single',baseSize+'（同型號入口網）',['40','45'],'5.5 公分','130 公斤',hand+' 單區連通。','不要與有分區閥的 TS-AR55 混用。','EG04','115');
for(const [model,h] of [['TS-R06','6'],['TS-R10','10']]) row(model+'系列',model,model+' '+h+' 公分橡膠氣囊坐墊','multi',fullSize,['40','45'],h+' 公分','130 公斤',hand+' 可分前後或左右擺放；兩區獨立氣室。','同一頁為兩種高度；未證明兩區可切換到全區連通，不列身障 116。','EG04','');
row('TS-SC08','TS-SC08','TS-SC08 固態凝膠輪椅坐墊','solid',baseSize+'（原廠規格圖）',['40','45','16in'],'總高 8 公分；凝膠層 2.6 公分','130 公斤',clean,'原廠標示可申請補助，但 45 公分版的凝膠平面標示尺寸與覆蓋聲明有出入；先核實面積，不以總高判補助。','','',[third(tsSC,'看原廠尺寸與凝膠層規格圖')]);
row('TS-LC07','TS-LC07','TS-LC07 液態凝膠輪椅坐墊','liquid',baseSize+'（原廠型錄及同型號入口網）',['40','45','16in'],'總高 7 公分',null,clean,'有臀型泡棉底座；不能拿 7 公分總高當凝膠厚度，身障項次另核。','EG05','',[third(tsLC)]);
row('HS-005','HS-005','HS-005 晶體固態凝膠坐墊','solid','16 吋 40 × 40；18 吋 45 × 40 公分（同型號入口網）',['40','45','16in'],'16 吋 7 公分；18 吋 8 公分',null,clean,'原廠列晶體顆粒設計，未核實連續覆蓋與凝膠厚度。不用通路的 D 款文字當作核定。');
row('HS-018-3','HS-018-3','HS-018-3 液態凝膠坐墊','liquid',baseSize+'（同型號入口網）',['40','45','16in'],'總高 7 公分',null,'不用打氣；原廠說僅清洗外套，勿洗內部凝膠。','有八袋相疊的可分離液態凝膠及臀型泡棉；身障凝膠規格另核。','EG05','');
row('L2AS4005DBU0000','HS-011','HS-011 浮動氣囊坐墊','air','40 × 40 公分（同型號入口網）',['40'],'入口網列 6 公分；原廠簡介寫 2 吋（約 5 公分）',null,hand,'原廠標示長照 B 款，但標示高度與入口網不同，訂購前核對實品。身障項次還要確認。','EG04','');
row('智慧提醒氣囊減壓','Fuddo','Fuddo 智慧提醒氣囊坐墊','air',baseSize+'（同型號入口網）',['40','45'],'5.5 公分',null,hand+' 原廠另有提醒標籤操作資料。','40 公分版 64 顆、45 公分版 72 顆。提醒功能不是電動交替打氣。','EG04','');
function get(p){return records.get(p.id);}
function matches(p,kind,width){
 const x=get(p);if(!x)return false;
 return (!kind||(kind==='air'?['air','single','multi','filled'].includes(x.kind):x.kind===kind))&&(!width||x.sizes.includes(width));
}
function label(x){
 return x.kind==='air'?'氣囊｜調氣型':x.kind==='foam'?'泡棉／凝膠泡棉混合擺位':families.find(([k])=>k===x.kind)[1];
}
function facts(p){
 const x=get(p);
 return [label(x),x.sz,x.h||'未核到原廠此版本厚度',x.load||'未核到原廠此版本承重',x.operation,x.note].map((v,i)=>[keys[i],v]);
}
function lookup(p){const x=get(p);return {l:x.l?[x.l]:[],d:x.d?[x.d]:[]};}
function subsidy(p){
 const x=get(p), lookup=(rows,id)=>id+' '+rows.find(([n])=>n===id)[1];
 return [['長照',x.l?lookup(opts.ltc,x.l)+'（依原廠公開規格）':'目前未確認此版本可列的長照款別。'],
 ['身障',x.d?lookup(opts.dis,x.d)+'（依原廠公開規格）':'身障項次還沒查到，請先問輔具中心。']];
}
function sources(p){
 const x=get(p),a=[{url:x.url,label:p.brand==='光星 NOVA'&&x.model.startsWith('Spex')?'看臺灣代理同款尺寸與規格':'看原廠同款規格與照片'},...(x.links||[])];
 if(p.gov&&(x.govExact||govUse.has(x.model)))a.push({url:p.gov,label:'看輔具資源入口網同款資料'});
 return a;
}
function copy(p,width){
 const x=get(p);
 return [...facts(p).map(([k,v])=>k+'：'+v),width?'查詢尺寸：'+widths.find(([id])=>id===width)?.[1]:'',noteBase,'請核對實品座墊寬深與高度，並確認此配置的保固及評估需求。','原廠／代理：'+x.url].filter(Boolean);
}
root.AT_DM_CUSHION={get,extra,matches,label,facts,lookup,subsidy,sources,copy,families,widths,opts,noteBase,ltc,dis};
})(window);
