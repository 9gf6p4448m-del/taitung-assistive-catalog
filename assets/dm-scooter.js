(function(root){
'use strict';
const old=root.AT_CATEGORIES.scooter.items, records=new Map(), extra=[];
const ct='https://www.chienti.com.tw/webls-zh-tw/product-', kg='https://www.karma.com.tw/featured_item/', ps='https://www.pshc.com.tw/';
const ltc='https://1966.gov.tw/LTC/cp-6453-69940-207.html';
const dis='https://law.moj.gov.tw/LawClass/LawGetFile.ashx?FileId=0000326887&lan=C';
const noteBase='量門淨寬、走道和轉角；整車寬、轉彎半徑、迴轉直徑與倒車迴轉寬度不是同一項。收合尺寸不代表能由一人抬上車。';
const condition='兩套基準皆以四輪為原則，兩前輪輪胎內側距離須大於 30 公分；整車寬不是輪胎內側距。身障項次 30 限單人使用。';
const handling=[['fold','整車可摺疊'],['separate','有免工具快拆'],['battery','有可拆電池盒'],['turn','有迴轉尺寸']];
const wheels=[['4','四輪'],['3','三輪']];
const keys=['輪數／型式','使用尺寸（長 × 寬 × 高）','收折或拆卸','迴轉空間','車重與最大載重','電池版本與原廠續航','配置提醒'];
function add(brand,model,url,o){
 const item=!o.custom&&old.find(p=>p.brand===brand&&(p.name===model||p.name.startsWith(model+' ')));
 const title=model+(o.suffix?' '+o.suffix:'');
 const p=item||{id:brand+'::'+title,name:title,brand,type:'電動代步車',dispFeats:[],searchAliases:o.aliases||[]};
 if(!item)extra.push(p);
 records.set(p.id,{...o,model,title,url});
}
const ctURL=m=>ct+m+'-'+m+'.html';
const metric=(x)=>x.map(n=>n/10).join(' × ')+' 公分';
const priceLabel='（原廠標示，非實際續航保證）';
function c(m,d,r,w,load,b,range,notes={},url=ctURL(m)){
 const {className='中型（原廠分類）',wheel=4,flags=[],stow='',detail='',custom=false}=notes;
 add('建迪',m,url,{wheel,flags,stow,detail,custom,className,dim:metric(d),turn:'迴轉半徑 '+r/10+' 公分',mass:w+' 公斤（含電池）',load,battery:b,range});
}
c('HS-928',[1600,720,1280],1860,178,226,'12 V／75 Ah ×2','50 公里',{className:'大型（原廠分類）',detail:'可旋轉高背座椅；原廠列有轉彎減速。'});
c('HS-890',[1520,670,1260],1680,106.5,135,'12 V／50 Ah ×2','37.5 公里',{className:'大型（原廠分類）',detail:'可旋轉及前後調整座椅，另有手煞車。'});
c('HS-828',[1400,720,1360],1660,142,181,'12 V／50 Ah ×2','37 公里',{className:'大型（原廠分類）',detail:'座椅可旋轉，椅背角度可調。'});
c('HS-745',[1420,640,1250],1420,99.97,205,'12 V／50 Ah ×2','36.5 公里',{className:'大型（原廠分類）',detail:'後避震；座椅可旋轉及前後調整。'});
c('HS-328',[1120,590,935],1450,55,136,'12 V／22 Ah ×2','17.5 公里',{flags:['separate'],stow:'原廠列免工具快拆；未列最大拆件尺寸及重量',detail:'成車 59 公分是扶手寬；座椅可折，不等於整車可折。只對照 HS-328，不套 HS-328A。'});
c('HS-360',[1164,590,950],1415,84,100,'12 V／36 Ah ×2','平路無障礙定速約 3–4 小時；原廠未列公里數',{stow:'原廠列座椅可折，未確認可整車摺疊',detail:'時數與公里數不能直接比較；不能用最高時速換算。'});
c('HS-520',[1200,690,1155],1400,97,136,'12 V／50 Ah ×2','39 公里',{stow:'分離式車架是為保養與更換電瓶；未核到整車折疊或搬運快拆規格',detail:'以原廠此頁 10 km/h 正文配置；不可只看網址字樣套用其他速度版本。'},ct+'%E4%B8%AD%E5%9E%8B%E5%9B%9B%E8%BC%AA%E4%BB%A3%E6%AD%A5%E8%BB%8A-HS-520-12km.html');
c('HS-589',[1290,580,1150],1565,98.5,135,'12 V／50 Ah ×2','40 公里',{detail:'可旋轉座椅；扶手寬度可調，請以實際設定確認通行寬。'});
const electricFold=ct+'HS-268%28%E6%89%8B%29-HS-268%28%E6%89%8B%29.html';
const manualFold=ct+'HS-268%28%E9%9B%BB%29-HS-268%28%E9%9B%BB%29.html';
c('HS-268',[953,512,953],1140,33.62,115,'鋰離子 25.2 V／11.6 Ah ×1；原廠另列可選鉛酸','表列鋰電版本 15 公里；不套用選配電池',{className:'電動摺疊',flags:['fold','battery'],stow:'電動摺疊 77.5 × 51.2 × 54 公分；有可拆式電池盒',detail:'原廠正文為電動摺疊，勿用網址括號判版本。'},electricFold);
c('HS-268M',[953,512,953],1140,32.82,115,'鋰離子 25.2 V／11.6 Ah ×1','15 公里',{className:'手動摺疊',flags:['fold','battery'],stow:'手動摺疊 78 × 51.2 × 54 公分；有可拆式電池盒',detail:'原廠正文為手動摺疊；與 HS-268 電動折版分開。',custom:true},manualFold);
c('HS-925',[1590,690,1275],1800,100,136,'12 V／50 Ah ×2','35 公里',{wheel:3,className:'機車造型',detail:'三輪是產品構造；不把它列入四輪補助對照。',custom:true});
const karmaDealer={kind:'康揚列出的臺東電動指定經銷及維修點（品牌級）',url:kg.replace('featured_item/','store-6/'),shops:[{name:'安康健康生活館（更生醫療儀器）',place:'臺東市長沙街 176 號',phone:'089341097'}]};
add('康揚','KS-747.2',kg+'ks-747-2tw/',{wheel:4,className:'',dim:'133–180 × 67–69 × 110–134 公分',stow:'原廠表列收合 133 × 67 × 59.5 公分；不是便攜整車摺疊分類',turn:'最小迴轉半徑 157.5 公分；倒車迴轉寬度 183 公分',mass:'109.6 公斤（不含電池 79 公斤）',load:135,battery:'12 V／50 Ah ×2',range:'42 公里',detail:'可旋轉座椅。型號後綴與不同電池方案不能混用。',disClaim:true,dealer:karmaDealer});
add('康揚','KS-646.2',kg+'ks-646-2tw/',{wheel:4,className:'',dim:'131.5–156.5 × 62.5–67.5 × 115–134 公分',stow:'原廠表列收合 120.5 × 62.5 × 88.5 公分；原廠另列可拆座椅，不等於便攜折疊車',turn:'最小迴轉半徑 139 公分；倒車迴轉寬度 172 公分',mass:'92.7 公斤（不含電池 71.3 公斤）',load:135,battery:'12 V／36 Ah ×2',range:'35 公里',detail:'可拆式旋轉座椅；不要與 KS-646TW 混用。',disClaim:true,dealer:karmaDealer});
function b(m,id,d,load,b,r,mass,o={}){
 add('必翔',m,ps+(o.desktop?'':'mobile/')+'goods.php?id='+id,{wheel:4,dim:d,mass,load,battery:b,range:r,...o});
}
b('TE-SL7-4',58,'105 × 54.8 × 89 公分',113,'12 V／10 Ah ×2','8–10 公里','35 公斤（原廠總重）',{flags:['fold','battery'],className:'摺疊款',stow:'可摺疊、電池快拆；未核到收合三邊尺寸'});
b('TE-FS4',59,'110 × 58 × 88 公分',91,'磷酸鐵鋰 24 V／10 Ah','15–18 公里','35 公斤（原廠總重）',{flags:['fold'],className:'摺疊款',stow:'可摺疊；未核到收合三邊尺寸',detail:'只採磷酸鐵鋰款；不套其他電池版本。'});
b('TE-889DXD',65,'140 × 95 × 100 公分',159,'12 V／36 Ah ×4','45–48 公里','141 公斤（原廠總重）',{desktop:true,className:'雙人座',dual:true,detail:'原廠列為雙人座；非身障項次 30 的單人使用規格。'});
b('TE-889XLSN',56,'143 × 68 × 130 公分',225,'12 V／75 Ah ×2','63 公里','147 公斤（原廠總重）',{suffix:'（原廠表列配置）',className:'大型（原廠分類）',detail:'原廠未獨立給出加車罩後的外尺寸與重量；不要把表列配置當作含罩尺寸。'});
b('TE-888N',603,'125 × 65 × 112 公分',136,'12 V／36 Ah ×2','40 公里','82 公斤（原廠總重）',{className:'中型（原廠分類）',suffix:'（T 型／P 型把手）',detail:'兩頁所列車體尺寸及電池相同；握把形式不同。',links:[{url:ps+'mobile/goods.php?id=51',label:'核對原廠 P 型把手版本'}]});
b('TE-889N',50,'130 × 58 × 113 公分',136,'12 V／36 Ah ×2','40 公里','85 公斤（原廠總重）',{className:'大型（原廠分類）',suffix:'（P 型把手）',custom:true,detail:'品牌頁只核到 P 型把手；不拿這筆補舊型錄 T 型把手。'});
b('TE-J-9',53,'125 × 68 公分；高度未列',136,'12 V／50 Ah ×2','42 公里','',{className:'大型（原廠分類）',detail:'原廠列多向旋轉座椅；此頁未核到總高及車重。'});
b('TE-888iX',663,'125 × 60 × 120 公分',136,'12 V／36 Ah ×2 或 12 V／50 Ah ×2','36 Ah：26–30 公里；50 Ah：26–32 公里','同頁總重有 87／93 公斤與 77 公斤不同標示，暫不採單一車重',{className:'中型（原廠分類）',detail:'兩種標示電池的里程分開，請問實品配置及含電池總重。'});
b('TE-9AS',221,'140 × 60 × 136 公分',136,'12 V／50 Ah ×2','35–38 公里','105 公斤（原廠總重）',{className:'大型（原廠分類）',detail:'可旋轉座椅，無段式調整把手。'});
// 2026-12-18：輔具資源入口網補收、只有登錄沒有原廠規格的代步車。不給輪數與收納資料，所以輪數、收納篩選不會選到。
const portal=root.AT_PORTAL_COVERAGE?.scooter||{};
for(const id of Object.keys(portal)){if(!records.has(id))records.set(id,{...portal[id],id,regOnly:true,load:'',dim:'',turn:'',flags:[]});}
const pending='尚未核對';
function get(p){return records.get(p.id);}
function matches(p,w,how){const x=get(p);return !!x&&(!w||String(x.wheel)===w)&&(!how||(how==='turn'?!!x.turn:x.flags?.includes(how)));}
const filled=x=>!!(x&&x.id&&window.AT_GAP_V74?.filled?.({id:x.id}));
function label(x){return x.regOnly?(filled(x)?'入口網登錄｜規格已補查原廠資料':'僅入口網登錄｜還沒查到原廠規格'):x.wheel+' 輪'+(x.className?'｜'+x.className:'');}
function facts(p){const x=get(p);
 if(x.regOnly)return keys.map((k,i)=>[k,i===keys.length-1?(filled(x)?'輔具資源入口網有登錄這款；上方規格是補查的原廠資料（見規格出處）。選購前請用精確型號向廠商確認電池版本與實際配置。':'輔具資源入口網有登錄這款，本站還沒查到原廠規格；請用精確型號向廠商或輔具中心確認尺寸、迴轉與電池。'):pending]);
 return [label(x),x.dim,x.stow||'未核到整車可折或可拆搬運資料',x.turn||'未核到原廠此版本的迴轉數值',
 (x.mass?x.mass+'；':'車重未列；')+'最大載重 '+x.load+' 公斤',x.battery+'；'+x.range+priceLabel,
 x.detail||'請核對實際車身與電池版本。'].map((v,i)=>[keys[i],v]);
}
function subsidy(p){const x=get(p);
 if(x.regOnly)return [['長照 EC12｜電動代步車','限租賃；本站尚未核對此款規格與臺東特約供應，補助項目待核對。'],['身障項次 30｜電動代步車','補助項目待核對；入口網有登錄不等於符合補助，須先評估及核定。']];
 return (x.wheel===3?[['還要確認','三輪款能不能申請補助，請帶型號先問臺東縣輔具資源中心或承辦。']]:[]).concat([['長照 EC12｜電動代步車',x.wheel===3?'限租賃；可能不適用：本款是三輪，長照 EC12 能不能租這款請問個管員或承辦；本站未確認本型號在臺東可租。':x.dual?'限租賃；本款為雙人座，是否可依個別情況提供請問承辦。':'限租賃；還沒查到此款兩前輪內側距，也還沒確認臺東有沒有特約廠商，請先問輔具中心。'],
 ['身障項次 30｜電動代步車',x.dual?'本款為雙人座，不符本項單人使用規定。':x.wheel===3?'可能不適用：身障項次 30 以四輪為原則，本款是三輪。':x.disClaim?'原廠列為身障補助品項；前輪內側距與個人核定仍須確認。':'未核到此版本完整規格證據；先評估及核定，不以車寬或相似款推定。']]);
}
function sources(p){const x=get(p);if(x.regOnly)return [x.url,...(x.links||[])].map((url,i)=>({url,label:'看輔具資源入口網的同型號登錄'+(i?'（第 '+(i+1)+' 筆）':'')}));return [{url:x.url,label:'看原廠同型號規格與照片'},...(x.links||[])];}
function copy(p){return (window.AT_GAP_V74?window.AT_GAP_V74.facts(facts(p),p,'scooter'):facts(p)).map(([k,v])=>k+'：'+v).concat([(get(p).regOnly?'入口網登錄：':'原廠資料：')+get(p).url,'詢問時請確認前輪胎內側距、所選電池版本與使用空間。']);}
root.AT_DM_SCOOTER={extra,get,facts,sources,copy,subsidy,label,matches,handling,wheels,noteBase,condition,ltc,dis};
})(window);
