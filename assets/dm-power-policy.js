(function(root){
'use strict';
const rule={ltc:'https://1966.gov.tw/LTC/cp-6453-69940-207.html',dis:'https://law.moj.gov.tw/LawClass/LawGetFile.ashx?FileId=0000326887&lan=C'};
const types=[['14','電動輪椅－基礎型'],['15','電動輪椅－進階型']];
const options=[['16','沙發型座椅'],['17','擺位型椅架'],['18','電動變換姿勢功能'],['19','特殊規格控制器'],['20','新車內建鋰系電池'],['21','控制器操作位置調整']];
const data={};
function entry(name,code,attachments={}, brand='康揚', url=''){
 data[brand+'::'+name]={code:String(code),extras:attachments,url};
}
const battery='原廠列有鋰系電池配置，須核對新車出廠版本。';
const posture='原廠列有電動座姿配置，須核對實際功能；並非每台都有。';
const sofa='原廠對照沙發型座椅配置。';
const mount='原廠對照擺位型椅架配置。';
entry('輕易遊',14,{20:battery});
entry('擺變小朋遊',14,{17:mount,18:'原廠列有空中傾倒配置。'});
entry('eFlexx 易遊金剛',14,{20:battery});
entry('New 劍齒虎 標準椅',15,{18:'電動傾倒版或電動傾倒＋仰躺版；無電動附加版不列。',20:battery});
entry('New 劍齒虎 沙發椅',15,{16:sofa,18:'原廠另列電動姿勢調整版本；無電動附加版不列。',20:battery});
entry('炫風馬M 標準椅',15,{18:'有電動傾倒／仰躺選配；無電動附加版不列。'});
entry('炫風馬M 擺位椅',15,{17:mount,18:posture});
entry('霹靂馬 沙發椅',15,{16:sofa,20:battery});
entry('霹靂馬 標準椅',15,{18:'僅 KP-31.2T 空中傾倒款。KP-31.2 標準款不列。',20:battery});
entry('變色龍 Kameleon',15,{17:mount,18:posture});
entry('EVO Altus',15,{17:mount,18:'原廠列有電動站立；其他姿勢調整以實際配置為準。'});
entry('KP-40 劍齒虎系列',15,{20:battery});
entry('天王獅 沙發椅',15,{16:sofa});
entry('天王獅 標準椅',15,{18:posture});
entry('兜風站 (KP-80) 站立式',15,{18:'原廠列電動站立；以實際配置為準。'});
entry('炫風馬 標準椅',15,{18:posture});
entry('炫風馬 沙發椅',15,{16:sofa});
entry('KP-25.2',15);
entry('Caneo Q 電動輪椅(收合型)',14,{20:battery},'光星 NOVA','https://www.novaortho.com.tw/uploads/IKNuyCRzGiDJBOhy.pdf#page=2');
entry('AS Power 電動輪椅 收合型',14,{20:battery},'光星 NOVA','https://www.novaortho.com.tw/uploads/gXYZLjHaHOvuvBio.pdf');
function get(p){
 if(p.govOnly||!Object.hasOwn(data,p.id))return null;
 const x=data[p.id],url=x.url||root.AT_POWER_COMPARE.get(p)?.url;
 return url?{...x,url}:null;
}
function label(p){
 const x=get(p);return x?types.find(([code])=>code===x.code)[1]+'（身障 '+x.code+'）':'身障本體款別待確認';
}
function subsidy(p){
 const x=get(p);
 return [['身障購置補助',x?'原廠標示對照項次 '+x.code+'（'+types.find(([code])=>code===x.code)[1].split('－')[1]+'）；依實際配置與審查為準':'已收錄產品；尚未確認本型號可對照項次 14 或 15。'],
 ['長照','電動輪椅 EC11（限租賃）；不是購置補助，本站未確認本型號在臺東可租。']];
}
function parts(p){
 const x=get(p);return x?options.filter(([code])=>Object.hasOwn(x.extras,code)).map(([code,n])=>[n+'（身障 '+code+'）',x.extras[code]]):[];
}
root.AT_DM_POWER_POLICY={rule,types,options,get,label,subsidy,parts};
})(window);
