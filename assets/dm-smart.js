(function(root){
'use strict';
const registry='https://ltcat.mohw.gov.tw/Public/Products';
const sfaa='https://newrepat.sfaa.gov.tw/home/pavs/product';
const local='https://ttshbltc.ttshb.gov.tw/article/detail/JAQ9WMZKWX';
const rules='https://ttshbltc.ttshb.gov.tw/ttshb/file/news/242/%E4%BF%AE%E6%AD%A3%E9%95%B7%E6%9C%9F%E7%85%A7%E9%A1%A7%E6%9C%8D%E5%8B%99%E7%94%B3%E8%AB%8B%E5%8F%8A%E7%B5%A6%E4%BB%98%E8%BE%A6%E6%B3%95_%E9%83%A8%E5%88%86%E6%A2%9D%E6%96%87%E5%8F%8A%E9%99%84%E8%A1%A8.pdf#page=60';
const situations=[
 ['home-safety','家中異常想有人知道'],['location','出門怕走失'],['bed','離床或久臥想收到提醒'],
 ['bed-care','想輔助翻身或調床'],['mobility','需要站立、走路或代步輔助'],['seating','想看輪椅坐姿或座面壓力'],['excretion','需要臥床排泄照顧']
];
const classes={EI01:'移位類',EI02:'移動類',EI03:'沐浴排泄類',EI04:'居家照顧床類',EI05:'安全看視類'};
const modes=[['rent','長照輔具平台登錄：租賃'],['purchase','長照輔具平台登錄：標示購置（不等於可補助）'],['reference','社家署一般參考']];
const classify=p=>modes.find(([key])=>key===p.statusGroup)?.[1]||'';
const official=p=>p.codes.map(x=>x+' '+classes[x]).join('／');
const maker=p=>p.officialVendor+'（'+p.vendorRole+'）';
const tr={
 103:{signal:'鞋墊內建藍牙；不自行連網，不是連續 GPS。',recipient:'家屬或照顧者在 App 看最近回傳的位置。',limit:'要有支援的路過手機且手機可連網；偏遠地區可能只顯示最後一次更新。'},
 107:{signal:'非接觸式感測；登錄說明不使用攝影機。',recipient:'跌倒等事件可推播；先問誰接、多久回應。',limit:'問要裝在哪些空間、浴廁涵蓋及斷線有沒有通知。'},
 140:{signal:'室內主機雙向通話；可搭配紅外線不活動感測。',recipient:'登錄方案列監控中心；未確認臺東有同一服務。',limit:'問涵蓋地區、停電備援與到場流程。'},
 119:{signal:'空間感測器及呼叫器。',recipient:'事件可推播到手機；登錄方案寫有基本推播額度。',limit:'感測器需插電，手機須維持通訊；先問斷網或漏報怎麼處理。'},
 144:{signal:'隨身定位器；品牌列戶外 GPS、室內 Wi-Fi 定位。',recipient:'App 查看位置與電子圍籬通知。',limit:'定位與傳送是兩件事；確認行動網路涵蓋、充電、訂閱與在臺服務。'},
 142:{signal:'座面壓力感測；不取代減壓坐墊。',recipient:'使用 iSeat App 或裝置提醒；遠端通知未核實。',limit:'原廠手冊列藍牙，輪椅座寬 16–18 吋、座深 16–19 吋。'},
 108:{signal:'非穿戴光纖薄墊，可看床緣、離床、久臥。',recipient:'依租用方案確認接收裝置與通知人。',limit:'是床邊提醒，不會翻身；核對床墊相容及斷線通知。'},
 92:{signal:'依設定輔助翻身，可設定角度與時間。',recipient:'操作與照護人員先核對；不是單純床邊通報。',limit:'先評估適配，問緊急停止、停電及故障時如何照護。'},
 96:{signal:'感測排泄後處理清潔，包含沖洗及烘乾。',recipient:'照顧者須配合照護與清潔；不是無人看護。',limit:'先讓醫護評估禁忌，確認耗材、尺寸與清潔維修。'}
};
const originals={
 142:[['看康揚原廠硬體說明','https://www.karma.com.tw/iseat-faq-hardware/']],
 144:[['看原廠 Tack GPS Plus 比較','https://www.tackgps.app/zh/pages/tack-at-a-glance']],
 'sfaa-smart::4bc1e2b49ff927f601a031c8a29302da':[['看原廠 ED1000 沖澡款','https://www.osmile.com.tw/ED1000bath.php']],
 'sfaa-smart::4bc1e2b49be9195a019cb19bd68d7b69':[['看原廠系列（非此款料號證明）','https://www.vistatec.com.tw/solution_detail/17/']]
};
function facts(p){
 const x=tr[p.sourceId];
 return [
  ['主要功能',p.publicDifference],['感測／使用方式',x?.signal||'這個欄位未核到足夠的同配置資料。'],
  ['通知誰／如何查看',x?.recipient||'通知與回應機制未核實；若有通知功能，先問誰接、誰能到場。'],
  ['環境與使用限制',x?.limit||p.verify?.[0]||'請核對實際環境、使用人與服務方案。'],
  ['資料類型、碼別與配置',classify(p)+(p.registry?'｜'+official(p)+'｜登錄碼 '+p.registry:'｜無 LTCAT 登錄對照')]
 ];
}
function aliases(p){
 const extras={'home-safety':['居家看視'],'location':['定位','走失'],'bed':['離床提醒'],'bed-care':['床與翻身'],'mobility':['走路','代步'],'seating':['座面感測','坐姿'],'excretion':['排泄照顧']};
 return [...(p.searchAliases||[]),...p.codes,...p.types.flatMap(k=>extras[k]||[])];
}
function sources(p){
 const old=originals[p.sourceId||p.id]||[];
 const refs=old.map(([label,url])=>({label,url}));
 const official={url:p.source,label:p.registry?'看 LTCAT 同款登錄與配備':'看社家署的產品／系列資料'};
 return p.registry?[official,...refs]:[...refs,official];
}
function subsidy(p){
 return [
 ['長照',p.statusGroup==='rent'?official(p)+'；LTCAT 列限租賃。地方備查、供應與個人核定要另確認。':
 p.statusGroup==='purchase'?official(p)+'；LTCAT 明細欄標示「限購置」，本站不納入租賃。實際能否申請及適用管道，請向承辦確認。':'社家署一般參考；未核對 LTCAT 給付登錄。'],
 ['身障','未核對此款身障補助基準；EI 是長照碼別，不是身障補助項次。']
 ];
}
function copy(p){
 return [maker(p),classify(p),p.registry?'LTCAT 登錄碼 '+p.registry+'；'+official(p):'未核對 LTCAT 登錄',
  '請問臺東是否受理這個完整型號和方案？若是租賃，請確認特約單位、備查租金、服務範圍，及斷線／停電如何處理。',
  '產品資料：'+p.source];
}
const snapshot='2026-12-17';
root.AT_DM_SMART={facts,subsidy,sources,copy,aliases,official,classify,maker,classes,modes,situations,snapshot,local,registry,rules,sfaa};
})(window);
