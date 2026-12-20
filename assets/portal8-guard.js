(function(root){
'use strict';
// v53：入口網補收的 8 類款式（portal8）還沒有本站核對紀錄。
// 這裡讓各類模組遇到這些款式時，只顯示入口網登錄與「待核對」，不套用已核對款的規格或補助對照。
const P8=p=>!!(p&&p.portal8);
const pendingType=p=>(p.type||'型式待核對')+(/待核對|可能不準/.test(p.type||'')?'':'（種類依產品名稱判斷，可能不準）');
const facts=p=>[['型式',pendingType(p)],['規格與配備','本站尚未核對原廠規格；請以入口網登錄頁及原廠資料為準。'],['補助項目','待核對；請先問輔具中心，經評估及核定後才算數。']];
const lookup=()=>({l:[],d:[]});
const subsidy=()=>[['長照','補助項目待核對，請先問輔具中心。'],['身障','補助項目待核對，須先評估及核定。']];
const sources=p=>/^https:\/\/newrepat\.sfaa\.gov\.tw\//.test(p.gov||'')?[{url:p.gov,label:'看輔具資源入口網的產品登錄'}]:[];
const copy=p=>[...facts(p).map(([k,v])=>k+'：'+v),'輔具資源入口網登錄：'+(p.gov||'')];
function wrap(obj,name,alt){
 if(!obj||typeof obj[name]!=='function')return;
 const orig=obj[name];
 obj[name]=function(p,...rest){return P8(p)?alt(p,...rest):orig.call(this,p,...rest);};
}
function wrapLabel(obj){
 if(!obj||typeof obj.label!=='function')return;
 const orig=obj.label;
 obj.label=function(x,...rest){return x?orig.call(this,x,...rest):'型式待核對';};
}
const mods=[root.AT_DM_BED,root.AT_DM_MATTRESS,root.AT_DM_CUSHION,root.AT_DM_HOIST,root.AT_DM_TRANSFER];
for(const m of mods){
 wrap(m,'facts',facts);wrap(m,'lookup',lookup);wrap(m,'subsidy',subsidy);wrap(m,'sources',sources);wrap(m,'copy',copy);
 wrap(m,'matches',(p,...keys)=>keys.every(k=>!k));
 wrapLabel(m);
}
wrap(root.AT_DM_HOIST,'pairing',()=>null);
wrap(root.AT_DM_HOIST,'status',()=>'本站尚未核對吊帶配對。');
wrap(root.AT_DM_TRANSFER,'requirements',()=>'補助規格待核對。');
const B=root.AT_DM_BATH;
if(B){
 wrap(B,'lookup',lookup);wrap(B,'sources',sources);wrap(B,'facts',facts);
 wrap(B,'details',()=>subsidy());
}
root.AT_PORTAL8_GUARD={P8,facts,sources};
})(window);
