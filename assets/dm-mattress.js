(function(root){
'use strict';
const ltc='https://1966.gov.tw/LTC/cp-6453-69940-207.html';
const dis='https://law.moj.gov.tw/LawClass/LawGetFile.ashx?FileId=0000326887&lan=C';
const opts={ltc:[['EG01','氣墊床 A 款'],['EG02','氣墊床 B 款']],ltcAdd:[],dis:[['121','氣墊床基礎型'],['122','氣墊床進階型']],disAdd:[]};
const features=[['alternating','交替充氣'],['turning','可輔助翻身'],['retention','原廠列斷電支撐時間']];
const alt='三管交替';
const knob='原廠配套旋鈕主機；可暫停交替、有低壓警示';
const powered='原廠配套數位主機';
const retain='原廠列下層氣室可支撐逾 4 小時；不是幫浦繼續運轉。';
const wellell='原廠配套主機；三管交替每 8 分鐘';
const noTime='原廠此頁未列維持時間；不可用警報或快接推定。';
const gov=new Set(['TS-10V','TS-10A','TS-106','TS-10U','TS-20U','TS-30U','TS-50U','TS-505','TS-606','TS-706','TS-70H','Domus-uye','Optima Turn']);
const videos={'Domus-uye':'4nRMNTrUky4','Domus-uye Plus':'AKSN0BKOXdg','Domus 3D':'E6V26VS1eMc'};
const turnManual='https://tw.wellell.com/storage/media/tw/products/User%20Manual/%E6%B8%9B%E5%A3%93%E6%B0%A3%E5%A2%8A%E5%BA%8A%E8%AA%AA%E6%98%8E%E6%9B%B8/856002-5000_V1.0_Optima%20Turn_%E7%BF%BB%E8%BA%AB%E6%B0%A3%E5%A2%8A%E5%BA%8A%E8%AA%AA%E6%98%8E%E6%9B%B8_%20TW_220210.pdf';
const baseText='這是規格對照或原廠標示，不是機關認定。以實際床墊、主機、保固及評估核定為準。';
const abNote='長照 EG01（A 款）與 EG02（B 款）是兩個不同的給付項目。有些原廠標示同一張床墊兩款規格都符合；這不代表可以同時申請兩項，也不是自己挑一項，要申請哪一項依照管專員評估與核定。';
// type flags: a=alternating; t=assisted turning; r=manufacturer states retention time (not powered runtime).
// l/d are separate schemes. The first two numbers are not inferred from the legacy tags.
const rows=[
 ['TS-10V','a','190 × 85 × 10','4 吋／18 管，尼龍＋PVC','30–120','原廠配套旋鈕主機；三管交替',null,'PVC 管不套用 PU 管的長照 B 或身障基礎型規格。','1',''],
 ['TS-10A','a','190 × 85 × 10','4 吋／20 管，尼龍＋TPU','30–120',knob,null,'原廠列主機總出氣約 8 L/min，並非單管流量。','12',''],
 ['TS-106','a','190 × 85 × 13','5 吋／20 管，尼龍＋TPU','30–150',knob,null,'原廠列日形管；不要照同外觀的 4 吋版本詢價。','12',''],
 ['TS-10U','a','190 × 85 × 10','4 吋／20 管，純 TPU','30–120',knob,null,'與 TS-10A 大小相同，但管條材質不同。','12',''],
 ['TS-20U','a','195 × 85 × 12','4.5 吋／25 管，純 TPU','20–130',knob,null,'原廠區分長照 A/B 款與身障基礎型。','12','1'],
 ['TS-30U','ar','195 × 85 × 15.5（同型號入口網）','6 吋／20 管，純 TPU，上下獨立氣室','30–180（同型號入口網）',powered+'；壓力感應啟停',retain,'原廠操作說明為鋪於原泡棉床墊上；氣墊床厚度不等於安裝後總床高。','12',''],
 ['TS-50U','ar','195 × 85 × 15.5（同型號入口網）','6 吋／20 管，純 TPU，上下獨立氣室','30–180（同型號入口網）',powered+'；交替時間可調，有重量設定',retain,'與 TS-30U 的床墊尺寸相同，但主機操作功能不同。','12',''],
 ['TS-505','a','195 × 85 × 13','5 吋／21 管，尼龍＋TPU','30–150',powered+'；有斷電警報',null,'有斷電警報，不等於停電仍有支撐。','12',''],
 ['TS-606','a','195 × 85 × 15.5','6 吋／24 管，尼龍＋TPU，上下獨立氣室','30–180',powered+'；有壓力值顯示',null,'停電支撐時數寫在原廠保固書，購買時請確認拿到的是同一版保固書。','12',''],
 ['TS-706','a','200 × 85 × 17','6 吋／29 管，尼龍＋TPU，上下獨立氣室','30–180',powered+'；有壓力值顯示',null,'床墊長 200 公分；請依原廠標示核對可搭配的床架。','12',''],
 ['TS-70H','ar','195 × 85 × 17','原廠規格表：4.5 吋／21 管，純 TPU；另有泡棉','20–180',powered+'；體重設定、壓力監控',retain,'品名有「6 吋」，與規格表的 4.5 吋管條不是同一數字。原廠產品頁只標長照 B 款，保固書另列 A、B 款；屬於哪一款要再確認。','2',''],
 ['Domus-uye','a','190 × 85 × 10.2','4 吋／18 管，尼龍＋PU','最大 140',wellell+'；可切靜態',null,'前三管不交替；此款不是有腳跟三管快拆的 Plus。','12','1'],
 ['Domus-uye Plus','a','190 × 85 × 10.2','4 吋／18 管，尼龍＋PU','最大 140',wellell+'；可切靜態',null,'腳跟區有三管可依位置單獨快速洩氣。','12','1'],
 ['Domus 3D','ar','190 × 85 公分','20 公分／19 管，管上管雙層','最大 180',powered+'；三管交替、可切靜態護理','原廠列正確充氣及使用時，最長可維持約 4 小時床面支撐。','原廠舊版是 4 吋；這裡只列 8 吋升級版，不套到舊版。','12','12'],
 ['Optima Turn','at','200 × 85 或 90 × 13（兩種寬度）','5 吋管；部分管下另有翻身氣囊，原廠列充氣護邊','最大 180',powered+'；兩管交替，可設翻身角度、方向與停留時間',null,'床墊可協助側翻；原廠列身障進階型，公開產品頁未核到斷電 4 小時不觸底文件，送件前請另核。兩管交替不列長照 B。','1','p2'],
 ['Domus 2','a','190 × 80 × 10.2','4 吋／18 管，尼龍＋PVC','最大 140',wellell,null,'不可混用悠悅的 85 公分寬度或材質。此款僅對照長照 A 的管數與交替功能。','a',''],
 ['DR 2168','a','190 × 83 × 10','4 吋／18 管，尼龍＋TPU',null,'2T03；護理模式、低壓警示',null,'依原廠同頁的 2T03 組合。原廠另列三年保固與 CPR 快洩。','a2',''],
 ['SR-518+','a','189 × 85 × 12','原廠列 24（48 細管），TPU',null,'3T04；聲光壓力警示、護理自動回交替、可調循環',null,'24 管及共 48 細管是同一套結構，不當成兩種規格。','a2',''],
 ['3100NYTPU','a','187 × 88 × 13.5','31 管，尼龍＋TPU',null,'2T03；護理模式、壓力異常燈',null,'同尺寸的 3100TPU 配不同主機；僅採本頁規格，不交叉套用。','2',''],
 ['3100TPU','a','187 × 88 × 13.5','31 管，純 TPU',null,'2T04；聲光壓力警示、可調循環、按鍵鎖',null,'同尺寸的 3100NYTPU 配 2T03，並非這一款。','2',''],
 ['POLY-2400','a','185 × 88 × 12.5','24 管，耐水解 PU',null,'2T03；原廠另列 2T03E、2T04 可選配',null,'B 款文字依原廠所列組合；換選配主機須重核。','2',''],
 ['N-7430','a','200 × 85 × 15','5 吋／21 管，尼龍＋TPU',null,'原廠列護理模式與壓力異常燈；未列主機料號','原廠列快接可短暫移床，未列支撐時數。','原廠另列 N-210C 與「土豆君」名稱；詢問時請說完整型號。','2',''],
 ['CUBE6200','t','185 × 85 × 15','24 管，尼龍＋TPU',null,'原廠配套翻身控制；壓力警示、定壓旋鈕',null,'原廠頁有不同時間描述，翻身及循環時間以說明書和實機為準。未核齊三管交替等 B 款規格，不列 B 款篩選。','',''],
 ['CUBE-2400','a','195 × 85 × 12','5 吋／24 管，尼龍＋TPU',null,'2T03；原廠另列 2T03E、2T04 可選配',null,'是交替式立管，不是名稱相似的 CUBE6200 翻身式。','2',''],
 ['PRIMA5800','t','188 × 84 × 17','21 管，尼龍＋TPU',null,'PRIMA5800；翻身鍵、壓力警示、可調定壓',null,'翻身用途已核對；原廠頁有不同時間描述，請以實配手冊核對。','',''],
 ['YH011-3','a',null,'TPU 三管交替；管徑、總管數還沒查到',null,'原廠套組；列交替週期約 5–8 分鐘',null,'原廠沒寫可以判斷補助款別的完整規格；YH011-1 的規格不一定相同。','','']
];
const yaho={id:'耀宏 YAHO::YH011-3',brand:'耀宏 YAHO',name:'YH011-3 交替式氣墊床',type:'交替充氣氣墊床',site:'https://www.yao-hong.com.tw/product/776'};
const records=new Map();
const stocked=root.AT_CATEGORIES.mattress.items.concat(yaho);
for(const [model,flags,size,cells,load,pump,backup,note,l,d] of rows){
 const prefix=model==='Domus-uye'?'多美適悠悅（':model==='Domus-uye Plus'?'多美適悠悅 Plus（':model==='Domus 3D'?'多美適 3D ':model==='Domus 2'?'多美適 2（':model;
 const p=stocked.find(p=>p.name.startsWith(prefix));
 if(!p?.site||records.has(p.id))throw Error('缺少或重複氣墊床：'+model);
 records.set(p.id,{model,flags,size,cells,load,pump,backup,note,l,d,url:p.site});
}
const get=p=>records.get(p.id);
const matches=(p,key)=>!key||!!get(p)?.flags.includes({alternating:'a',turning:'t',retention:'r'}[key]||'!');
function label(x){return x.flags.includes('t')?(x.flags.includes('a')?'交替充氣＋輔助翻身':'輔助翻身'):'交替充氣';}
function lookup(p){
 const x=get(p);
 return {l:[...(x.l.includes('1')||x.l.includes('a')?['EG01']:[]),...(x.l.includes('2')?['EG02']:[])],d:/^p/.test(x.d)?[]:[...(x.d.includes('1')?['121']:[]),...(x.d.includes('2')?['122']:[])]};
}
function subsidy(p){
 const x=get(p),a=lookup(p);
 const l=[...a.l.map(n=>n==='EG01'?'EG01 A 款（'+(x.l.includes('a')?'依公開管數與交替功能對照':'原廠標示')+'）':'EG02 B 款（原廠標示；實際幫浦、單管流量及保固須核對）')];
 if(a.l.length>1)l.push('原廠兩款都列出，不代表兩項都能申請；申請哪一項依照管專員評估與核定');
 const d=a.d.map(n=>n==='121'?'121 基礎型（原廠標示）':'122 進階型（原廠標示；另核停電不觸底與進階功能文件）');
 if(x.d==='p2')d.push('可能符合 項次 122（氣墊床進階型），要再確認：原廠標示進階型，還沒查到停電後 4 小時不觸底的證明文件');
 return [['長照',l.join('；')||'未核到此床墊與幫浦組合可對照的款別。'],['身障',d.join('；')||'未核到原廠明列項次；不把長照 A/B 款、品名「進階型」或雙層氣囊直接轉為身障 121/122。']];
}
function facts(p){
 const x=get(p);
 const kg=x.load?x.load.replace('（',' 公斤（')+(x.load.includes('（')?'':' 公斤'):'尚未核對原廠此款承重';
 return [['功能',label(x)],['床墊長 × 寬 × 高（公分）',x.size||'尚未核對原廠此款尺寸；請量床架內徑。'],['氣囊規格',x.cells],['床墊承重',kg],['搭配幫浦',x.pump],['停電時的支撐',x.backup||noTime],['選購時多問一句',x.note]];
}
function sources(p){
 const x=get(p), a=[{url:x.url,label:'看原廠同型號規格與照片'}];
 if(p.gov&&gov.has(x.model))a.push({url:p.gov,label:'看輔具資源入口網的同型號資料'});
 if(x.model==='Optima Turn')a.push({url:turnManual,label:'看原廠臺灣版說明書（確認版本）'});
 if(videos[x.model])a.push({url:'https://www.youtube.com/watch?v='+videos[x.model],label:'看原廠此款操作影片'});
 return a;
}
function copy(p){return [...facts(p).map(([k,v])=>k+'：'+v),'請確認報價上的床墊、幫浦料號、床架相容性及保固；需要停電備援，請提供同組合書面規格。','原廠：'+get(p).url];}
root.AT_DM_MATTRESS={get,label,matches,lookup,subsidy,facts,sources,copy,opts,features,ltc,dis,baseText,abNote,extra:[yaho]};
})(window);
