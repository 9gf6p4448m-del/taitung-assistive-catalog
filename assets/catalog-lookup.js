(function (root) {
  'use strict';
  function folded(s) {
    return String(s || '').normalize('NFKC').toLowerCase().replace(/[\u2010-\u2015\u2212]/g,'-').trim();
  }
  function compact(s) {
    return folded(s).replace(/[\s._-]+/g,'').replace(/[柺枴]/g,'拐');
  }
  var synonyms=[['洗澡椅','沐浴椅','洗澡椅'],['便盆椅','馬桶椅','便器椅'],['病床','電動床','照顧床','護理床'],['拐杖','手杖'],['助行器','助步器']];
  function variants(n,xs){
    var out=[[n,xs]];
    synonyms.forEach(function(g){g.forEach(function(w){if(n.indexOf(w)>=0)g.forEach(function(v){
      if(v===w)return;var sub=function(t){return t.split(w).join(v);};out.push([sub(n),xs.map(sub)]);});});});
    return out;
  }
  function modelCodes(s) {
    return folded(s).match(/\b(?:[a-z]{1,10}[ -]?)?\d{2,}[a-z0-9]*(?:[-.][a-z0-9]+)*\b|\b[a-z]{1,10}[ -]?\d[a-z0-9]*(?:[-.][a-z0-9]+)*\b/g)||[];
  }
  var aliases=[
    [/康揚|\bkarma\b/i,'karma 康揚 康陽'],
    [/光星|\bnova\b/i,'nova 光星'],
    [/維順|heartway/i,'heartway 維順'],
    [/雃博|wellell/i,'wellell 雃博 apex'],
    [/耀宏|yaho/i,'yaho 耀宏'],
    [/樂輔|bestcare/i,'bestcare 樂輔'],
    [/天群|ez.go/i,'天群 ez-go gumt'],
    [/強生|just.?4u/i,'強生 just4u'],
    [/祥巽|輪昇|sanction/i,'祥巽 輪昇 sanction wheelrise'],
    [/必翔|pihsiang/i,'必翔 pihsiang']
  ];
  // 原廠同款產品頁 https://www.hengshen-tw.com/product_1510041.html
  function verifiedModel(p) {
    return p.id==='居家企業::恆伸有靠背洗澡椅-藍綠色'?'ER50002':'';
  }
  function makeIndex(categories,names) {
    var items=[];
    Object.keys(categories).forEach(function(k){
      var c=categories[k];
      c.items.forEach(function(p){
        var shown=window.AT_BRAND_SHOW?window.AT_BRAND_SHOW(p.brand):p.brand;var brand=[p.brand,shown!==p.brand?shown:'',p.officialVendor].filter(Boolean).join(' ');
        var identity=brand+' '+p.name;
        var brandKeys=[brand].concat(aliases.filter(function(a){return a[0].test(identity);}).map(function(a){return a[1];}));
        var models=[verifiedModel(p),p.model,p.registry].concat(p.searchAliases||[],modelCodes(p.name)).filter(Boolean);
        var fields=[p.name].concat(brandKeys,models,[p.type]).filter(Boolean);
        items.push({id:p.id,catKey:k,category:names[k]||c.tabLabel||c.heading,brand:shown,name:p.name,model:verifiedModel(p)||p.model||'',old:!!p.govOnly,
          keys:fields.map(compact),brandKeys:brandKeys.map(compact),names:[p.name].map(compact),models:models.map(compact)});
      });
    });
    return items;
  }
  function search(index,input) {
    var q=folded(input).slice(0,120), n0=compact(q), xs=q.split(/\s+/).map(compact).filter(Boolean);
    if(n0.length<2&&n0!=='拐')return [];
    var ns=variants(n0,xs);
    return index.map(function(p,index){
      var best=null;
      ns.forEach(function(v){var r=rankOf(p,v[0],v[1]);if(r!==null&&(best===null||r<best))best=r;});
      return best===null?null:{item:p,rank:best,order:index};
    }).filter(Boolean).sort(function(a,b){
      return a.rank-b.rank||Number(a.item.old)-Number(b.item.old)||a.order-b.order;
    }).map(function(x){return x.item;});
  }
  function rankOf(p,n,xs){
    {
      var direct=p.models.indexOf(n)>=0||p.names.indexOf(n)>=0;
      var brandModel=xs.length>1&&xs.some(function(t){return p.models.indexOf(t)>=0;})&&xs.every(function(t){return p.keys.some(function(k){return k.indexOf(t)>=0;});});
      if(p.old&&!direct&&!brandModel)return null;
      var rank=direct?0:brandModel?1:p.brandKeys.indexOf(n)>=0?2:p.keys.some(function(k){return k.indexOf(n)===0;})?3:
        p.keys.some(function(k){return k.indexOf(n)>=0;})||xs.length>1&&xs.every(function(t){return p.keys.some(function(k){return k.indexOf(t)>=0;});})?4:99;
      return rank===99?null:rank;
    }
  }
  var lastResult=null;
  function returnFocus(){
    if(lastResult&&document.contains(lastResult)){lastResult.focus({preventScroll:true});}
    lastResult=null;
  }
  function mount(index,linkFor,openEntry) {
    var form=document.getElementById('catalog-lookup-form');if(!form)return;
    var input=document.getElementById('catalog-keyword'),results=document.getElementById('catalog-lookup-results'),
      status=document.getElementById('catalog-lookup-status'),list=document.getElementById('catalog-lookup-list'),
      more=document.getElementById('catalog-lookup-more'),clear=document.getElementById('catalog-lookup-clear');
    var matches=[],limit=8;
    function el(name,cls,text){
      var x=document.createElement(name);if(cls)x.className=cls;if(text)x.textContent=text;return x;
    }
    function show(){
      var prev=list.children.length;list.replaceChildren();
      matches.slice(0,limit).forEach(function(item){
        var li=el('li'),a=el('a','catalog-result-link');a.href=linkFor(item);
        a.appendChild(el('strong','',item.name));
        a.appendChild(el('span','catalog-result-meta',[item.category,item.brand,item.model&&item.name.indexOf(item.model)<0?'型號 '+item.model:'',item.old?'舊型號':''].filter(Boolean).join(' · ')));
        a.addEventListener('click',function(e){
          if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
          e.preventDefault();lastResult=a;openEntry(item);
        });
        li.appendChild(a);list.appendChild(li);
      });
      more.hidden=matches.length<=limit;
      more.textContent='再看 '+Math.min(8,Math.max(0,matches.length-limit))+' 筆';
      return prev;
    }
    form.addEventListener('submit',function(e){
      e.preventDefault();limit=8;var q=input.value.trim();
      matches=search(index,q);results.hidden=false;clear.hidden=!q;
      status.textContent=compact(q).length<2?'請輸入至少兩個字或字元。':matches.length?'找到 '+matches.length+' 筆產品資料。點品名看規格；結果不是品牌推薦。':'目前找不到這個品牌或型號。試試產品本體上的型號、少打幾個字，或改從下方種類查找。';
      show();status.focus();
    });
    more.addEventListener('click',function(){limit+=8;var prev=show();var next=list.children[prev];if(next)next.querySelector('a').focus();});
    clear.addEventListener('click',function(){input.value='';matches=[];limit=8;show();results.hidden=true;clear.hidden=true;input.focus();});
    document.querySelectorAll('[data-catalog-example]').forEach(function(b){
      b.addEventListener('click',function(){input.value=b.textContent.trim();form.requestSubmit();});
    });
  }
  root.AT_CATALOG_LOOKUP={verifiedModel:verifiedModel,makeIndex:makeIndex,search:search,mount:mount,returnFocus:returnFocus};
})(window);
