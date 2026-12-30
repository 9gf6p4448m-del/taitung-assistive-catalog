(function(root){
'use strict';
const opts={
 ltc:[['EA01-3','沐浴椅'],['EA01-2','便盆椅']],
 dis:[['167','沐浴椅（一般型）'],['168','便盆椅（一般型）']],
 ltcAdd:[],
 disAdd:[['169','附輪'],['170','利於移位之扶手'],['171','具仰躺功能'],['172','具空中傾倒功能']]
};
const uses=[['shower','沐浴椅'],['toilet','如廁用'],['dual','洗澡／如廁兩用']];
const verifiedBath=new Set([
 '康揚::好方便 201（CC5050）','康揚::保時潔（CC-5051／Ergo Aqua）',
 '光星 NOVA::AQUA 介護移位型','光星 NOVA::9020 背靠式洗澡椅',
 '光星 NOVA::KING plus 洗澡椅','光星 NOVA::AMiGO 手推移位型',
 '光星 NOVA::Baja 空中傾倒型','耀宏醫療 YAHO::YH125-5 不銹鋼空中傾倒便器椅',
 '恆伸::ER50005 巧浴椅（加寬有扶手洗澡椅）','耀宏儀器 YAHO::YH122-1 鋁合金洗澡椅（有背）'
]);
const wheels=[['none','無輪'],['wheeled','有輪']];
const review=p=>root.AT_BATH_REVIEW.get(p);
const info=p=>{const a=root.AT_BATH_INFO.info(p), v=root.AT_GAP_V74?.bathProof?.(p);return v?.wheel?{...a,wheel:v.wheel}:a;};
function use(p){const v=root.AT_GAP_V74?.bathProof?.(p);if(v?.use)return v.use;return p.type==='沐浴椅'?'shower':p.type==='純便盆椅'?'toilet':p.type==='便盆／沐浴兩用'?'dual':'';}
const useLabel=p=>uses.find(([k])=>k===use(p))?.[1]||'用途待確認';
function matchesUse(p,key){return !key|| (key==='wash'?(verifiedBath.has(p.id)||!!root.AT_GAP_V74?.bathProof?.(p)?.wash):use(p)===key);}
const useNote=p=>use(p)==='toilet'?'原廠未標示可洗澡':(verifiedBath.has(p.id)||root.AT_GAP_V74?.bathProof?.(p)?.wash)?'原廠明示可沐浴':'沐浴用途待確認';

const condition='有輪不等於符合身障 169；須至少 2 輪可鎖固，且配備骨盆帶。';
function lookup(p){
 if(!review(p)||p.govOnly)return {l:[],d:[]};
 const u=use(p),r=review(p),wash=u==='shower'||u==='dual', toilet=u==='toilet'||u==='dual';
 const l=[...(wash?['EA01-3']:[]),...(toilet?['EA01-2']:[])];

 const d=[...(wash?['167']:[]),...(toilet?['168']:[])];
 if(r.arms&&/原廠列項次 170/.test(r.arms))d.push('170');
 if(r.tilt&&/^原廠列 172/.test(r.tilt))d.push('172');

 return {l,d};
}
function details(p){
 const r=review(p), a=lookup(p), e=info(p), rows=[];
 const l=a.l.map(c=>c+' '+opts.ltc.find(([n])=>n===c)[1]).join('／');
 const d=a.d.filter(c=>c==='167'||c==='168').map(c=>c+' '+opts.dis.find(([n])=>n===c)[1]).join('／');
 rows.push(['長照','EA01（限購置）'+(l?'；依用途查找：'+l:'')]);
 rows.push(['身障本體','依用途查找：'+d+(r.base==='commode'?'；原廠補助標示 168':r.base==='shower'?'；原廠配備依官方表對照 167':r.base==='listed'?'；原廠有列補助分類':'；本型號實際背靠及配置請先確認')]);
 if(use(p)==='dual')rows.push(['兩用款','依申請用途擇一，不是兩筆本體補助。']);
 if(e.wheel==='wheeled')rows.push(['身障 169（附輪）','尚未確認。'+r.wheelExtra]);
 if(r.arms)rows.push(['身障 170（移位扶手）',r.arms]);
 if(r.tilt)rows.push(['身障 172（空中傾倒）',r.tilt]);
 if(r.note)rows.push(['來源提醒',r.note]);
 return rows;
}
function sources(p){
 const e=info(p), r=review(p);
 if(!r)return [];
 const first={url:p.site||p.url,label:/\.jpg(?:$|[?#])/i.test(p.url)?'看原廠同型號型錄圖':'看品牌原廠產品頁／照片'};
 const out=first.url?[first]:[];
 if(e.source&&e.source!==first.url)out.push({url:e.source,label:'看原廠同型號手冊或配備文件'});
 if(p.gov)out.push({url:p.gov,label:'看衛福部輔具資源入口網的同型號資料'});
 return out.filter(s=>/^https:\/\//.test(s.url));
}
const models={'好方便 201':'CC5050','保時潔':'CC-5051','AQUA 介護':'AQUA','AMiGO':'AMiGO','Baja':'Baja','KING plus':'KING plus'};
function model(p){return p.model||Object.entries(models).find(([key])=>p.name.includes(key))?.[1]||p.name.match(/\b(?:YH[0-9-]+|9020)\b/)?.[0]||'';}
function facts(p){return root.AT_BATH_REVIEW.facts(p);}
root.AT_DM_BATH={opts,uses,wheels,use,useLabel,matchesUse,useNote,info,review,condition,lookup,details,sources,model,facts};
})(window);
