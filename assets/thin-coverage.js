/* Bounded neutral coverage review: additive exact registry item; no inferred local supply. */
(function(){'use strict';var p={
  "sourceId": 108,
  "brand": "滙嘉健康生活科技",
  "name": "智慧光纖薄墊監視器",
  "model": "HIME-001-A",
  "registry": "00011-000001",
  "codes": [
    "EI04",
    "EI05"
  ],
  "updated": "2026-12-04 19:19",
  "types": [
    "bed",
    "home-safety"
  ],
  "summary": "薄墊感測床上活動與離床狀態，並提供久臥、未翻身及生理徵象提醒。",
  "features": [
    "薄墊感測，不需配戴在身上",
    "離床／床緣、久臥／未翻身與設備異常提醒"
  ],
  "verify": [
    "先核對床墊、薄墊放置方式及原廠手冊；不是自動翻身設備，也不取代照護或醫療判斷。",
    "請確認通知由誰接收、誰能到場，現場演練離床與斷網情境；持續感測不等於遠端通知一定送達。",
    "確認閘道器、網路／行動通訊及訂閱是否包含在租賃配置中，另問停電備援、維修與資料隱私。"
  ],
  "id": "ltcat::00011-000001",
  "type": "離床／久臥提醒",
  "feats": [
    "local_pending"
  ],
  "optFeats": [],
  "ltc": "限租賃",
  "ltcBand": "",
  "ltcAdd": "",
  "ltcPos": "",
  "ltcPlain": "本產品官方長照給付限租賃；臺東供應、租金及個人給付仍待確認。",
  "dis": "",
  "disAdd": "",
  "disTags": [
    "EI04",
    "EI05"
  ],
  "disPlain": "EI為長照智慧科技輔具碼別，不是身障補助認證。",
  "codeText": "EI04／EI05；LTCAT 00011-000001",
  "source": "https://ltcat.mohw.gov.tw/Public/ProductDetail/108",
  "gov": "https://ltcat.mohw.gov.tw/Public/ProductDetail/108",
  "url": "",
  "site": "",
  "govOnly": false,
  "vend": false,
  "featsChecked": true,
  "unk": false,
  "notes": "HIME-001-A 00011-000001 EI04 EI05 滙嘉健康生活科技股份有限公司；LTCAT列製造商。2026-12-09核對直接產品頁。不同於HIME-001-E或USC坐墊，未套用其規格。",
  "license": "",
  "warranty": "",
  "localRental": {
    "status": "pending",
    "evidence": [],
    "checkedAt": "2026-12-09"
  },
  "checkedAt": "2026-12-09",
  "publicDifference": "以薄墊感測離床、床緣與久臥狀態；通知方式與床墊配置須另確認。",
  "dispFeats": [
    "薄墊感測，不需配戴在身上",
    "離床／床緣、久臥／未翻身與設備異常提醒"
  ]
},c=AT_CATEGORIES.smart;
if(c.items.some(function(x){return x.id===p.id;}))throw new Error('Duplicate HIME record');c.items.push(p);
AT_CATALOG_EVIDENCE.records[p.id]={checkedAt:'2026-12-09',links:[{url:p.gov,label:'LTCAT官方型號資料',detail:'精確型號、EI04／EI05及限租賃；不是臺東供應確認',main:true,status:'readable'}],roles:[{label:'LTCAT登錄製造商',names:['滙嘉健康生活科技股份有限公司']}],notes:['2026-12-09核對直接產品頁；官方頁更新2026-12-04 19:19。','HIME-001-A不同於HIME-001-E或USC系列，不混用型號與配置。','官方建議售價不是租金；未取得臺東精確型號、特約與備查租金證據。'],attention:''};
function countText(s){return String(s).replace(/7款/g,'8款').replace(/首批8款/g,'本頁8款');}
['subtitle','shopNote','guideHtml','footerNote'].forEach(function(k){c[k]=countText(c[k]);});Object.keys(c.htmlOverrides).forEach(function(k){c.htmlOverrides[k]=countText(c.htmlOverrides[k]);});
c.guideHtml=c.guideHtml.replace('WhizPad同時登錄EI04／EI05，僅算一款。','WhizPad與HIME-001-A各自同時登錄EI04／EI05，每個型號都只算一款。');
window.AT_COVERAGE_NOTES={
  "cushion": {
    "輪椅座墊 E 款（填充式氣囊）": "目前列2款Vicair型號，康揚是臺灣產品資料來源，不代表市場只有這個品牌。請由專業人員比較坐姿、尺寸與不同結構，不能將連通氣囊當成相同設計。"
  },
  "hoist": {
    "移位機專用吊帶": "目前列3款Bestcare型號，不是通用相容清單。請帶主機及吊架型號，確認原廠允許的吊帶、尺寸、掛點與承重；其他品牌可見「更多篩選」中的選用說明。"
  },
  "smart": {
    "excretion": "目前列1款已核對的EI03型號，不代表只有這款。排泄處理設備須先由醫護人員評估；不要把一般便盆椅當成同類智慧設備。",
    "location": "目前列1款已核對的外出定位租賃型號，不代表市場只有這款。室內感測、藍牙鞋墊與戶外定位不同，請確認通訊、訂閱及使用者意願。"
  }
};
function link(url,label){return '<a href="'+url+'">'+label+' ↗</a>';}
AT_CATEGORIES.hoist.guideHtml+='<h3>找其他品牌的吊帶，先核對主機</h3><p>吊帶不是通用配件；款名有「通用」也不等於可以搭任何移位機。帶主機與吊架型號，請供應商確認原廠允許的吊帶、尺寸、掛點、承重及使用情境，再接受評估與操作訓練。</p><p>'+link('https://yongyuemedical.com/product_d.php?id=194&lang=tw&tb=1','臺灣供應商：Birdie EVO吊帶選型詢問')+'。此頁是款式詢問來源，未核實可列的精確SKU與吊架組合，未加入產品卡；不代表適用於本站其他主機、已有庫存或臺東可供應。</p><p>'+link('https://www.fda.gov.tw/tc/siteListContent.aspx?id=51943&sid=4275','食藥署：移位機與吊帶安全警訊')+'；'+link('https://www.invacare.eu.com/sites/eu/files/csv_migration/product_docs/technical_docs/DTEC011201_60128520~E.pdf#page=20','Invacare Birdie EVO原廠使用手冊')+'。</p>';
AT_CATEGORIES.cushion.guideHtml+='<h3>填充式氣囊的收錄範圍</h3><p>目前列Vicair專家五O2、專家九O2，臺灣產品來源為康揚；品牌與通路角色不同。這是本頁已核對的例子，不代表市場只有這個品牌，也不代表比其他坐墊更適合。</p><p>連通式氣囊、填充式氣囊、凝膠與泡棉不是同一結構。比較前先請專業人員核對坐姿、尺寸、皮膚照護與維護方式，不用不同結構湊成同類。</p>';
c.guideHtml+='<h3>目前單一型號的用途</h3><p>本輪核對LTCAT直接產品頁及更新公告後，排泄照顧、外出定位各仍列1款。這是本頁的收錄範圍，不是市場完整清單。可用'+link('https://ltcat.mohw.gov.tw/Public/Products','LTCAT官方產品查詢')+'再核對新登錄，並帶型號撥<a href="tel:1966">1966</a>確認臺東服務。</p><p>未把室內定點感測當成外出定位，也未把購置型定位鞋墊列入本頁租賃清單。</p>';
var prev=AT_FAMILY.matches;AT_FAMILY.matches=function(item,cat,q,local){var s=String(q||'').normalize('NFKC').toLowerCase().replace(/[\s\-－–—]+/g,'');if(item.id===p.id&&/^hime001/.test(s)&&s!=='hime001a')return false;return prev(item,cat,q,local);};
window.AT_THIN_REVIEW={checkedAt:'2026-12-09',newIds:[p.id],resolvedGroups:8};
})();
