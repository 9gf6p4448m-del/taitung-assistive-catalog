// v74：舊版型錄（index.html）沿用舊資料。顯示前把內部核對用語換成民眾看得懂的說法，
// 與新版產品頁一致（例如「待確認」→「還要確認」）。只改畫面上的文字，不改屬性與連結。
(function(){
  'use strict';
  var G=window.AT_GAP_V74;if(!G||!G.words||typeof document==='undefined'||!document.body||typeof MutationObserver==='undefined')return;

  // v74 第六輪：商店、經銷網、展商平台與檔案代管網站的連結不顯示；改完字後只剩標題或空白的項目也收起來
  var NOTMAKER=/(^|\.)(wheelchair\.com\.tw|gothe\.tw|ezcare2525\.com\.tw|shopify\.com|fliphtml5\.com|yaozh\.com|neww\.tw|amazonaws\.com|line\.me|medicalexpo\.com|webnode\.tw|webnode\.page|just4u\.tw|ez66\.com\.tw|ez66\.com|momoshop\.com\.tw|pchome\.com\.tw|shopee\.tw|rakuten\.com\.tw)$|^shop\.(?!mayo-care\.)/;
  function tidy(el){var x=el;while(x&&x!==document.body&&/^(LI|P|DD|SPAN|SMALL)$/.test(x.nodeName)){var t=(x.textContent||'').replace(/\s+/g,'');if(t===''||/^[^：:]{1,14}[：:]$/.test(t)){if(x.querySelector&&x.querySelector('a,button,input,img'))return;var up=x.parentNode;x.style.display='none';x=up;}else return;}}
  function links(root){if(!root.querySelectorAll)return;var a=root.nodeName==='A'?[root]:Array.prototype.slice.call(root.querySelectorAll('a[href]'));
    a.forEach(function(l){var h='';try{h=new URL(l.getAttribute('href')||'',location.href).hostname;}catch(e){return;}if(!NOTMAKER.test(h))return;var up=l.parentNode;l.remove();if(up)tidy(up);});}
  function fix(node){
    if(node.nodeType===3){var t=G.words(node.nodeValue);if(t!==node.nodeValue){node.nodeValue=t;if(!t.trim()&&node.parentNode)tidy(node.parentNode);}return;}
    if(node.nodeType!==1||node.nodeName==='SCRIPT'||node.nodeName==='STYLE')return;
    links(node);
    var w=document.createTreeWalker(node,4,null),n,list=[];while((n=w.nextNode()))list.push(n);list.forEach(fix);
  }
  fix(document.body);
  new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='characterData')fix(m.target);else m.addedNodes.forEach(fix);});})
    .observe(document.body,{childList:true,subtree:true,characterData:true});
})();
