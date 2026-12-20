(function(root){
'use strict';
const sources={ltc:'https://1966.gov.tw/LTC/cp-6453-69940-207.html',dis:'https://law.moj.gov.tw/LawClass/LawGetFile.ashx?FileId=0000326887&lan=C',cross:'https://www.mohw.gov.tw/dl-101150-4a11b900-418b-4d24-9689-da22b6d58b0d.html'};
const options={
 wheelchair:{
 ltc:[['EC01','A 款・非輕量化量產型'],['EC02','B 款・輕量化量產型'],['EC03','C 款・量身訂製型']],
 dis:[['04','非輕量化量產型'],['05','輕量化量產型'],['06','客製型'],['10','高活動型・基礎型'],['11','高活動型・進階型']],
 ltcAdd:[['EC04','附加 A・利於移位'],['EC05','附加 B・仰躺'],['EC06','附加 C・空中傾倒']],
 disAdd:[['07','利於移位'],['08','仰躺'],['09','空中傾倒']]},
 walker:{
 ltc:[['EB01','不鏽鋼製單支拐杖'],['EB02','鋁製單支拐杖'],['EB03','助行器'],['EB04','帶輪型助步車（助行椅）']],
 dis:[['42','單支拐杖・量產型'],['43','單支拐杖・客製型'],['44','助行器・一般型'],['45','助行器・輪管型或助起型（R 型）'],['46','帶輪型助步車（助行椅）'],['47','姿勢控制型助行器'],['48','軀幹支撐型步態訓練器']],ltcAdd:[],disAdd:[]}
};
const frontIDs=new Set(['光星 NOVA::4080 推推GO 5 前兩輪助行器','感恩使者::ZHCN1921-2 健步前兩輪助行器']);
const standardRoll=(url)=>({l:['EB04'],d:['46'],url,note:'原廠資料列手控煞車、駐車鎖定與休憩座；以實際配備和個人評估為準。'});
const star='https://www.novaortho.com.tw/uploads/CQoRsPuYFZypUfhN.pdf#page=4';
const preset={
 '康揚::輕鬆行 100（EZ Walker 100）':standardRoll('https://www.karma.com.tw/featured_item/ez-walker-100/'),
 '光星 NOVA::4206 經典款收合式助步車':standardRoll('https://www.novaortho.com.tw/product/35'),
 '光星 NOVA::STAR mini 收合式助步車':standardRoll(star),
 '光星 NOVA::STAR 收合式助步車':standardRoll(star),
 '光星 NOVA::R82 Crocodile 姿勢控制型助步車':{d:['47'],url:'https://www.novaortho.com.tw/product/148',note:'同型號可後拉，原廠列定向控制及單向防倒退／阻力調整。按實際配備評估。'},
 '光星 NOVA::friend 前臂支撐型助步車（姿勢控制型）':{l:['EB04'],d:['46','47'],url:'https://www.novaortho.com.tw/uploads/gYZzasYBOKBvhLPm.pdf#page=17',note:'原廠型錄列身障 47 或 46，依實品與評估對照，不是兩項都適用。'},
 '光星 NOVA::friend II 前臂支撐型助步車（姿勢控制型）':{l:['EB04'],d:['46','47'],url:'https://www.novaortho.com.tw/uploads/gYZzasYBOKBvhLPm.pdf#page=17',note:'原廠型錄列身障 47 或 46，依實品與評估對照，不是兩項都適用。'},
 '光星 NOVA::R82 Mustang 軀幹支撐型步態訓練器':{d:['48'],url:'https://www.novaortho.com.tw/product/149',note:'臺灣原廠列胸部支撐，另有定向控制、單向防倒退／阻力調整、座椅及前臂支撐；須核對實配與評估。'}
};
function byRegex(s,r){return [...new Set((s.match(r)||[]).map(x=>x.padStart(2,'0')))];}
function lookup(cat,p){
 const D=root.AT_DM;
 if(!options[cat]||p.govOnly)return {l:[],d:[]};
 if(cat==='wheelchair'){
  const [[,ltc],[,dis]]=D.wheelSubsidy(p);
  const l=byRegex(ltc,/EC0[1-6]/g);
  const cleaned=dis.replace(/CP3[23]/g,'');
  const d=byRegex(cleaned,/(?<![0-9])(?:1[01]|[4-9])(?![0-9])/g);
  return {l,d};
 }
 if(D.mobilityKind(p)==='cart')return {l:[],d:[]};
 const [[,ltc],[,dis]]=D.caneSubsidy(p);
 const blocked=s=>/待確認|待查|尚未|不直接|臺灣供應版本|須另查/.test(s);
 let l=blocked(ltc)?[]:byRegex(ltc,/EB0[1-4]/g);
 let d=blocked(dis)?[]:byRegex(dis,/(?<![0-9])4[2-8](?![0-9])/g);
 // Existing type labels alone do not verify hand braking, parking lock, and rest seat.
 l=l.filter(x=>x!=='EB04');
 d=d.filter(x=>x!=='46');
 if(frontIDs.has(p.id))return {l:['EB03'],d:['45']};
 const x=preset[p.id];
 if(x)return {l:[],...x};
 return {l,d};
}
function details(cat,p){
 const a=lookup(cat,p), c=options[cat];
 if(!c)return [];
 if(cat==='wheelchair')return root.AT_DM.wheelSubsidy(p);
 const name=(codes,all)=>codes.map(id=>id+' '+all.find(([key])=>id===key)?.[1]).join('／');
 const fallback=root.AT_DM.caneSubsidy(p);
 const pending=(s,reason,re)=>!re.test(s)?s:reason;
 return [['長照',a.l.length?'規格對照 '+name(a.l,c.ltc):pending(fallback[0][1],'現有原廠資料不足以對照助步車條件；依實品確認。',/可對照 EB04|代理標示 EB04/)],
 ['身障',a.d.length?'項目對照 '+name(a.d,c.dis):pending(fallback[1][1],'尚未核到同型號配備足以對照；依實品確認。',/可對照 46|代理標示 47/)]];
}
root.AT_DM_MOBILITY_POLICY={sources,options,lookup,details};
})(window);
