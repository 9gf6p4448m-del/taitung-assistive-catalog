(function(){
  var SAVED_KEY='at_saved_v1';
  var LEGACY_KEY='wheelchair_saved_v1';
  var FONT_KEY='wheelchair_font_v1';
  var WHEEL_ADD_LABEL={a:'A 利於移位',ab:'A 利於移位＋B 椅背可仰躺',ac:'A 利於移位＋C 整張座椅可後傾',abc:'A 利於移位＋B 椅背可仰躺＋C 整張座椅可後傾'};
  var WHEEL_ADD_VERIFIED=window.AT_WHEEL_ADD_VERIFIED||{};

  function esc(s){
    return String(s==null?'':s).replace(/[&<>"]/g,function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];
    });
  }
  function loadStore(k,fb){
    try{var v=localStorage.getItem(k);return v?JSON.parse(v):fb;}catch(e){return fb;}
  }
  function saveStore(k,v){
    try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}
  }
  function captureFocus(root){
    var a=document.activeElement;
    return (a&&root&&root.contains(a)&&a.getAttribute)?a.getAttribute('data-fkey'):null;
  }
  function restoreFocus(root,key){
    if(!key||!root)return;
    var els=root.querySelectorAll('[data-fkey]');
    for(var i=0;i<els.length;i++){
      if(els[i].getAttribute('data-fkey')===key){els[i].focus({preventScroll:true});return;}
    }
  }
  function copyText(txt,msgEl,count,label,returnEl){
    // v74：分享／複製的文字和畫面一樣，先把內部核對用語換成民眾看得懂的說法
    var GW=typeof window!=="undefined"&&window.AT_GAP_V74;if(GW&&GW.words)txt=GW.words(txt);
    function ok(){msgEl.textContent=(label==='匿名詢問文字'?'已複製匿名詢問文字，尚未傳送給任何人。':'已複製 '+count+' '+label+'，可直接貼到 LINE 或記事本！');}
    function fail(){msgEl.textContent='瀏覽器不允許自動複製，請改用「列印清單」或手動選取文字複製。';}
    function fallback(){
      var ta=document.createElement('textarea');
      ta.value=txt;ta.style.position='fixed';ta.style.left='-9999px';
      document.body.appendChild(ta);ta.select();
      var copied=false;
      try{copied=!!document.execCommand('copy');}catch(e){copied=false;}
      document.body.removeChild(ta);
      if(returnEl)returnEl.focus({preventScroll:true});
      return copied;
    }
    function copyNow(){
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(txt).then(ok,function(){if(fallback())ok();else fail();});
      }else{
        if(fallback())ok();else fail();
      }
    }
    // 手機先叫出系統分享（LINE、訊息等）；按取消不顯示錯誤；不支援或失敗才改成複製。
    if(navigator.share){
      var data=/^https?:\/\/\S+$/.test(txt)?{url:txt}:{text:txt};
      msgEl.textContent='';
      navigator.share(data).then(function(){},function(e){if(e&&e.name==='AbortError')return;copyNow();});
      return;
    }
    copyNow();
  }

  // ===== 字體大小 =====
  function applyFont(sz){
    document.documentElement.style.fontSize=sz;
    document.querySelectorAll('.fbtn').forEach(function(b){
      b.setAttribute('aria-pressed',b.getAttribute('data-fsize')===sz?'true':'false');
    });
    saveStore(FONT_KEY,sz);
  }
  var initFont=loadStore(FONT_KEY,'100%');
  if(initFont==='100%'||initFont==='118%'||initFont==='135%')applyFont(initFont);
  document.querySelectorAll('.fbtn').forEach(function(b){
    b.onclick=function(){applyFont(b.getAttribute('data-fsize'));};
  });

  // ===== 跨頁備忘清單（與舊版 wheelchair_saved_v1 相容遷移）=====
  function loadSavedList(){
    var list=loadStore(SAVED_KEY,null);
    if(Array.isArray(list))return list.filter(function(x){return x&&typeof x==='object'&&x.id;});
    var legacy=loadStore(LEGACY_KEY,[]);
    if(Array.isArray(legacy)&&legacy.length){
      var migrated=legacy.map(function(id){
        var parts=String(id).split('::');
        return {
          id:String(id),
          catKey:'wheelchair',
          catLabel:'輪椅／電動代步車',
          brand:parts[0]||'',
          name:parts.slice(1).join('::')||String(id),
          type:'輪椅／代步車',
          ltcPlain:'請切換上方「輪椅（手動／電動）」或「電動代步車」頁籤查看完整補助明細',
          disPlain:'請切換上方「輪椅（手動／電動）」或「電動代步車」頁籤查看完整補助明細',
          codeText:'舊版清單匯入'
        };
      });
      saveStore(SAVED_KEY,migrated);
      return migrated;
    }
    return [];
  }
  var savedList=loadSavedList();
  function findSavedIndex(id){
    for(var i=0;i<savedList.length;i++){if(savedList[i].id===id)return i;}
    return -1;
  }



  function navSnapshot(){
    return {cat:curCatKey,limit:showLimit,scrollY:window.scrollY,
      compareOpen:compareOpen,filtersOpen:document.getElementById('filter-panel').open,
      viewMode:viewMode,
      guideOpen:document.getElementById('guide-summary').parentElement.open,
      advancedOpen:document.querySelector('details.adv').open};
  }
  function restoreFromLocation(event){
    var snapshot=(event&&event.state)||window.history.state||{};
    restoringHistory=true;
    readUrlParams();
    showLimit=snapshot.limit||PAGE_SIZE;compareOpen=!!snapshot.compareOpen;
    renderCatTabs();renderShops();render();renderSaved();
    document.getElementById('filter-panel').open=!!snapshot.filtersOpen;
    document.getElementById('guide-summary').parentElement.open=!!snapshot.guideOpen;
    document.querySelector('details.adv').open=!!snapshot.advancedOpen;
    restoringHistory=false;
    requestAnimationFrame(function(){
      if(selectedItemId)focusLinkedItem();
      else if(compareOpen){var h=document.getElementById('compare-heading');h.scrollIntoView();h.focus({preventScroll:true});}
      else {window.scrollTo(0,snapshot.scrollY||0);if(viewMode==='home'&&window.AT_CATALOG_LOOKUP)AT_CATALOG_LOOKUP.returnFocus();}
    });
  }
  function productURL(entry){
    var params=new URLSearchParams(entry.returnQuery||'');
    params.set('cat',entry.catKey);params.set('item',entry.id);
    var c=CATS[entry.catKey],p=c&&c.items.find(function(x){return x.id===entry.id;});
    if(p&&p.govOnly)params.set('old','1');
    return window.location.pathname+'?'+params.toString();
  }
  function openEntry(entry){
    window.history.replaceState(navSnapshot(),'',window.location.href);
    window.history.pushState({cat:entry.catKey,limit:PAGE_SIZE,compareOpen:false},'',productURL(entry));
    restoreFromLocation();
  }
  function focusLinkedItem(){
    var p=data.find(function(x){return x.id===selectedItemId;});
    if(p){var el=document.getElementById('card-'+p._idx);if(el){el.scrollIntoView({block:'start'});el.focus({preventScroll:true});}}
  }
  function selectedComparison(){
    var ids=Array.isArray(compareByCat[curCatKey])?compareByCat[curCatKey]:[];
    return data.filter(function(p){return ids.indexOf(p.id)>=0;}).slice(0,3);
  }
  function toggleCompare(p){
    var selected=selectedComparison(),ids=selected.map(function(x){return x.id;}),i=ids.indexOf(p.id);
    var status=document.getElementById('compare-status');
    if(i<0&&ids.length>=3){status.textContent='同類最多比較3款。請先移除其中一款，再加入「'+p.name+'」。';var card=document.getElementById('card-'+p._idx),local=card&&card.querySelector('.copy-msg');if(local)local.textContent=status.textContent;return;}
    if(i>=0)ids.splice(i,1);else ids.push(p.id);
    compareByCat[curCatKey]=ids;saveStore('at_compare_v1',compareByCat);
    status.textContent=(i>=0?'已從比較移除：':'已加入本類比較：')+p.name+'。共'+ids.length+'款。';
    document.querySelectorAll('[data-compare-id]').forEach(function(b){
      var on=ids.indexOf(b.getAttribute('data-compare-id'))>=0;b.setAttribute('aria-pressed',on?'true':'false');b.textContent=on?'✓ 已加入比較':'＋ 加入比較';
    });
    if(!ids.length)compareOpen=false;
    renderComparison();syncUrlParams();
  }
  var compareNearOrigin=null;
  function showComparison(origin){
    compareNearOrigin=origin||null;
    compareOpen=true;renderComparison();syncUrlParams();
    var h=document.getElementById('compare-heading');h.scrollIntoView({block:'start'});h.focus({preventScroll:true});
  }
  function hoistCard(p){
    var hr=window.AT_HOIST_REVIEW,e=hr.get(p),pair=hr.exactPair(p),other=hr.other(p),role=hr.role(p);
    var h=role?'<p class="sub"><b>'+esc(role)+'</b></p>':'';
    if(pair){
      var target={id:other.id,catKey:'hoist',returnQuery:''};
      h+='<section class="hoist-pair" aria-label="原廠有列的搭配"><h4>原廠有列的搭配</h4><p>'+esc(pair.text)+'</p><p class="sub">'+esc(pair.check)+'</p>'
        +'<div class="hoist-pair-actions"><a class="btn-inline" data-hoist-pair href="'+esc(productURL(target))+'">看配對'+(p.id===pair.mainId?'吊帶':'主機')+' '+esc(other.model)+'</a>'
        +'<button type="button" class="btn-inline" data-hoist-copy>分享這組搭配</button></div><p class="copy-msg" data-hoist-msg aria-live="polite"></p><p class="sub"><a href="'+esc(pair.source)+'">核對臺灣原廠資料</a></p></section>';
    }else if(e.load){h+='<p class="sub">'+esc(e.load)+(e.source?' <a href="'+esc(e.source)+'">看規格來源</a>':'')+'</p>';}
    if(hr.oldLicense(p))h+='<p class="source-attention">'+esc(hr.oldNote(p))+' <a href="'+esc(hr.legacySource)+'">看食藥署公告</a></p>';
    return h;
  }
  function attachCardActions(shown){
    shown.forEach(function(p){
      var card=document.getElementById('card-'+p._idx),actions=document.createElement('div');actions.className='card-actions';
      var selected=selectedComparison().some(function(x){return x.id===p.id;});
      var compare=document.createElement('button');compare.type='button';compare.className='btn-inline';
      compare.setAttribute('data-compare-id',p.id);compare.setAttribute('aria-label','比較 '+p.name);compare.setAttribute('aria-pressed',selected?'true':'false');
      compare.textContent=selected?'✓ 已加入比較':'＋ 加入比較';compare.onclick=function(){toggleCompare(p);};actions.appendChild(compare);
      var copy=document.createElement('button');copy.type='button';copy.className='btn-inline';copy.textContent='分享這款';copy.setAttribute('aria-label','分享 '+p.name);
      var msg=document.createElement('div');msg.className='copy-msg';msg.setAttribute('aria-live','polite');
      copy.onclick=function(){copyText(inquiryLines(entryFor(p,CAT)).concat(['',window.AT_POLICY.inquiryFooter]).join('\n'),msg,1,'款詢問資料',copy);};
      var nearby=document.createElement('button');nearby.type='button';nearby.className='btn-inline pri compare-near';
      nearby.setAttribute('data-compare-near',p.id);nearby.hidden=true;
      nearby.onclick=function(){showComparison(nearby);};
      actions.appendChild(nearby);actions.appendChild(copy);card.querySelector('.card-top').after(actions);card.appendChild(msg);
      if(CAT.key==='hoist'){
        var jump=card.querySelector('[data-hoist-pair]'),copyPair=card.querySelector('[data-hoist-copy]');
        if(jump)jump.onclick=function(event){
          if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
          event.preventDefault();openEntry({id:window.AT_HOIST_REVIEW.other(p).id,catKey:'hoist',returnQuery:''});
        };
        if(copyPair)copyPair.onclick=function(){
          copyText(['想詢問樂輔 PL150NPY 移位機與 SL-YPH400 吊帶這組搭配。']
            .concat(window.AT_HOIST_REVIEW.inquiry(p),['是否可以先安排評估或詢問租賃？','',window.AT_POLICY.inquiryFooter]).join('\n'),card.querySelector('[data-hoist-msg]')||msg,1,'組詢問資料',copyPair);
        };
      }
    });
  }
  function renderComparison(){
    var selected=selectedComparison(),section=document.getElementById('compare-sec'),body=document.getElementById('compare-body');
    document.getElementById('compare-n').textContent=selected.length;
    document.getElementById('compare-launch').disabled=!selected.length;
    document.getElementById('compare-tray').hidden=!selected.length;
    var ids=selected.map(function(p){return p.id;});
    document.querySelectorAll('[data-compare-near]').forEach(function(b){
      b.hidden=ids.length<2||ids.indexOf(b.getAttribute('data-compare-near'))<0;
      b.textContent='比較這 '+ids.length+' 款';
    });
    document.getElementById('compare-heading').textContent=CAT.tabLabel+'：'+selected.length+'款比較';
    section.hidden=!compareOpen||!selected.length;
    document.getElementById('compare-turn-note').hidden=!(CAT.key==='scooter'||selected.some(function(p){return CAT.key==='wheelchair'&&p.type==='電動輪椅';}));
    body.innerHTML='';
    selected.forEach(function(p){
      var e=entryFor(p,CAT),card=document.createElement('article');card.className='compare-card';
      var facts=AT_PUBLIC_REVIEW.compareFacts(p,CAT);
      var motor=CAT.key==='wheelchair'&&p.type==='電動輪椅';
      var manual=CAT.key==='wheelchair'&&window.AT_MANUAL_COMPARE.get(p);
      var exact=(motor&&window.AT_POWER_COMPARE.get(p))||manual;
      var review=motor&&window.AT_POWER_AUDIT.get(p);
      var factHtml='<dl class="compare-facts">'+facts.map(function(f){return '<dt>'+esc(f[0])+'</dt><dd>'+esc(f[1])+'</dd>';}).join('')+'</dl>';
      var blank=facts.length>1&&facts.every(function(f){return /^(資料待確認(?:／資料待確認)?|本站未核對同配置)$/.test(f[1]);});
      if(review&&review.kind==='registry')factHtml='<p class="sub compare-no-spec">'+esc(review.comment)+'</p>';
      else if(blank)factHtml='<p class="sub compare-no-spec">這款目前沒有足以並排的規格。'+(motor?'請用下方來源與型號詢問車寬、座椅尺寸、承重及可調功能。':'仍可查看下方來源與詢問重點；不把缺資料當成沒有這個功能。')+'</p>';
      var exactLink=exact?'<br><a href="'+esc(exact.url)+'">'+esc(exact.sourceType?'核對此型號的'+exact.sourceType:'核對此型號的原廠規格')+'</a>':(review&&review.kind==='registry'?'<br><a href="'+esc(review.url)+'">看同型號官方登錄（不含規格）</a>':'');
      var features=motor?(exact&&exact.rows[3]?[exact.rows[3]]:[]):(p.dispFeats||[]).concat(e.physical||[]).map(function(f){return (CAT.featPlain&&CAT.featPlain[f])||f;});
      card.innerHTML='<h3>'+esc(p.name)+'</h3><p>'+esc(dispBrand(p))+'<br>'+esc(e.modelLabel)+'：'+esc(e.model)+(CAT.key==='smart'?'<br><strong>'+esc(p.ltc)+'</strong>':'')+exactLink+'</p>'+factHtml+(exact&&exact.note?'<p class="sub">'+esc(exact.note)+'</p>':'')+'<details class="code"><summary>看來源、完整資訊與補助</summary><dl>'
        +'<dt>用途與已整理功能</dt><dd>'+esc(p.summary||p.type)+'<ul>'+(features.length?features.map(function(x){return '<li>'+esc(x)+'</li>';}).join(''):'<li>功能規格尚未完整整理，不代表沒有此功能。</li>')+'</ul></dd>'
        +'<dt>選用前確認</dt><dd><ul>'+e.checks.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></dd>'
        +'<dt>購置／租賃與在地服務</dt><dd>'+esc(e.mode)+'。臺東精確型號供應及費用待確認，不代表沒有。</dd>'
        +'<dt>補助項目對照，不是個人核定</dt><dd>'+(entrySummary(e)?esc(entrySummary(e)):'長照：'+esc(e.ltcPlain)+'<br>身障：'+esc(e.disPlain))+'</dd>'
        +(e.sourceNote?'<dt>來源提醒</dt><dd>'+esc(e.sourceNote)+'</dd>':'')
        +'<dt>來源與查核日期</dt><dd>'+e.sources.map(function(s){return '<a href="'+esc(s.url)+'">'+esc(s.label)+' ↗</a>';}).join('<br>')+'<p>'+esc(e.codeText)+(e.checkedAt?'<br>資料查詢日：'+esc(e.checkedAt):'')+'</p></dd></dl></details>'
        +'<a class="btn-inline" href="'+esc(productURL(e))+'" data-original>回原產品卡</a> <button type="button" class="btn-inline" data-remove-compare aria-label="從比較移除 '+esc(p.name)+'">移除此比較</button>';
      card.querySelector('[data-original]').onclick=function(event){event.preventDefault();openEntry(e);};
      card.querySelector('[data-remove-compare]').onclick=function(){toggleCompare(p);if(compareOpen)document.getElementById('compare-heading').focus();else goResults();};
      body.appendChild(card);
    });
  }
  function setupComparison(){
    document.getElementById('compare-launch').onclick=function(){showComparison(null);};
    document.getElementById('compare-back').onclick=function(){
      var source=compareNearOrigin;compareNearOrigin=null;
      compareOpen=false;renderComparison();syncUrlParams();
      if(source&&source.isConnected&&!source.hidden){
        source.scrollIntoView({block:'center'});source.focus({preventScroll:true});
      }else goResults();
    };
    document.getElementById('compare-clear').onclick=function(){compareByCat[curCatKey]=[];saveStore('at_compare_v1',compareByCat);compareOpen=false;render();goResults();};
    document.getElementById('compare-copy').onclick=function(){
      var selected=selectedComparison(),lines=['【'+CAT.tabLabel+'比較詢問清單】'];
      selected.forEach(function(p,i){
        lines.push('\n'+(i+1)+'.');
        lines=lines.concat(inquiryLines(entryFor(p,CAT)));
      });
      lines.push('\n'+window.AT_POLICY.inquiryFooter);
      copyText(lines.join('\n'),document.getElementById('compare-msg'),selected.length,'款比較詢問資料',document.getElementById('compare-copy'));
    };
    window.addEventListener('popstate',restoreFromLocation);
  }

  function goResults(){
    var el=document.getElementById('count');
    requestAnimationFrame(function(){el.scrollIntoView({block:'start'});el.focus({preventScroll:true});});
  }
  function familyCandidates(q){
    return CAT_KEYS.map(function(k){
      var all=CATS[k].items.filter(function(p){return window.AT_FAMILY.matches(p,CATS[k],q);});
      var includeOld=!window.AT_FAMILY.intent(q)&&all.some(function(p){return p.govOnly&&window.AT_FAMILY.identityScore(p,q)>=95;});
      var items=all.filter(function(p){return !p.govOnly||includeOld;});
      var score=items.reduce(function(n,p){return Math.max(n,window.AT_FAMILY.identityScore(p,q));},0);
      return {key:k,count:items.length,score:score,oldCount:items.filter(function(p){return p.govOnly;}).length};
    }).filter(function(x){return x.count;}).sort(function(a,b){return b.score-a.score||b.count-a.count||CAT_KEYS.indexOf(a.key)-CAT_KEYS.indexOf(b.key);});
  }
  function familyIncludesOld(q,key){
    var found=familyCandidates(q).filter(function(x){return x.key===key;})[0];
    return !!(found&&found.oldCount&&CATS[key].supportsOldToggle);
  }
  function familyTarget(q){
    var intent=window.AT_FAMILY.intent(q),candidates=familyCandidates(q);
    return intent?intent.cat:(candidates.length?candidates[0].key:CAT_KEYS[0]);
  }
  function searchFamily(q,targetCat){
    q=String(q||'').trim();if(!q)return;
    var intent=window.AT_FAMILY.intent(q);
    var target=targetCat||familyTarget(q);
    suspendUrlSync=true;
    if(target&&target!==curCatKey)switchCategory(target);
    suspendUrlSync=false;selectedItemId='';compareOpen=false;viewMode='category';hasCategorySelection=true;
    var route=window.AT_FAMILY.routes(intent).filter(function(r){return r.cat===curCatKey;})[0];
    st.type=route?route.type:'';st.old=familyIncludesOld(q,curCatKey);document.getElementById('old').checked=st.old;
    st.brand='';st.ltc='';st.dis='';st.feats={};st.q=q;st.scope='global';showLimit=PAGE_SIZE;
    document.getElementById('q').value=q;
    
    render();
    requestAnimationFrame(function(){var help=document.getElementById('query-help');help.scrollIntoView({block:'start'});help.focus({preventScroll:true});});
  }
  function renderQueryHelp(){
    var box=document.getElementById('query-help');if(!box)return;
    box.innerHTML='';box.hidden=!st.q;
    if(!st.q)return;
    var intent=window.AT_FAMILY.intent(st.q);
    var p=document.createElement('p'),candidates=familyCandidates(st.q);
    var title=document.createElement('h3');title.textContent='查詢「'+st.q+'」：相關類別與資料';box.appendChild(title);
    p.textContent=intent?intent.note:(candidates.length?'在本站 10 類收錄的款式中比對名稱、型號與描述。下列類別連結不是適用建議，也不是完整市場搜尋。':'本站預設顯示的資料未找到這個名稱或型號。請確認拼字、刪除多餘字詞；舊款可在相關類別開啟舊型號查看，或帶原廠名稱／照片詢問輔具中心。未收錄不代表沒有這種輔具。');
    box.appendChild(p);
    if(st.scope==='local'){var localNote=document.createElement('p');localNote.className='sub';localNote.textContent='目前只在「'+CAT.tabLabel+'」內比對；下列連結可改看相關類別，不會自行切換。';box.appendChild(localNote);}
    var shown=intent?window.AT_FAMILY.routes(intent).map(function(r){
      var found=candidates.filter(function(x){return x.key===r.cat;})[0];
      return found?Object.assign({},found,{summary:r.summary}):null;
    }).filter(Boolean):candidates;
    shown.forEach(function(x){
      var row=document.createElement('div');row.className='query-path';
      var b=document.createElement('button');b.type='button';b.className='btn-inline';
      b.textContent=(x.key===curCatKey?'目前看':'改看')+CATS[x.key].tabLabel+'（'+x.count+' 款）';
      b.setAttribute('aria-pressed',x.key===curCatKey?'true':'false');
      b.onclick=function(){searchFamily(st.q,x.key);};row.appendChild(b);
      var description=document.createElement('p');description.className='sub';description.textContent=(x.summary||window.AT_FAMILY.summaries[x.key])+(x.oldCount?' 含'+x.oldCount+'筆舊型號資料，僅供查閱，不代表目前供貨。':'');row.appendChild(description);box.appendChild(row);
    });
    if(intent&&intent.id==='transfer'){
      var limit=document.createElement('p');limit.className='sub';limit.textContent='移位機類也包含專用吊帶等配件。本站不是完整目錄；找不到特定種類或型號時，不會用其他產品冒充。';box.appendChild(limit);
    }
    if(intent&&intent.related)(intent.related||[]).forEach(function(link){
      var b=document.createElement('button');b.type='button';b.className='btn-inline';b.textContent=link.label;b.onclick=function(){searchFamily(link.q);};box.appendChild(b);
    });
    if(!intent&&candidates.length){
      var order=document.createElement('p');order.className='sub';order.textContent='名稱／型號相符優先，其次才比對描述。這是資料相關性，不是適合度排名。';box.appendChild(order);
    }
    var a=document.createElement('a');a.className='btn-inline';a.href='tel:089232263';a.textContent='撥 089-232263 先問評估與選用';box.appendChild(a);
  }

  function makeResponsiveTables(){
    document.querySelectorAll('.mobile-table').forEach(function(e){e.remove();});
    document.querySelectorAll('.diff-table').forEach(function(table){
      var headers=Array.from(table.querySelectorAll('thead th')).map(function(x){return x.textContent.trim();});
      if(!headers.length)return;
      var list=document.createElement('div');list.className='mobile-table';list.setAttribute('role','list');
      var carried={};
      table.querySelectorAll('tbody tr').forEach(function(row){
        var values=[];
        Object.keys(carried).forEach(function(k){values[+k]=carried[k].html;if(--carried[k].left===0)delete carried[k];});
        var col=0;
        Array.from(row.children).forEach(function(td){
          while(values[col]!==undefined)col++;
          values[col]=td.innerHTML;
          var span=+td.getAttribute('rowspan')||1;if(span>1)carried[col]={html:td.innerHTML,left:span-1};
          col+=(+td.getAttribute('colspan')||1);
        });
        var card=document.createElement('div');card.className='mobile-table-item';card.setAttribute('role','listitem');
        var h=document.createElement('h4');h.innerHTML=values[0]||'項目';card.appendChild(h);
        var dl=document.createElement('dl');
        values.forEach(function(v,i){if(!i||v===undefined)return;var dt=document.createElement('dt');dt.textContent=headers[i]||'補充';var dd=document.createElement('dd');dd.innerHTML=v;dl.appendChild(dt);dl.appendChild(dd);});
        card.appendChild(dl);list.appendChild(card);
      });
      table.after(list);
    });
  }
  function setupFamilyUI(){
    var nav=document.querySelector('.quick-nav');
    function measureNav(){document.documentElement.style.setProperty('--nav-height',Math.ceil(nav.getBoundingClientRect().height)+'px');}
    if(window.ResizeObserver)new ResizeObserver(measureNav).observe(nav);
    window.addEventListener('resize',measureNav);measureNav();
    document.addEventListener('click',function(e){
      var a=e.target.closest('a[href^="#"]');if(!a||a.classList.contains('toshop'))return;
      var id=a.getAttribute('href').slice(1),target=document.getElementById(id);if(!target)return;
      if(a.hasAttribute('data-show-categories')){e.preventDefault();showCategories();return;}
      e.preventDefault();var parent=target.parentElement;
      while(parent){if(parent.tagName==='DETAILS')parent.open=true;parent=parent.parentElement;}
      if(target.tagName==='DETAILS')target.open=true;
      requestAnimationFrame(function(){
        measureNav();target.scrollIntoView({block:'start'});
        var focus=target.tagName==='DETAILS'?target.querySelector('summary'):target;
        if(!focus.hasAttribute('tabindex'))focus.setAttribute('tabindex','-1');
        focus.focus({preventScroll:true});
      });
    });
  }

  // v74 第四輪：舊版型錄也不放販售商名稱與販售商連結（和新版產品頁一樣只留原廠與官方資料）
  var SHOPURL=/findbiz|gcis\.nat|ez66\.com|shop\.|momoshop|pchome|shopee|page\.line\.me|cdn\.shopify|medicalexpo|yaozh|technuggets|gies\.hk|neww\.tw|sohappys|wheelchair\.com\.tw|rakuten|yahoo\.com\/(?:tw\/)?(?:auction|mall)|bestcarellc|noliftpolicy/i;
  function evBad(x){return /販售|零售|詢問供應|商城|樂齡網|經銷|統編|公司登記/.test(String((x&&x.label)||'')+String((x&&x.detail)||''))||SHOPURL.test(String((x&&x.url)||''));}
  function cleanEv(e){if(!e)return e;return Object.assign({},e,{links:(e.links||[]).filter(function(l){return !evBad(l);}),roles:[],notes:[]});}
  // v74 第四輪：「樂齡生活代理品牌」這類整理用的群組名不當品牌顯示
  var GROUPB=/代理品牌$|入口網品牌$|其他品牌$|登錄品牌$|^入口網未標示廠商$/;
  function shopBrand(p){var b=String((p&&p.brand)||'');if(/^Merry Sticks$/i.test(b))return 'Merry Sticks 悅杖';if(b==='樂齡')return /Merry Sticks/i.test((p&&p.name)||'')?'Merry Sticks 悅杖':'廠商未標示';if(/器材行$/.test(b))return '廠商未標示';return '';}
  function brandLab(b){b=String(b||'');if(/^Merry Sticks$/i.test(b))return 'Merry Sticks 悅杖';if(b==='樂齡'||/器材行$/.test(b))return '廠商未標示';if(/型號示例$/.test(b))return b.replace(/\s*[A-Za-z]*\s*型號示例$/,'').trim()||b;if(b==='入口網未標示廠商')return '廠商未標示';if(GROUPB.test(b))return '其他品牌';return b;}
  function brandKeys(){var o=[];(CAT.brandOrder||[]).forEach(function(k){var l=brandLab(k);if(o.indexOf(l)<0)o.push(l);});var i=o.indexOf('其他品牌');if(i>=0){o.splice(i,1);o.push('其他品牌');}i=o.indexOf('廠商未標示');if(i>=0){o.splice(i,1);o.push('廠商未標示');}return o;}
  function dispBrand(p){var b=(p&&p.brand)||'';if(shopBrand(p))return shopBrand(p);if(/型號示例$/.test(b))return b.replace(/\s*[A-Za-z]*\s*型號示例$/,'').trim()||b;if(!GROUPB.test(b))return b;if(b==='入口網未標示廠商')return '廠商未標示';return String((p&&p.name)||'').split(/\s+/)[0]||b;}
  function catalogEvidence(p){return cleanEv(window.AT_CATALOG_EVIDENCE&&window.AT_CATALOG_EVIDENCE.get(p));}
  function displayType(p){if(window.AT_PUBLIC_GUIDE)return AT_PUBLIC_GUIDE.type(p);if(p.type==='純便盆椅')return '便盆椅（如廁用）';if(p.type==='便盆／沐浴兩用')return '洗澡、如廁兩用';return (catalogEvidence(p)||{}).restricted?p.type.replace(/[（(][^）)]*(?:E[A-Z]\d{2}|身障)[^）)]*[）)]/g,'').trim():p.type;}
  // v63：清單與分享文字只留安全提醒，不顯示資料維護備註（和產品頁一致）。
  function catalogSourceNote(p){var e=catalogEvidence(p);return e?([e.attention].concat((e.notes||[]).filter(function(t){return /回收|禁止|停用|下架/.test(t);})).filter(Boolean).join(' ')):'';}
  function catalogDetails(p){
    var e=catalogEvidence(p);if(!e||CAT.key==='bath'||CAT.key==='smart')return '';
    var h=e.attention?'<p class="source-attention">'+esc(e.attention)+'</p>':'';
    h+='<details class="source-evidence code"><summary>來源與型號說明</summary><p>這是資料來源，不是推薦、現貨或補助資格證明。</p>';
    (e.notes||[]).forEach(function(n){h+='<p>'+esc(n)+'</p>';});
    if((e.roles||[]).length){h+='<dl>';e.roles.forEach(function(r){h+='<dt>'+esc(r.label)+'</dt><dd>'+esc(r.names.join('、'))+'</dd>';});h+='</dl><p>以上為來源標示的角色，不代表每一配置、許可證持有人或現在供貨均已核實。</p>';}
    var addon=CAT.key==='wheelchair'&&wheelAddInfo(p);
    var motor=CAT.key==='wheelchair'&&window.AT_POWER_COMPARE.get(p);
    h+='<ul>';
    if(addon)h+='<li><a href="'+esc(addon.source)+'">看本款原廠頁與補助標示</a></li>';
    if(motor)h+='<li><a href="'+esc(motor.url)+'">看同型號原廠規格</a></li>';
    (e.links||[]).filter(function(s){return !s.main;}).forEach(function(s){h+='<li><a href="'+esc(s.url)+'">'+esc(s.label)+' ↗</a></li>';});
    h+='</ul><p>型號、配置與供應請向原廠或臺東縣輔具資源中心確認。</p></details>';return h;
  }
  function officialCatalogLink(s){return /^https:\/\/(?:newrepat\.sfaa\.gov\.tw|ltcat\.mohw\.gov\.tw)\//i.test(s.url);}
  function catalogMainLinks(p,excluded,officialOnly){
    var e=catalogEvidence(p);if(!e)return '';
    return (e.links||[]).filter(function(s){return s.main&&s.url!==excluded&&(typeof officialOnly!=='boolean'||officialCatalogLink(s)===officialOnly);}).map(function(s){
      var label=s.label,detail=s.detail;
      if(s.url.indexOf('https://newrepat.sfaa.gov.tw/')===0&&label==='官方登錄資料'){label='社家署輔具資源入口網';detail='登錄資料；'+detail;}
      if(/販售商/.test(label)&&label.indexOf('詢問供應')<0)label+='（詢問供應）';
      return '<a class="k source-link" href="'+esc(s.url)+'">'+esc(label)+' ↗<br><small>'+esc(detail)+'</small></a>';
    }).join('');
  }

  function itemSources(p,cat){
    var list=[];
    function add(url,label){if(url&&/^https?:\/\//i.test(url)&&!list.some(function(s){return s.url===url;}))list.push({url:url,label:label});}
    if(cat.key==='hoist'){
      var hr=window.AT_HOIST_REVIEW, hs=hr.get(p);
      if(hr.exactPair(p))add(hr.exactPair(p).source,'臺灣原廠：PL150NPY 與 SL-YPH400 配對');
      if(hs.source)add(hs.source,'同型號臺灣原廠資料');
      if(hr.oldLicense(p))add(hr.legacySource,'食藥署：舊字號與特定型號安全公告');
    }
    if(window.AT_CATALOG_EVIDENCE){window.AT_CATALOG_EVIDENCE.sources(p).filter(function(s){return !evBad(s);}).forEach(function(s){add(s.url,s.label+(s.detail?'（'+s.detail+'）':''));});}
    else{add(p.source,'官方產品資料');add(p.site||p.url,'原資料來源');add(p.gov,'政府登錄資料');}
    if(!list.length&&cat.brands&&cat.brands[p.brand])add(cat.brands[p.brand].url,'品牌產品總覽（非型號證明）');
    if(cat.key==='bath'&&bathInfo(p))add(bathInfo(p).source,'原廠輪具／配備文件');
    if(cat.key==='scooter'&&window.AT_SCOOTER_MEASURES&&AT_SCOOTER_MEASURES.items[p.id])add(AT_SCOOTER_MEASURES.items[p.id].url,'品牌尺寸與配置來源');
    var typed=AT_PUBLIC_REVIEW.typedSpecs[p.id];
    if(typed)add(typed.url,'比較欄中的原廠規格');
    var manual=cat.key==='wheelchair'&&window.AT_MANUAL_COMPARE.get(p);
    if(manual)add(manual.url,'比較欄：'+manual.sourceType);
    var verified=AT_VERIFIED_REVIEW.fit[p.id];
    var motor=cat.key==='wheelchair'&&window.AT_POWER_COMPARE.get(p);
    var addon=cat.key==='wheelchair'&&wheelAddInfo(p);
    if(motor)add(motor.url,motor.sourceType||'同型號原廠規格');
    var audit=cat.key==='wheelchair'&&window.AT_POWER_AUDIT.get(p);
    if(audit&&audit.kind==='registry')add(audit.url,'同型號官方登錄，不含規格');
    if(motor&&motor.note){var reg=window.AT_POWER_AUDIT.registered[p.id];if(reg)add(reg[1],'同型號社家署登錄，不含規格');}
    if(addon)add(addon.source,'原廠尺寸與補助標示');
    if(verified)add(verified.url,'看原廠尺寸及配備');
    if(AT_VERIFIED_REVIEW.isPowered(p,cat))add(AT_VERIFIED_REVIEW.source,'衛福部長照給付方式');
    return list;
  }
  function effectivePolicyPlain(p,cat,field){
    if(cat.key==='walker'&&window.AT_WALKER_REVIEW)return p[field];
    var v=AT_VERIFIED_REVIEW.policy(p,cat,field);if(v!==null)return v;
    var review=cat.key==='walker'&&window.AT_CANE_SUBSIDY_REVIEW&&window.AT_CANE_SUBSIDY_REVIEW[p.id];
    if(review&&Object.prototype.hasOwnProperty.call(review,field))return review[field];
    return cat.key==='scooter'&&window.AT_SCOOTER_POLICY?AT_SCOOTER_POLICY.plain(p,field):p[field];
  }
  // Public wording, not eligibility. Category standards are separate from model evidence.
  // v74：舊版清單和新版產品頁用同一個補助結論（已確認／可能符合／查不到），不再各寫一套
  function gapKey(p,cat){return cat.key==='wheelchair'&&/電動/.test(p.type||'')?'power':cat.key;}
  function v74Summary(p,cat){
    var G=window.AT_GAP_V74,k=gapKey(p,cat);
    if(!G||!G.bucket||!G.bucket(k,p))return '';
    return G.words(G.summary(k,p,''));
  }
  // v74 第四輪：入口網補收款的舊說明寫「尚未核對補助項目」；已補查到補助對照的，改成指向上方的補助項目，避免同一張卡片前後矛盾
  function legacyFix(t,p){t=String(t||'');if(!t||!v74Summary(p,CAT))return t;
    return t.replace(/本站尚未核對原廠規格與補助項目。?/g,'補助項目見上方；原廠規格請按下面的「看這款的新版產品頁」。').replace(/未核對原廠規格、現貨、臺東供應、補助項目或個人適用。?/g,'現貨、臺東供應和個人適用還沒確認；補助項目見上方。');}
  function entrySummary(e){
    if(!e||!e.id)return '';
    return v74Summary({id:e.id,type:e.type||''},{key:e.catKey||''});
  }
  // v74：沒有輸入關鍵字時，舊版清單也和新版型錄一樣：補助已確認的在前、還要確認的其次、查不到的最後；
  // 每一段內各品牌輪流排（品牌依筆畫），不讓單一品牌連續佔滿第一頁。
  function rotateBrands(list){
    var G=window.AT_GAP_V74,rank=function(p){var b=G&&G.bucket?G.bucket(gapKey(p,CAT),p):'';return b==='confirmed'?0:b==='possible'?1:2;};
    var col=(typeof Intl!=='undefined'&&Intl.Collator)?new Intl.Collator('zh-Hant-TW-u-co-stroke'):null;
    var out=[];[0,1,2].forEach(function(r){
      var by={},names=[];list.forEach(function(p){if(rank(p)!==r)return;var b=p.brand||'';if(!by[b]){by[b]=[];names.push(b);}by[b].push(p);});
      names.sort(function(a,b){return col?col.compare(a,b):(a<b?-1:a>b?1:0);});
      for(var i=0,more=true;more;i++){more=false;names.forEach(function(b){if(by[b][i]){out.push(by[b][i]);more=true;}});}
    });
    return out;
  }
  function productSubsidyRows(p,cat){
    var one=v74Summary(p,cat);if(one)return {ltc:one,dis:one,one:true};
    var missing='本型號對照項目待確認';
    var notDis='身障項次待確認，不沿用長照款別';
    function raw(field){return effectivePolicyPlain(p,cat,field)||'';}
    function shortSource(field){
      var v=raw(field);
      if(!v||/^(廠商沒有寫明|來源未寫明|未標示|型號／配置尚待確認)/.test(v))return missing;
      if(/[\d,]+\s*元|補助上限|月租金額/.test(v))return '來源有說明；項次請向輔具中心核對';
      return v.replace(/^符合「/,'來源對照「');
    }
    var l=raw('ltcPlain'),d=raw('disPlain'),flag=catalogEvidence(p)||{};
    if(cat.key==='smart'){
      var registered=p.statusGroup==='rent'||p.statusGroup==='purchase';
      var aa={EI01:'移位',EI02:'移動',EI03:'沐浴排泄',EI04:'居家照顧床',EI05:'安全看視'};
      var codes=(p.codes||[]).filter(function(c){return !!aa[c];});
      return {
        ltc:registered&&codes.length?'LTCAT 登錄 '+codes.map(function(c){return c+' '+aa[c];}).join('／')+'，'+(p.statusGroup==='rent'?'限租賃':'限購置'):'一般產品資料，本站未核實長照給付項目',
        dis:'本站未確認身障補助項目；不可用長照 EI 碼推定'
      };
    }
    if(cat.key==='transfer'&&window.AT_TRANSFER_REVIEW.get(p).special)return window.AT_TRANSFER_REVIEW.rows(p);
    if(flag.restricted||p.govOnly){return {ltc:missing,dis:missing};}
    var add=cat.key==='wheelchair'&&wheelAddInfo(p);
    if(add){
      var wb=wheelAddonBase(add),codes=wheelAddonProgramCodes(add.key);
      var tags={a:'A（利於移位）',ab:'A＋B',ac:'A＋C',abc:'A＋B＋C'}[add.key];
      if(add.key==='variants')return {ltc:'本體 '+wb.ltc+'；CP32：附加 A＋C（EC04、EC06）；CP33：原廠列 A＋B＋C（EC04、EC05、EC06）',dis:'本體項次 '+wb.dis+'；CP32：附加項次 7、9；CP33：原廠列項次 7、8、9'};
      return {ltc:'本體 '+wb.ltc+'；附加功能 '+tags+'：'+codes[0],dis:'本體項次 '+wb.dis+'；附加功能：項次 '+codes[1]+(add.key==='a'?'（具利於移位功能）':'')};
    }
    if(cat.key==='wheelchair'&&p.type==='手動輪椅'&&p.vend&&p.ltcAdd){
      return {ltc:'通路有附加功能標示，本體與附加項目尚待原廠或官方同型號確認',dis:missing};
    }
    if(cat.key==='wheelchair'&&p.type==='手動輪椅'&&!p.unk&&!p.vend){
      var wx={A:['EC01','非輕量化量產型','4'],B:['EC02','輕量化量產型','5'],C:['EC03','量身訂製型','6']}[p.ltc];
      if(wx&&((p.ltc==='C'&&/客製型|量身訂製/.test(p.dis||'')&&!/或|／/.test(p.dis||''))||p.dis===wx[1])){
        return {ltc:'本體 '+wx[0]+'（'+p.ltc+' 款：'+wx[1]+'）',dis:'本體項次 '+wx[2]+'（'+(p.ltc==='C'?'客製型':wx[1])+'）'};
      }
    }
    if(AT_VERIFIED_REVIEW.isPowered(p,cat)){
      return {ltc:l,dis:cat.key==='scooter'?'制度項次 30 電動代步車；本站未逐款核實配置':(p.unk?missing:shortSource('disPlain'))};
    }
    if(cat.key==='cushion'){
      if(p.unk)return {ltc:missing,dis:notDis};
      var lc={A:['EG03','連通管氣囊・塑膠'],B:['EG04','連通管氣囊・橡膠'],C:['EG05','液態凝膠'],D:['EG06','固態凝膠'],E:['EG07','填充式氣囊'],F:['EG08','交替充氣'],G:['EG09','量製型']}[String(p.ltc||'').replace(/\s*款$/,'')];
      var ds=String(p.dis||''),dc='';
      if(/項次\s*119|填充式氣囊輪椅座墊/.test(ds))dc='項次 119 填充式氣囊輪椅座墊';
      else if(/不分區|基礎型/.test(ds)&&/橡膠/.test(ds)&&!/分區型.*基礎型|基礎型.*分區型/.test(ds))dc='項次 115 橡膠連通管氣囊輪椅座墊（基礎型）';
      else if(/分區型/.test(ds)&&(/橡膠/.test(ds)||p.ltc==='B款')&&!/不分區|基礎型/.test(ds))dc='項次 116 橡膠連通管氣囊輪椅座墊（分區型）';
      else if(/項次\s*117|身障[：\s]*液態凝膠輪椅座墊/.test(ds))dc='項次 117 液態凝膠輪椅座墊';
      else if(/項次\s*118|身障[：\s]*固態凝膠輪椅座墊/.test(ds))dc='項次 118 固態凝膠輪椅座墊';
      return {ltc:lc?'來源對照 '+lc[0]+'（'+lc[1]+'）':missing,dis:dc?'來源對照 '+dc:notDis};
    }
    if(cat.key==='mattress'){
      if(p.unk)return {ltc:missing,dis:notDis};
      var ml={'A款':'EG01 A 款','B款':'EG02 B 款','A／B款':'EG01 A 款／EG02 B 款'}[p.ltc];
      var base=/基礎型|身障(?:氣墊床)?基礎款/.test(p.dis||''),advanced=/進階型/.test(p.dis||'');
      var md=[base?'項次 121 基礎型':'',advanced?'項次 122 進階型':''].filter(Boolean).join('／');
      return {ltc:ml?'原廠資料列 '+ml+'；依實品配置確認':missing,dis:md?'原廠對照列 '+md+'；依規格及核定確認':notDis};
    }
    if(cat.key==='bed'){
      if(!p.unk&&p.ltc==='長照全配（居家＋AB款）'&&/附加功能 A 款.*附加功能 B 款/.test(l)){
        return {ltc:'原廠列本體 EH01；附加 A（EH02）、B（EH03）另確認',dis:/背腿獨立抬升/.test(d)?'原廠列本體項次 123、背腿獨立抬升（項次 124）；高度調整項次待確認':missing};
      }
      return {ltc:'本型號項次待確認；床本體 EH01 和升降附加 EH02／EH03 分開確認',dis:'本型號項次待確認；床本體項次 123，附加依實際調整功能與行程判定'};
    }
    if(cat.key==='bath')return window.AT_BATH_REVIEW.rows(p);
    if(cat.key==='transfer')return window.AT_TRANSFER_REVIEW.rows(p);
    if(cat.key==='hoist')return window.AT_HOIST_REVIEW.rows(p,flag);
    if(cat.key==='walker'&&window.AT_WALKER_REVIEW)return window.AT_WALKER_REVIEW.rows(p);
    var approvedCane=cat.key==='walker'&&window.AT_CANE_SUBSIDY_REVIEW&&window.AT_CANE_SUBSIDY_REVIEW[p.id];
    if(p.unk&&!approvedCane) return {ltc:missing,dis:missing};
    var ltc=shortSource('ltcPlain'),dis=shortSource('disPlain');
    var pair={
      EB01:['不鏽鋼單支拐杖','42','量產型單支拐杖'],EB02:['鋁製單支拐杖','42','量產型單支拐杖'],
      EB03:['助行器'],EB04:['帶輪型助步車','46','帶輪型助步車'],
      ED01:['移位腰帶','49','移位腰帶'],ED02:['移位板','51','移位板'],ED03:['人力移位吊帶','52','人力移位吊帶'],
      ED04:['移位滑墊 A 款'],ED05:['移位滑墊 B 款'],ED06:['移位轉盤','50','移位轉盤'],ED07:['移位機','56','電動型移位機']
    };
    var lcMatch=l.match(/(?:對應\s*|對照\s*|編號\s*|明列\s*)(E[BD]\d\d)/);
    if(lcMatch&&pair[lcMatch[1]]&&!/未明寫|未寫|未列|待確認|或\s*E[BD]\d\d/.test(l)){
      var rule=pair[lcMatch[1]];
      ltc='來源對照 '+lcMatch[1]+' '+rule[0];
      var dm=d.match(/(?:對應\s*項次|對照\s*項次|補助基準表項次)\s*(\d{1,3})/);
      if(dm&&dm[1]===rule[1]&&rule[2]&&!/未明寫|未寫|未列|待確認/.test(d))dis='來源對照項次 '+dm[1]+' '+rule[2];
    }
    return {ltc:ltc,dis:dis};
  }
  function productSubsidyCard(p,cat){
    var rows=productSubsidyRows(p,cat);
    return '<section class="card-subsidy" aria-label="補助項目對照"><h4>補助項目對照</h4><dl>'
      +(rows.one?'<div><dt>補助項目</dt><dd>'+esc(rows.ltc)+'</dd></div>':'<div><dt>長照</dt><dd>'+esc(rows.ltc||'還要確認，請先問輔具中心')+'</dd></div>'
      +'<div><dt>身障</dt><dd>'+esc(rows.dis||'還要確認，請先問輔具中心')+'</dd></div>')+'</dl>'
      +'<p class="sub">不是個人補助核定，請先詢問再購置或租賃。</p></section>';
  }
  // v74 第四輪：我的清單／分享文字的欄位也用同一套整理，沒查到的欄位合併成一行「還沒查到：…，請向廠商確認」
  function gapFacts(rows,p,k){var G=window.AT_GAP_V74,F=window.AT_DM_FACTS,pf=F&&p&&Object.prototype.hasOwnProperty.call(F,k+'|'+p.id)?F[k+'|'+p.id]:null;if(pf)rows=pf.map(function(r){return r.slice();});if(!G||!G.facts||!Array.isArray(rows))return rows||[];var r=G.facts(rows,p,k);return Array.isArray(r)?r.filter(function(f){return f[0]!=='補助項目'&&f[0]!=='規格出處';}):rows;}
  function entryFor(p,cat){
    var subsidy=productSubsidyRows(p,cat),motor=cat.key==='wheelchair'&&(window.AT_POWER_AUDIT.get(p)||window.AT_MANUAL_COMPARE.get(p)),addon=cat.key==='wheelchair'&&wheelAddInfo(p);
    var hoist=cat.key==='hoist'&&window.AT_HOIST_REVIEW, h=hoist&&hoist.get(p);
    var wheelFacts=cat.key==='wheelchair'?(p.type==='電動輪椅'?(motor&&motor.kind==='registry'?[]:window.AT_POWER_COMPARE.facts(p)):window.AT_MANUAL_COMPARE.facts(p)):[];
    return {id:p.id,catKey:cat.key,catLabel:cat.tabLabel||cat.heading.replace(/怎麼選？$/,''),
      brand:dispBrand(p),name:(h&&h.title)||p.name,type:displayType(p),model:((m0=>/未列|沒有列|版本另|系列名/.test(m0)?((x=>x&&/版本另|系列名/.test(m0)?x+'（版本請向廠商確認）':x)(m0.replace(/[（(][^）)]*[）)]/g,'').replace(/^(入口網|官方)?(未列|沒有列).*$/,'').trim())||'請向廠商確認'):m0)(String((motor&&motor.model)||(h&&h.model)||p.model||p.name))),modelLabel:h&&h.model?'原廠型號':motor&&motor.kind==='registry'?'官方登錄型號':((motor||p.model)?'原廠型號／配置名稱':'原資料品名（正式型號請確認）'),
      ltcPlain:subsidy.ltc,disPlain:subsidy.dis,subOne:!!subsidy.one,
      hoistInquiry:hoist?hoist.inquiry(p):[],comparisonFacts:gapFacts(cat.key==='bath'?window.AT_BATH_REVIEW.facts(p):cat.key==='transfer'?window.AT_TRANSFER_REVIEW.facts(p):cat.key==='walker'?AT_PUBLIC_REVIEW.compareFacts(p,cat):(wheelFacts||[]),p,cat.key),auditNote:motor&&motor.kind==='registry'?'同型號官方登錄不含規格；請按型號確認車寬、迴轉、座椅尺寸、承重與可調功能。':((motor&&motor.comment)||''),
      codeText:hoist?(hoist.oldNote(p)||'補助依主機、套組或替換吊帶情境分開核對；不代表個人核定。'):cat.key==='bath'?'僅採用本次逐款對照；補助以官方基準、實際配置與個人核定為準。':cat.key==='transfer'?'依實際用途及型號規格評估；網站分組並非個人補助核定。':addon?'長照及身障細項已分列如上；依實際配置確認':(effectivePolicyPlain(p,cat,'codeText')||''),codes:(cat.key==='bath'||cat.key==='transfer')?[]:p.codes||[],registry:p.registry||'',
      sourceNote:catalogSourceNote(p),sourceCheckedAt:(catalogEvidence(p)||{}).checkedAt||'',sources:itemSources(p,cat),physical:cat.key==='bath'?[]:(cat.key==='scooter'&&window.AT_SCOOTER_MEASURES?AT_SCOOTER_MEASURES.lines(p):[]),checkedAt:(cat.key==='bath'?window.AT_BATH_REVIEW.checkedAt:p.checkedAt)||'',updated:p.updated||'',
      mode:cat.key==='bath'?'長照 EA01 限購置':AT_VERIFIED_REVIEW.mode(p,cat),
      checks:(p.verify||window.AT_POLICY.checks[cat.key]||[]).slice(),
      returnQuery:cat.key===curCatKey?window.location.search:'?cat='+encodeURIComponent(cat.key)};
  }
  function inquiryLines(it){
    var lines=[(it.brand?it.brand+'｜':'')+it.name,(it.modelLabel||'型號')+'：'+(it.model||'請向原廠確認'),
      '方式：'+(it.mode||'購置／租賃請確認')];
    var one=entrySummary(it)||(it.subOne?it.ltcPlain:'');
    if(one)lines.push('補助項目：'+one);
    else{lines.push('長照項目對照：'+it.ltcPlain);lines.push('身障項目對照：'+it.disPlain);
      if(it.codes&&it.codes.length)lines.push('補助碼別：'+it.codes.join('／'));}
    if(it.registry)lines.push('衛福部長照輔具平台編號：'+it.registry);
    if(!(it.comparisonFacts&&it.comparisonFacts.length))(it.physical||[]).forEach(function(x){lines.push('原廠規格：'+x);}); // v74 第九輪：有新版規格時不再列舊的量測文字
    (it.comparisonFacts||[]).forEach(function(f){lines.push(f[0]+'：'+f[1]);});
    if(it.auditNote)lines.push(it.auditNote);
    (it.hoistInquiry||[]).forEach(function(line){lines.push(line);});
    if(it.sourceNote)lines.push('型號提醒：'+it.sourceNote);
    (it.sources||[]).forEach(function(s){lines.push(s.label+'：');lines.push(s.url);});
    if(it.checkedAt)lines.push('資料查詢日：'+it.checkedAt);
    (it.checks||[]).forEach(function(x){lines.push('還要確認：'+x);});
    if(it.catKey==='smart')lines.push('臺東服務、供應及相關費用還沒逐款確認；以窗口及個人核定為準。');
    // v74 第八輪：同一句不要出現兩次
    var seenL={};lines=lines.filter(function(l){if(/^https?:/.test(l))return true;var k=String(l).replace(/^[^：]{1,12}：/,'').replace(/[。\s]/g,'');if(k&&seenL[k])return false;seenL[k]=1;return true;});
    return lines;
  }
  // Hand off general education and policy to the official owner; keep exact-model evidence here.
  var OFFICIAL_GUIDES={
    wheelchair:[['看官網手動輪椅圖文與操作影片','https://taitung-at.org/devices/device?group=manual-wheelchair'],
      ['其他輪椅與輔具類別','https://taitung-at.org/']],
    bed:[['看官網照顧床圖文與操作影片','https://taitung-at.org/devices/device?group=care-bed']],
    transfer:[['看中心移位板教學','https://repat.taitung.gov.tw/education/assist/24']],
    hoist:[['看中心移位機教學','https://repat.taitung.gov.tw/education/assist/29']]
  };
  function applyOfficialHandoff(cat){
    var official='https://taitung-at.org/';
    var links=OFFICIAL_GUIDES[cat.key]||[['到臺東輔具官網認識這類輔具',official]];
    var box=document.getElementById('official-category-links');
    box.replaceChildren();
    links.forEach(function(row){
      var link=document.createElement('a');link.className='btn-inline';link.href=row[1];link.textContent=row[0];box.appendChild(link);
    });
    var policy=document.getElementById('subsidy-official-link');
    var exact=cat.key==='bed';
    // 輪椅同類頁含電動輪椅；不把整類補助導向只講手動輪椅的頁面。
    policy.href=exact?OFFICIAL_GUIDES.bed[0][1]:official;
    policy.textContent=exact?'看官網照顧床補助細項':'看臺東輔具官網的補助資訊';
    document.getElementById('category-background').hidden=cat.key!=='smart';
  }

  function applyFamilyPolicy(cat){
    var policy=window.AT_POLICY;
    applyOfficialHandoff(cat);
    document.getElementById('contact-order').innerHTML='<b>申請補助怎麼走：</b>步驟與要準備的文件，以<a href="https://taitung-at.org/">臺東輔具官網</a>和中心的說明為準。建議先問再買或租；免附評估報告不等於免核定。';
    document.getElementById('contact-heading').textContent='聯絡臺東縣輔具資源中心';
    document.getElementById('page-notice').innerHTML='<b>不確定用哪種？</b> 有姿勢、皮膚、移位或安全疑慮，請先找專業人員評估。產品資料不等於個人補助核定。';
    if(cat.key!=='smart')document.getElementById('subsidy-reminder').innerHTML='<h2>來源標示不是個人核定</h2><p>長照與身障分開申請、逐項確認；先問清購置或租賃與核定程序。<a href="#subsidy-sec">查看政策與官方來源</a></p>';
    if(cat.key==='transfer')document.getElementById('subsidy-reminder').innerHTML='<h2>先評估，再問補助</h2><p>同一件不能只看名稱判定款別。長照 ED01–ED06 給付表列限購置；身障 49–54 分開評估。</p><p><a href="'+esc(AT_TRANSFER_REVIEW.ltcUrl)+'">查長照給付表</a> · <a href="'+esc(AT_TRANSFER_REVIEW.disUrl)+'">查身障基準</a></p>';
    if(cat.key==='hoist')document.getElementById('subsidy-reminder').innerHTML='<h2>第一次申請和更換吊帶不同</h2><p>第一次租用或購置懸吊式電動移位機，先問長照 ED07 主機與相容吊帶配套。已有長照購置的移位機，滿 3 年要換吊帶時再問 ED08（限購置）。身障補助另查 55 人力型、56 電動型、57 移位機吊帶。</p><p><a href="'+esc(window.AT_HOIST_REVIEW.publicSources.ltc)+'">看長照規定</a> · <a href="'+esc(window.AT_HOIST_REVIEW.publicSources.dis)+'">看長照與身障對照</a></p>';
    var safety=document.getElementById('family-safety');
    if(safety)safety.innerHTML='<summary>選用前，家屬先確認這些事</summary><ul>'+policy.checks[cat.key].map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul><a class="btn-inline" href="tel:089232263">撥 089-232263 請臺東輔具中心協助評估</a>';
    document.querySelectorAll('.ltc-copay-reference').forEach(function(x){x.textContent=policy.copayText;});
    var empty=document.getElementById('empty');
    empty.innerHTML='<p>'+esc(cat.emptyText)+'</p><p>沒有結果可能是資料或條件不足，不代表沒有產品或臺東沒有供應。</p><button type="button" class="btn-inline empty-reset">清除篩選</button> <a class="btn-inline" href="tel:1966">撥1966問長照</a> <a class="btn-inline" href="tel:089232263">撥 089-232263 問臺東輔具中心</a>';
    empty.querySelector('.empty-reset').onclick=function(){document.getElementById('reset').click();document.getElementById('count').focus();};
    if(cat.key==='wheelchair'||cat.key==='scooter'){
      var n=document.createElement('p');n.className='policy-note';n.innerHTML='本類為一般輔具資料，不等同智慧租賃登錄。另可了解<a href="?cat=smart&type=mobility">官方登錄的EI02智慧移動租賃產品</a>；不能由一般電動功能推定EI02資格。';
      document.getElementById('family-safety').appendChild(n);
    }
  }

  function enrichSavedFromCategory(cat){
    if(!cat||!Array.isArray(cat.items))return;
    var changed=false;
    savedList.forEach(function(entry,i){
      for(var j=0;j<cat.items.length;j++){
        var p=cat.items[j];
        if(p.id===entry.id){
          savedList[i]=Object.assign(entryFor(p,cat),{returnQuery:entry.returnQuery||'?cat='+encodeURIComponent(cat.key)});
          changed=true;
          break;
        }
      }
    });
    if(changed)saveStore(SAVED_KEY,savedList);
  }
  function renderSaved(){
    var n=savedList.length;
    var sc=document.getElementById('saved-count');
    var navN=document.getElementById('nav-saved-n');
    var act=document.getElementById('saved-actions');
    var box=document.getElementById('saved-list');
    if(sc)sc.textContent=n;
    if(navN)navN.textContent=n;
    if(act)act.hidden=(n===0);
    if(!box)return;
    box.innerHTML=n?'':'<p class="sub">清單目前是空的。</p>';
    savedList.forEach(function(entry,idx){
      var row=document.createElement('div');row.className='saved-item';
      row.innerHTML='<div><h3>'+(entry.catLabel?'<span class="pill">'+esc(entry.catLabel)+'</span>':'')
        +esc(entry.brand?entry.brand+' — '+entry.name:entry.name)+(entry.type&&entry.type!==entry.catLabel?' <span class="pill">'+esc(entry.type)+'</span>':'')+'</h3>'
        +(entrySummary(entry)?'<p><b>補助項目：</b>'+esc(entrySummary(entry))+'</p>':'<p><b>長照：</b>'+esc(entry.ltcPlain)+'</p>'
        +'<p><b>身障：</b>'+esc(entry.disPlain||'本型號對照項目待確認')+'</p>')
        +'<p><b>'+esc(entry.modelLabel||'型號')+'：</b>'+esc(entry.model||'請核對原資料')+'；'+esc(entry.mode||'購置／租賃請確認')+'</p>'
        +(entry.sourceNote?'<p class="source-note">'+esc(entry.sourceNote)+'</p>':'')
        +(entry.sources||[]).map(function(s){return '<p><a href="'+esc(s.url)+'">'+esc(s.label)+' ↗</a></p>';}).join('')
        +(entry.checkedAt?'<p><small>資料查詢日：'+esc(entry.checkedAt)+'</small></p>':'')
        +'<a class="saved-open" data-open-saved href="'+esc(productURL(entry))+'">回看這款（保留收藏時條件）</a>'
        +'<details><summary>詢問前要確認</summary><ul>'+(entry.checks||[]).map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></details></div>'
        +'<button type="button" class="btn-inline" data-rm-id="'+esc(entry.id)+'" aria-label="移除 '+esc(entry.name)+'">移除</button>';
      row.querySelector('[data-open-saved]').onclick=function(e){e.preventDefault();openEntry(entry);};
      row.querySelector('[data-rm-id]').onclick=function(){
        removeSavedById(entry.id);
        var rem=document.querySelectorAll('#saved-list [data-rm-id]');
        if(rem.length){rem[Math.min(idx,rem.length-1)].focus({preventScroll:true});}
        else{var sh=document.getElementById('saved-heading');if(sh)sh.focus({preventScroll:true});}
      };
      box.appendChild(row);
    });
  }
  function removeSavedById(id){
    var idx=findSavedIndex(id);
    if(idx>=0)savedList.splice(idx,1);
    saveStore(SAVED_KEY,savedList);
    document.querySelectorAll('.save-btn').forEach(function(btn){
      if(btn.getAttribute('data-save-id')===id){
        btn.setAttribute('aria-pressed','false');
        btn.textContent='☆ 加入備忘清單';
      }
    });
    renderSaved();
  }
  function bindSavedActions(){
    var copyBtn=document.getElementById('copy-saved');
    var printBtn=document.getElementById('print-saved');
    var clearBtn=document.getElementById('clear-saved');
    if(copyBtn){
      copyBtn.onclick=function(){
        if(!savedList.length)return;
        var lines=['【臺東輔具查詢備忘清單】'];
        savedList.forEach(function(it,i){
          lines.push('\n'+(i+1)+'. ['+(it.catLabel||'輔具')+']');
          lines=lines.concat(inquiryLines(it));
        });
        lines.push('\n※ '+window.AT_POLICY.inquiryFooter);
        copyText(lines.join('\n'),document.getElementById('copy-msg'),savedList.length,'款清單文字',copyBtn);
      };
    }
    if(printBtn)printBtn.onclick=function(){window.print();};
    if(clearBtn){
      clearBtn.onclick=function(){
        savedList=[];saveStore(SAVED_KEY,savedList);
        document.querySelectorAll('.save-btn').forEach(function(b){
          b.setAttribute('aria-pressed','false');b.textContent='☆ 加入備忘清單';
        });
        var cm=document.getElementById('copy-msg');if(cm)cm.textContent='';
        renderSaved();
        var sh=document.getElementById('saved-heading');if(sh)sh.focus({preventScroll:true});
      };
    }
  }
  bindSavedActions();
  var printDetails=[];
  window.addEventListener('beforeprint',function(){printDetails=Array.from(document.querySelectorAll('#saved-list details')).map(function(d){var x={el:d,open:d.open};d.open=true;return x;});});
  window.addEventListener('afterprint',function(){printDetails.forEach(function(x){if(x.el.isConnected)x.el.open=x.open;});printDetails=[];});

  // ===== 輔具分類查詢模式（單頁多類整合）=====
  var CATS=window.AT_CATEGORIES||{};
  var CAT_KEYS=['wheelchair','scooter','cushion','mattress','bed','hoist','transfer','walker','bath','smart'].filter(function(k){return !!CATS[k];});
  Object.keys(CATS).forEach(function(k){if(CAT_KEYS.indexOf(k)<0)CAT_KEYS.push(k);});
  if(!CAT_KEYS.length)return;

  var PAGE_SIZE=12;
  var curCatKey=CAT_KEYS[0];
  var CAT=CATS[curCatKey];
  var data=[];
  var showLimit=PAGE_SIZE;
  var lastCardId='';
  var st={type:'',brand:'',feats:{},ltc:'',dis:'',old:false,q:''};
  var historyReady=false,restoringHistory=false,suspendUrlSync=false,replaceHistoryOnQuery=false,queryEditing=false;
  var selectedItemId='',compareOpen=false,categoryStates={};
  var viewMode='home',hasCategorySelection=false;
  var compareByCat=loadStore('at_compare_v1',{});
  if(!compareByCat||typeof compareByCat!=='object'||Array.isArray(compareByCat))compareByCat={};

  function buildItems(cat){
    return cat.items.map(function(p,idx){
      p._idx=idx;
      if(cat.key==='hoist'){
        var h=window.AT_HOIST_REVIEW.get(p);
        if(h.title){p.name=h.title;p.dispFeats=(p.dispFeats||[]).map(function(v){return v.replace('通用','');});}
        if(h.model)p.model=h.model;
      }
      var manual=cat.key==='wheelchair'&&window.AT_MANUAL_COMPARE.get(p);
      var ev=cat.key==='wheelchair'&&window.AT_POWER_AUDIT.get(p);
      if(!p.model&&(manual||ev))p.model=(manual||ev).model;
      p.feats=Array.isArray(p.feats)?p.feats:[];
      p.dispFeats=Array.isArray(p.dispFeats)?p.dispFeats:p.feats;
      p.optFeats=Array.isArray(p.optFeats)?p.optFeats:[];
      p.disTags=Array.isArray(p.disTags)?p.disTags:[];
      if(!p.ltcPlain)p.ltcPlain=p.ltc?'符合「'+p.ltc+'」':'廠商沒有寫明，請致電問輔具中心';
      if(!p.disPlain)p.disPlain=p.dis?'符合「'+p.dis+'」':'廠商沒有寫明，請致電問輔具中心';
      if(!p.codeText){var lk=String(p.ltc||''),lm=cat.key==='cushion'?{A:'EG03',B:'EG04',C:'EG05',D:'EG06',E:'EG07',F:'EG08',G:'EG09'}:cat.key==='mattress'?{A:'EG01',B:'EG02'}:null,lt=lm&&/^[A-G](?:／[A-G])?\s*款$/.test(lk)?lk.replace(/\s*款$/,'').split('／').map(function(x){return lm[x]+'（'+x+' 款）';}).join('、'):lk;p.codeText=(lt?'長照 '+lt:'長照未標示')+'／身障：'+(p.dis||'未標示');}
      p.searchText=[p.name,(p.searchAliases||[]).join(' '),p.brand,p.type,p.feats.join(' '),p.dispFeats.join(' '),p.ltc,p.ltcBand,p.ltcAdd,p.ltcPos,p.dis,p.disAdd,p.vlabel,p.license,p.notes,p.summary,p.model,(p.codes||[]).join(' '),(p.verify||[]).join(' ')].join(' ').toLowerCase();
      return p;
    });
  }
  var CATEGORY_HTML_DEFAULTS={};
  var smartLocalCopies={"bed":"我想問臺東的夜間離床提醒。參考型號 iCue SM_N01（LTCAT 00002-000002），也想了解量測組 00002-000001 的差別。請確認我所在鄉鎮是否有特約單位到府、這個版本是否備查、月租與自付額，以及安裝教學與通訊費。想先知道誰收提醒、斷網時怎麼辦。","home-safety":"我想問臺東獨居求救服務。想比較家人接通知（C4U S-1000，LTCAT 00014-000001）和監控中心接聽（SKH-7210，LTCAT 00016-000001）。請告知哪個特約單位服務我所在鄉鎮、哪些型號與租金已備查，及接聽、轉報、安裝與通訊費。也想問是否可另洽獨居長者緊急救援服務。","location":"我想問臺東外出走失的定位輔具。租賃參考是 Tack GPS Plus（LTCAT 00012-000001，登錄代理商太白）；購置參考是 AI 智慧定位鞋墊（LTCAT 00004-000001）。請分別確認我的鄉鎮可洽哪個特約單位、是否為同款、是否已有地方備查，以及租費／購置費和通訊訂閱。想知道常去地點能否定位及警示會傳給誰。"};
  var smartLocalNotes={"00002-000001":"臺東名冊列維思感創的 EI04／EI05 租賃服務（離島除外）；這款的供應、備查月租與到府服務仍要問。","00002-000002":"臺東名冊列維思感創的 EI04／EI05 租賃服務（離島除外）；這款的供應、備查月租與到府服務仍要問。","00016-000001":"監控中心為官方型號登錄內容；此次臺東名冊沒有將這個型號和特約供應方逐款對照。","00012-000001":"LTCAT 登錄代理商是太白。臺東名冊列的是 EI05 服務單位；臺東有沒有單位提供這一款，請先問輔具中心。","00004-000001":"臺東購置名冊列「AI 智慧定位鞋墊」與康澄國際。名冊沒有 LTCAT 登錄碼，請再核對確切品項與申請條件；不是租賃。"};
  function setupSmartLocalGuide(){
    var el=document.getElementById('smart-local-guide');
    el.querySelectorAll('[data-smart-topic]').forEach(function(b){
      b.onclick=function(ev){if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;ev.preventDefault();chooseQuickType(b.dataset.smartTopic);};
    });
    el.querySelectorAll('[data-smart-copy]').forEach(function(b){
      b.onclick=function(){
        var msg=b.closest('details').querySelector('[data-smart-status]');
        copyText(smartLocalCopies[b.dataset.smartCopy],msg,1,'匿名詢問文字',b);
      };
    });
  }
  function applyCategoryMeta(cat){
    document.getElementById('smart-local-guide').hidden=cat.key!=='smart';
    document.getElementById('smart-service-note').hidden=cat.key!=='smart';
    var overrides=cat.htmlOverrides||{};
    ['page-notice','contact-heading','contact-order','subsidy-reminder','shops-heading','step1-heading','step2-heading'].forEach(function(id){
      var el=document.getElementById(id);if(!el)return;
      if(!Object.prototype.hasOwnProperty.call(CATEGORY_HTML_DEFAULTS,id))CATEGORY_HTML_DEFAULTS[id]=el.innerHTML;
      el.innerHTML=Object.prototype.hasOwnProperty.call(overrides,id)?overrides[id]:CATEGORY_HTML_DEFAULTS[id];
    });
    if(cat.key==='smart')document.getElementById('smart-service-note').textContent='本頁有型號與租購登錄，沒有逐款確認臺東供應或費用。詢問時請帶型號與登錄碼。';
    document.title=cat.pageTitle;
    var badge=document.getElementById('page-badge');
    if(badge){
      badge.textContent=cat.groupBadge||'';
      badge.hidden=!cat.groupBadge;
    }
    document.getElementById('page-h1').textContent=cat.heading;
    document.getElementById('page-sub').textContent=cat.subtitle;
    var pr=document.getElementById('rental-policy-info');
    pr.hidden=!cat.policyIntro;pr.firstElementChild.textContent=cat.policyIntro||'';
    document.getElementById('guide-summary').textContent='看智慧輔具的租購方式與功能差異';
    document.getElementById('guide-body').innerHTML=cat.key==='smart'?cat.guideHtml:'';
    var publicFeatHint={wheelchair:'可略過。只篩出資料有寫明功能的款式；其他品牌沒列出，不代表沒有這個功能。',bed:'可略過。這裡是床的調整功能，不代表符合補助。',bath:'可略過。有輪先看上方；配備標示仍要核對實品，不代表符合補助。'};
    document.getElementById('feat-sub').textContent=publicFeatHint[cat.key]||cat.featSubNote;
    document.getElementById('q').placeholder=cat.searchPlaceholder;
    document.getElementById('ltc-heading').textContent=cat.ltcHeading;
    document.getElementById('dis-heading').textContent=cat.disHeading;
    document.getElementById('empty').textContent=cat.emptyText;
    if(cat.key==='smart'){
      var g=document.getElementById('guide-body');g.innerHTML=g.innerHTML.replace('用「更多篩選」分開看長照限租賃、限購置或社家署一般參考。','可直接分開看長照限租賃、限購置或社家署一般參考。');
    }
    document.getElementById('footer-note').textContent=cat.footerNote;
    var oldWrap=document.getElementById('old-wrap');
    if(cat.supportsOldToggle){
      oldWrap.hidden=false;
      document.getElementById('old-label').textContent=cat.oldToggleLabel;
    }else{oldWrap.hidden=true;}
    var brandWrap=document.getElementById('brand-wrap');
    brandWrap.hidden=(!cat.brandOrder||!cat.brandOrder.length);
    var smart=cat.key==='smart',featSec=document.getElementById('step-feat'),smartMode=document.getElementById('smart-mode-slot');
    var featHome=document.getElementById(smart?'advanced-feature-slot':'main-product-filters');
    if(featSec.parentElement!==featHome)featHome.appendChild(featSec);
    featSec.hidden=(!cat.feats||!cat.feats.length);
    document.getElementById('step2-heading').textContent=smart?'臺東型號供應查核':'想看哪些功能？';
    document.getElementById('feat-more').open=false;
    var ltcFilters=document.getElementById('wrap-ltc'),ltcHome=smart?smartMode:document.getElementById('advanced-ltc-slot');
    if(ltcFilters.parentElement!==ltcHome)ltcHome.prepend(ltcFilters);
    if(smart)document.getElementById('ltc-heading').textContent='想看租賃還是購買？';
    smartMode.hidden=!smart;
    applyFamilyPolicy(cat);renderRelatedCategories(cat);
    makeResponsiveTables();
    document.getElementById('local-search-label').textContent='在「'+cat.tabLabel+'」內找名稱、型號或需求';
  }

  function renderRelatedCategories(cat){
    var box=document.getElementById('category-related');box.innerHTML='';
    var relation={transfer:['hoist','也認識移位機','移位板、腰帶等人力輔具，與搭配主機的移位機不同；先評估方法與操作需求。'],hoist:['transfer','也認識移位板、腰帶等輔具','不同移位方式不是能力高低排名；吊帶須與主機相容，不能互換推定。'],bed:['mattress','另外看氣墊床','照顧床與床墊是不同項目。請先確認床架、床墊與護欄是否相容。'],mattress:['bed','另外看居家照顧床','氣墊床不等於床架；請確認尺寸、護欄搭配與照護安排。']};
    var row=relation[cat.key];box.hidden=!row;if(!row)return;
    var p=document.createElement('p');p.textContent=row[2];box.appendChild(p);
    var a=document.createElement('a');a.className='btn-inline';a.href='?cat='+row[0];a.dataset.relatedCategory=row[0];a.textContent=row[1];a.onclick=function(e){e.preventDefault();openCategory(row[0]);};box.appendChild(a);
    if(cat.key==='transfer'||cat.key==='hoist'){
      var b=document.createElement('button');b.className='btn-inline';b.type='button';b.id='copy-transfer-question';b.textContent='分享床↔輪椅詢問文字';box.appendChild(b);
      var status=document.createElement('p');status.id='transfer-question-status';status.setAttribute('aria-live','polite');box.appendChild(status);
      b.onclick=function(){copyText('想請協助了解床與輪椅之間換位置：需要評估哪種移位方法、所需人數、空間與配件？若使用移位機，如何確認主機與吊帶相容？可以先安排評估、操作指導或詢問租賃嗎？這是一般問題，未提供個人健康資料，也不是指定產品或補助申請。',status,1,'匿名詢問文字',b);};
    }
  }
  function publicBrief(p){var x=(CAT.key==='bath'&&window.AT_BATH_REVIEW.brief(p))||(CAT.key==='transfer'&&window.AT_TRANSFER_REVIEW.brief(p))||AT_PUBLIC_GUIDE.brief(p,CAT);var motor=CAT.key==='wheelchair'&&p.type==='電動輪椅',spec=motor&&window.AT_POWER_COMPARE.get(p);if(motor)x.difference=spec?(spec.note?(spec.rows[0]+'；載重 '+spec.rows[2]+'（臺灣版核定本）'):(spec.rows[3]||'原廠已列部分尺寸或載重；可調功能未核對同配置。')):'這款的車身、座椅尺寸及可調功能尚未核對同配置，請帶型號詢問。';return '<dl class="product-brief"><dt>這是什麼</dt><dd>'+esc(x.what)+'</dd><dt>和別款差在哪</dt><dd>'+esc(x.difference)+'</dd><dt>先確認什麼</dt><dd class="brief-safety">'+esc(x.check)+'</dd></dl>';}
  function decisionNotes(p){
    var lines=[];
    if(CAT.key!=='smart'&&!(CAT.key==='wheelchair'&&p.type==='電動輪椅')&&!(catalogEvidence(p)||{}).restricted){
      var opts=(p.optFeats||[]).filter(function(x){return (p.dispFeats||[]).indexOf(x)>=0;});
      if(opts.length)lines.push('<b>選配，需另外加購：</b>'+opts.slice(0,2).map(function(x){return esc((CAT.featPlain&&CAT.featPlain[x])||x);}).join('、')+(opts.length>2?'等，完整清單在下方規格。':'。'));
    }
    if(CAT.key==='smart'){
      var hint=AT_VERIFIED_REVIEW.alert(p);
      if(hint)lines.push('<b>通知對象：</b> '+esc(hint));
    }
    if(AT_VERIFIED_REVIEW.isPowered(p,CAT)){
      lines.push('<b>長照是租賃：</b> 這是一般電動輔具的項目規則，本型號是否供應及個人核定仍須確認。');
    }
    return lines.map(function(x){return '<p class="decision-note">'+x+'</p>';}).join('');
  }
  function purchaseReminder(p){
    if(AT_VERIFIED_REVIEW.isPowered(p,CAT)||(CAT.key==='smart'&&p.statusGroup==='rent'))return '<p class="purchase-reminder"><strong>想用長照租賃？</strong> 先問這個型號、月租與服務範圍。<a href="#shops">找臺東詢問窗口</a></p>';
    return '<p class="purchase-reminder"><strong>想申請補助？</strong> 先問申請流程，再決定要不要買。<a href="#subsidy-sec">看補助怎麼申請</a></p>';
  }
  function publicProof(p){var x=AT_PUBLIC_GUIDE.proofs[p.id];return x?'<p>'+esc(x.text)+' <a href="'+esc(x.url)+'">'+esc(x.label)+' ↗</a>（'+esc(x.checkedAt||'2026-12-09')+'核對）</p>':'';}
  function renderScooterFold(){
    var sec=document.getElementById('scooter-fold-section'),box=document.getElementById('g-fold');sec.hidden=CAT.key!=='scooter';box.innerHTML='';if(sec.hidden)return;
    [['','摺疊不限'],['yes','原廠列可摺疊'],['unknown','摺疊資料待確認']].forEach(function(t){
      var n=data.filter(function(p){return (!t[0]||AT_PUBLIC_GUIDE.fold(p)===t[0])&&match(p,'fold');}).length;
      var b=document.createElement('button');b.type='button';b.className='chip';b.dataset.fold=t[0];b.dataset.fkey='fold:'+t[0];b.setAttribute('aria-pressed',(st.fold||'')===t[0]?'true':'false');b.textContent=t[1]+'（'+n+'）';b.disabled=!!t[0]&&!n&&st.fold!==t[0];
      b.onclick=function(){st.fold=t[0];selectedItemId='';showLimit=PAGE_SIZE;render();goResults();};box.appendChild(b);
    });
  }

  var CATEGORY_CHOICES={
    wheelchair:{name:'輪椅',examples:'想坐著移動，先分清自己推、他人推或電力控制。'},
    scooter:{name:'電動代步車',examples:'想用電力代步，先看操控方式與出入空間。'},
    walker:{name:'拐杖／助行器',examples:'走路需要支撐時，先認識不同拐杖與助行器。'},
    transfer:{name:'移位輔具',examples:'床和輪椅之間換位置，先了解人力移位輔具。'},
    hoist:{name:'移位機',examples:'需要設備協助換位置，先了解主機與相容吊帶。'},
    cushion:{name:'輪椅坐墊',examples:'坐輪椅時，了解坐墊支撐、材質與保養差異。'},
    mattress:{name:'氣墊床',examples:'在床上休息與照顧時，了解充氣及翻身輔助方式。'},
    bed:{name:'居家照顧床',examples:'在家照顧或準備出院，先看床的調整與空間需求。'},
    bath:{name:'便盆椅／洗澡椅',examples:'想坐著如廁或洗澡，分清用途，再看輪具。'},
    smart:{name:'智慧科技輔具',examples:'不住在一起或需要提醒時，先確認通知與回應方式。'}
  };
  var CATEGORY_GROUPS=[
    {title:'行動與移位',keys:['wheelchair','scooter','walker','transfer','hoist']},
    {title:'坐臥與日常照顧',keys:['cushion','mattress','bed','bath','smart']}
  ];
  function applyViewMode(){
    var home=viewMode==='home';
    document.body.setAttribute('data-view',home?'home':'category');
    document.getElementById('category-picker').hidden=!home;
    document.getElementById('catalog-lookup').hidden=!home;
    document.getElementById('dm-model-home').hidden=!home;document.getElementById('legacy-categories').hidden=!home;document.getElementById('taitung-next').hidden=!home;
    var officialNav=document.getElementById('nav-local-service');
    officialNav.setAttribute('href',home?'#taitung-next':'#shops');
    officialNav.textContent=home?'官方服務':'臺東租賃與補助';
    document.getElementById('category-content').hidden=home;
    document.getElementById('subsidy-reminder').hidden=home;
    document.getElementById('shops').hidden=home;
    document.querySelectorAll('[data-category-nav]').forEach(function(x){x.hidden=home;});
    document.getElementById('all-categories').setAttribute('aria-current',home?'page':'false');
    document.getElementById('page-h1').textContent=home?'臺東輔具電子型錄':CAT.heading;
    document.title=home?'臺東輔具電子型錄｜品牌與型號查詢':CAT.pageTitle;
    document.querySelector('.header-about').hidden=home;
    document.getElementById('page-badge').hidden=home||!CAT.groupBadge;
    document.getElementById('rental-policy-info').hidden=home||!CAT.policyIntro;
    document.getElementById('selected-category-title').textContent=(CATEGORY_CHOICES[curCatKey]||{}).name||CAT.tabLabel;
    document.getElementById('footer-note').textContent=home?'本頁補充型號資料與比較，不推薦品牌，不代表補助核定或臺東現貨。':CAT.footerNote;
  }
  function showCategories(){
    if(viewMode!=='home'){viewMode='home';compareOpen=false;renderCatTabs();render();}
    requestAnimationFrame(function(){var h=document.getElementById('category-heading');h.scrollIntoView({block:'start'});h.focus({preventScroll:true});});
  }
  function openCategory(key){
    switchCategory(key,true);
    document.getElementById('filter-panel').open=false;
    requestAnimationFrame(function(){var h=document.getElementById('selected-category-title');h.scrollIntoView({block:'start'});h.focus({preventScroll:true});});
  }

  function renderCatTabs(){
    var box=document.getElementById('cat-tabs');if(!box)return;
    var fkey=captureFocus(box);box.innerHTML='';
    CATEGORY_GROUPS.forEach(function(group){
      var section=document.createElement('section');section.className='category-group';
      var heading=document.createElement('h3');heading.textContent=group.title;section.appendChild(heading);
      var grid=document.createElement('div');grid.className='category-grid';
      group.keys.filter(function(k){return !!CATS[k];}).forEach(function(k){
        var c=CATS[k],choice=CATEGORY_CHOICES[k],on=hasCategorySelection&&k===curCatKey;
        var b=document.createElement('button');b.type='button';b.className='cat-tab category-tile';
        b.setAttribute('data-fkey','cat:'+k);b.setAttribute('data-category',k);b.setAttribute('aria-pressed',on?'true':'false');
        var count=c.items.filter(function(x){return !x.govOnly;}).length;
        b.innerHTML='<span class="category-name">'+esc(choice.name).replace('助步車／步態訓練器','助步車／<br>步態訓練器')+'</span><span class="category-examples">'+esc(choice.examples)+'</span>'
          +(on?'<span class="category-selected">✓ 剛剛看的類別</span>':'')
          +'<span class="category-meta">'+count+' 款</span><span class="category-action">查看款式 →</span>';
        b.onclick=function(){openCategory(k);};grid.appendChild(b);
      });
      section.appendChild(grid);box.appendChild(section);
    });
    restoreFocus(box,fkey);
  }
  function switchCategory(key,fresh){
    if(CAT_KEYS.indexOf(key)<0)return;
    categoryStates[curCatKey]={st:JSON.parse(JSON.stringify(st)),limit:showLimit};
    viewMode='category';hasCategorySelection=true;
    curCatKey=key;CAT=CATS[curCatKey];data=buildItems(CAT);
    var remembered=fresh?null:categoryStates[key];
    showLimit=remembered?remembered.limit:PAGE_SIZE;
    st=remembered?JSON.parse(JSON.stringify(remembered.st)):{type:'',brand:'',feats:{},ltc:'',dis:'',old:false,q:''};
    lastCardId='';selectedItemId='';compareOpen=false;
    document.getElementById('q').value=st.q;document.getElementById('old').checked=st.old;
    document.getElementById('url-msg').textContent='';document.getElementById('compare-status').textContent='';
    enrichSavedFromCategory(CAT);applyCategoryMeta(CAT);renderCatTabs();renderShops();render();renderSaved();
  }

  // 從 URL 參數還原類別與篩選
  function readUrlParams(){
    try{
      var sp=new URLSearchParams(window.location.search);
      st={type:'',brand:'',feats:{},ltc:'',dis:'',old:false,q:''};
      document.getElementById('q').value='';document.getElementById('old').checked=false;
      selectedItemId=sp.get('item')||'';
      var ck=sp.get('cat')||'';
      hasCategorySelection=!!(ck||sp.get('q')||sp.get('item')||sp.get('type')||sp.get('brand')||sp.get('feat')||sp.get('ltc')||sp.get('wcadd')||sp.get('dis')||sp.get('old'));
      var categoryHash=/^#(?:results|filter-panel|guide|step-type|shops|compare-sec)$/.test(location.hash);
      viewMode=(sp.get('view')==='categories'||/^#(?:category-picker|cat-tabs|legacy-categories|dm-model-home-heading)$/.test(location.hash))?'home':(hasCategorySelection||categoryHash?'category':'home');

      var bareFamilyQuery=!ck&&!sp.get('item')&&!sp.get('type')&&!sp.get('brand')&&!sp.get('feat')&&!sp.get('ltc')&&!sp.get('dis')&&!sp.get('old')&&sp.get('q');
      curCatKey=ck&&CAT_KEYS.indexOf(ck)>=0?ck:(bareFamilyQuery?familyTarget(sp.get('q')):CAT_KEYS[0]);
      CAT=CATS[curCatKey];
      data=buildItems(CAT);
      enrichSavedFromCategory(CAT);
      applyCategoryMeta(CAT);
      var t=sp.get('type')||'';
      if(t&&quickTypeOptions(true).some(function(x){return x.k===t;}))st.type=t;
      if(CAT.key==='bath'&&['wheeled','none','unknown'].indexOf(sp.get('wheels'))>=0)st.wheels=sp.get('wheels');
      if(CAT.key==='scooter'&&['yes','unknown'].indexOf(sp.get('fold'))>=0)st.fold=sp.get('fold');
      var br=sp.get('brand')||'';
      if(br&&brandKeys().indexOf(br)>=0)st.brand=br;
      var fs=sp.getAll('feat');
      if(fs.length===1&&fs[0].indexOf(',')>=0)fs=fs[0].split(',');
      fs.forEach(function(k){
        if(CAT.feats.some(function(x){return x.k===k;}))st.feats[k]=true;
      });
      var wcadd=sp.get('wcadd');
      if(CAT.key==='wheelchair'&&(wcadd==='ab'||wcadd==='ac'))st.wcadd=wcadd;
      var l=sp.get('ltc')||'';
      if(l&&CAT.ltcOrder.indexOf(l)>=0)st.ltc=l;
      var d=sp.get('dis')||'';
      if(d&&CAT.disOrder.indexOf(d)>=0)st.dis=d;
      if(CAT.supportsOldToggle&&sp.get('old')==='1'){
        st.old=true;document.getElementById('old').checked=true;
      }
      st.scope=sp.get('scope')==='local'?'local':'global';
      var q=sp.get('q')||'';
      if(q){st.q=q.trim();document.getElementById('q').value=st.q;}
      
      if(bareFamilyQuery&&familyIncludesOld(st.q,curCatKey)){st.old=true;document.getElementById('old').checked=true;}
    }catch(e){
      CAT=CATS[curCatKey];
      data=buildItems(CAT);
      enrichSavedFromCategory(CAT);
      applyCategoryMeta(CAT);
    }
  }
  function syncUrlParams(){
    if(suspendUrlSync)return;
    try{
      var sp=new URLSearchParams();
      if(hasCategorySelection||viewMode==='category')sp.set('cat',curCatKey);
      if(viewMode==='home'&&hasCategorySelection)sp.set('view','categories');
      if(st.type)sp.set('type',st.type);if(CAT.key==='bath'&&st.wheels)sp.set('wheels',st.wheels);
      if(CAT.key==='scooter'&&st.fold)sp.set('fold',st.fold);if(st.brand)sp.set('brand',st.brand);
      var fk=Object.keys(st.feats).filter(function(k){return st.feats[k];});if(fk.length)sp.set('feat',fk.join(','));
      if(st.ltc)sp.set('ltc',st.ltc);if(CAT.key==='wheelchair'&&st.wcadd)sp.set('wcadd',st.wcadd);if(st.dis)sp.set('dis',st.dis);
      if(st.old)sp.set('old','1');if(st.q)sp.set('q',st.q);if(st.q&&st.scope==='local')sp.set('scope','local');if(selectedItemId)sp.set('item',selectedItemId);
      var qs=sp.toString(),next=location.pathname+(qs?'?'+qs:'')+(viewMode==='home'?'':location.hash);
      var previous=history.state||{},current=location.pathname+location.search+location.hash;
      var changed=next!==current||!!previous.compareOpen!==compareOpen;
      if(historyReady&&!restoringHistory&&changed&&!replaceHistoryOnQuery){
        history.replaceState(Object.assign({},previous,{scrollY:window.scrollY,filtersOpen:document.getElementById('filter-panel').open,viewMode:viewMode}),'',current);
        history.pushState(navSnapshot(),'',next);
      }else history.replaceState(navSnapshot(),'',next);
    }catch(e){}
  }
  readUrlParams();
  CAT_KEYS.forEach(function(k){enrichSavedFromCategory(CATS[k]);});
  renderCatTabs();


  // Smart devices separate national registration from local rental evidence.
  function smartCardDetails(p){
    var isRef=p.statusGroup==='reference', isRent=p.statusGroup==='rent';
    var h='<details class="complete-spec code"><summary>完整資訊與使用前要問的事</summary><ul class="feat">'+p.dispFeats.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>';
    h+='<div class="sub-box"><h4>家屬先確認</h4><ul>'+p.verify.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div></details>';
    h+='<p class="sub">'+esc(p.mode)+'</p>'+(smartLocalNotes[p.registry]?'<p class="smart-local-model sub">'+esc(smartLocalNotes[p.registry])+'</p>':'');
    h+='<details class="code"><summary>型號、廠商與來源</summary><p class="sub"><b>型號：</b>'+esc(p.model)+'<br><b>登錄'+esc(p.vendorRole)+'：</b>'+esc(p.officialVendor)+(isRef?'':'<br><b>官方碼別：</b>'+esc(p.codes.join('／'))+'<br><b>LTCAT：</b>'+esc(p.registry)+'<br>官方頁更新：'+esc(p.updated))+'<br>本頁查核：'+esc(p.checkedAt)+'</p></details>';
    h+=purchaseReminder(p)+'<div class="links"><a class="k" href="'+esc(p.source)+'">'+(isRef?'查看社家署一般產品資料':'查看 LTCAT 官方產品')+' ↗</a>';
    if(isRef&&p.auditedMakerUrl)h+='<a class="k" href="'+esc(p.auditedMakerUrl)+'">看原廠同款資料 ↗<br><small>一般產品資訊，非長照給付登錄</small></a>';
    h+='<a class="g2 toshop" data-b="'+esc(p.brand)+'" data-cid="card-'+p._idx+'" href="#shops">'+(isRent?'問臺東能否租賃':(isRef?'找臺東詢問窗口':'問購置與申請方式'))+'<br><small>不是庫存或個人核定確認</small></a></div>';
    return h;
  }

  function disTagsFor(p){var s=AT_PUBLIC_REVIEW.caneStatus(p,'dis');return s?[s]:p.disTags;}
  function ltcKey(p){var s=AT_PUBLIC_REVIEW.caneStatus(p,'ltc');if(s)return s;return (catalogEvidence(p)||{}).restricted?'未標示':(p.unk?'未標示':(p.ltc||'無長照'));}
  function featVisibleForType(featKey,typeKey){
    var rule=CAT.typeFeatRules&&typeKey?CAT.typeFeatRules[typeKey]:null;
    if(!rule)return true;
    if(rule.only&&rule.only.indexOf(featKey)<0)return false;
    if(rule.hide&&rule.hide.indexOf(featKey)>=0)return false;
    return true;
  }
  function featVisible(f){return featVisibleForType(f.k,st.type);}
  function itemMatchesType(p,k){return window.AT_QUICK_PICK.matches(CAT,p,k);}
  function match(p,skip){
    if(p.govOnly&&!st.old)return false;
    if(skip!=='type'&&!itemMatchesType(p,st.type))return false;
    if(skip!=='wheels'&&CAT.key==='bath'&&st.wheels&&window.AT_BATH_INFO.info(p).wheel!==st.wheels)return false;
    if(skip!=='fold'&&CAT.key==='scooter'&&st.fold&&AT_PUBLIC_GUIDE.fold(p)!==st.fold)return false;
    if(skip!=='wcadd'&&CAT.key==='wheelchair'&&st.wcadd&&(wheelAddInfo(p)||{}).key!==st.wcadd)return false;
    if(skip!=='brand'&&st.brand&&brandLab(p.brand)!==st.brand)return false;
    if(skip!=='ltc'&&st.ltc){
      if(CAT.ltcOnlyTypes&&CAT.ltcOnlyTypes.indexOf(p.type)<0)return false;
      if(p.govOnly||ltcKey(p)!==st.ltc)return false;
    }
    if(skip!=='dis'&&st.dis&&disTagsFor(p).indexOf(st.dis)<0)return false;
    if(skip!=='feats'){
      for(var k in st.feats){if(st.feats[k]&&itemFeatures(p).indexOf(k)<0)return false;}
    }
    if(!window.AT_FAMILY.matches(p,CAT,st.q,st.scope==='local'))return false;
    return true;
  }
  function matchForType(p,typeKey){
    if(p.govOnly&&!st.old)return false;
    if(!itemMatchesType(p,typeKey))return false;
    if(CAT.key==='scooter'&&st.fold&&AT_PUBLIC_GUIDE.fold(p)!==st.fold)return false;
    if(st.brand&&brandLab(p.brand)!==st.brand)return false;
    if(st.ltc){
      var allowLtc=!CAT.ltcOnlyTypes||!typeKey||CAT.ltcOnlyTypes.indexOf(typeKey)>=0;
      if(allowLtc){
        if(CAT.ltcOnlyTypes&&CAT.ltcOnlyTypes.indexOf(p.type)<0)return false;
        if(p.govOnly||ltcKey(p)!==st.ltc)return false;
      }
    }
    if(st.dis&&disTagsFor(p).indexOf(st.dis)<0)return false;
    for(var k in st.feats){
      if(st.feats[k]&&featVisibleForType(k,typeKey)&&itemFeatures(p).indexOf(k)<0)return false;
    }
    if(!window.AT_FAMILY.matches(p,CAT,st.q,st.scope==='local'))return false;
    return true;
  }
  function isScenarioOn(sc){
    if(st.type!==sc.type||st.brand||st.ltc||st.dis||st.q)return false;
    var a=Object.keys(st.feats).filter(function(k){return st.feats[k];}).sort();
    var b=Object.keys(sc.feats||{}).filter(function(k){return sc.feats[k];}).sort();
    return a.join(',')===b.join(',');
  }
  function toggleSaveItem(p){
    var idx=findSavedIndex(p.id);
    if(idx>=0){
      removeSavedById(p.id);
    }else{
      savedList.push(entryFor(p,CAT));
      saveStore(SAVED_KEY,savedList);
      document.querySelectorAll('.save-btn').forEach(function(btn){
        if(btn.getAttribute('data-save-id')===p.id){
          btn.setAttribute('aria-pressed','true');
          btn.textContent='★ 已加入清單';
        }
      });
      renderSaved();
    }
  }


  function bathInfo(p){return window.AT_BATH_INFO&&window.AT_BATH_INFO.items[p.id];}
  function itemFeatures(p){
    if((catalogEvidence(p)||{}).restricted)return [];
    var extra=bathInfo(p);
    return (p.feats||[]).concat(extra&&extra.features||[]).filter(function(x,i,a){return a.indexOf(x)===i;});
  }
  function effectiveNotes(p){
    if(CAT.key==='transfer')return AT_TRANSFER_REVIEW.get(p).limit||'請用完整型號核對配備、使用方式與評估。';
    var e=bathInfo(p);return e?'原廠證據更新 '+window.AT_BATH_REVIEW.checkedAt+'：'+window.AT_BATH_INFO.lines(p).join('；')+'。完整出廠配置、個人適用性與補助仍須確認。':p.notes;
  }
  function bathCardDetails(p){
    var e=bathInfo(p);if(!e)return '';
    var ce=catalogEvidence(p),sourceExtra='';
    if(ce){sourceExtra=(ce.notes||[]).map(function(n){return '<p>'+esc(n)+'</p>';}).join('');if((ce.roles||[]).length)sourceExtra+='<dl>'+ce.roles.map(function(r){return '<dt>'+esc(r.label)+'</dt><dd>'+esc(r.names.join('、'))+'</dd>';}).join('')+'</dl>';sourceExtra+='<ul>'+ce.links.filter(function(l){return !l.main&&l.url!==e.source;}).map(function(l){return '<li><a href="'+esc(l.url)+'">'+esc(l.label)+' ↗</a>：'+esc(l.detail)+'</li>';}).join('')+'</ul>';}
    var visible=e.wheel==='none'?['輪具：'+e.wheels]:['輪具：'+e.wheels,'鎖輪：'+e.locks,'骨盆帶：'+e.pelvic];
    return '<section class="bath-evidence" aria-label="輪具與安全帶"><h4>輪具與安全帶</h4><ul>'
      +visible.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')
      +'</ul><details class="bath-source"><summary>查原廠規格與來源</summary><ul>'+e.facts.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul><p>原廠資料核對：'+esc(window.AT_BATH_REVIEW.checkedAt)+' · '
      +(e.source===(p.site||p.url)?'證據見下方原廠產品連結':'<a href="'+esc(e.source)+'">核對原廠證據 ↗</a>')
      +'</p>'+sourceExtra+'<small>僅查公開原廠文件，未實測您購買的設備；未標示不等於沒有，亦未推定標配或選配。這些規格不是個人補助核定。</small></details></section>';
  }
  function wheelAddInfo(p){
    var v=WHEEL_ADD_VERIFIED[p.id];
    return v&&p.type==='手動輪椅'&&!p.govOnly&&!p.unk&&p.ltc===v.legacy&&!(catalogEvidence(p)||{}).restricted?v:null;
  }
  function wheelAddCard(p){
    var v=wheelAddInfo(p);if(!v)return '';
    var label=v.key==='variants'?'CP32：A＋C；CP33：A＋B＋C':WHEEL_ADD_LABEL[v.key];
    return '<dl class="wheel-add-card" aria-label="原廠標示，非補助核定"><div><dt>輪椅本體</dt><dd>'+esc(wheelAddonBase(v).label)+'</dd></div>'
      +'<div><dt>附加功能</dt><dd>'+esc(label)+'</dd></div></dl>'+((v.fit||v.note)?'<p class="sub">'+esc(v.fit||v.note)+'</p>':'');
  }
  function wheelAddonBase(v){
    if(v.base==='C')return {label:'C 款（量身訂製型）',ltc:'EC03（C 款）',dis:'6（客製型）'};
    if(v.base==='B/C')return {label:'B 款或 C 款（依配置擇一）',ltc:'EC02（B 款）或 EC03（C 款），依配置擇一',dis:'5（輕量化量產型）或 6（客製型），依配置擇一'};
    return {label:'B 款（輕量化量產型）',ltc:'EC02（B 款）',dis:'5（輕量化量產型）'};
  }
  function wheelAddonProgramCodes(key){
    return {a:['EC04','7'],ab:['EC04＋EC05','7、8'],ac:['EC04＋EC06','7、9'],abc:['EC04＋EC05＋EC06','7、8、9']}[key];
  }
  function wheelAddCodes(v){
    var codes=wheelAddonProgramCodes(v.key),base=wheelAddonBase(v);
    return '<p>輪椅本體：長照 '+esc(base.ltc)+'／身障項次 '+esc(base.dis)+'</p>'
      +(codes?'<p>附加功能：長照 '+codes[0]+'／身障項次 '+codes[1]+'</p>':'<p>CP32：長照 EC04、EC06／身障項次 7、9；CP33：長照 EC04、EC05、EC06／身障項次 7、8、9。</p>')
      +((v.note||v.key==='abc')?'<p>'+esc(v.note||'擺位頭靠與三項附加功能分開確認。')+'</p>':'')
      +'<p><a href="'+esc(v.source)+'">查看原廠分類</a> · <a href="https://www.mohw.gov.tw/dl-101150-4a11b900-418b-4d24-9689-da22b6d58b0d.html">查看衛福部對照表</a></p>';
  }
  function renderWheelAdd(){
    var sec=document.getElementById('wheel-add-section');
    var box=document.getElementById('g-wheel-add');box.innerHTML='';
    sec.hidden=CAT.key!=='wheelchair'||(!!st.type&&!data.some(function(p){return p.type==='手動輪椅'&&itemMatchesType(p,st.type);}));
    if(sec.hidden){if(CAT.key==='wheelchair')st.wcadd='';return;}
    [['','不限組合'],['ab',WHEEL_ADD_LABEL.ab],['ac',WHEEL_ADD_LABEL.ac]].forEach(function(t){
      var n=data.filter(function(p){return (!t[0]||(wheelAddInfo(p)||{}).key===t[0])&&match(p,'wcadd');}).length;
      var b=document.createElement('button');b.type='button';b.className='chip';b.dataset.wheelAdd=t[0];b.setAttribute('data-fkey','wcadd:'+t[0]);
      b.setAttribute('aria-pressed',(st.wcadd||'')===t[0]?'true':'false');
      b.textContent=t[1]+'（'+n+'）';
      b.onclick=function(){st.wcadd=t[0];selectedItemId='';showLimit=PAGE_SIZE;render();goResults();};box.appendChild(b);
    });
  }
  function renderBathWheels(){
    var sec=document.getElementById('bath-wheel-section');sec.hidden=CAT.key!=='bath';
    var box=document.getElementById('g-wheel');box.innerHTML='';if(sec.hidden)return;
    [['','輪具不限'],['wheeled','有輪'],['none','無輪'],['unknown','輪具待確認']].forEach(function(t){
      var n=data.filter(function(p){return (!t[0]||window.AT_BATH_INFO.info(p).wheel===t[0])&&match(p,'wheels');}).length;
      if(t[0]==='unknown'&&!n&&st.wheels!=='unknown')return;
      var b=document.createElement('button');b.type='button';b.className='chip';b.dataset.wheel=t[0];b.setAttribute('data-fkey','wheel:'+t[0]);
      b.setAttribute('aria-pressed',(st.wheels||'')===t[0]?'true':'false');
      b.textContent=t[1]+'（'+n+'）';b.disabled=!!t[0]&&!n&&st.wheels!==t[0];
      b.onclick=function(){st.wheels=t[0];selectedItemId='';showLimit=PAGE_SIZE;render();goResults();};box.appendChild(b);
    });
  }

  function quickTypeOptions(legacy){return window.AT_QUICK_PICK.options(CAT,legacy);}
  function chooseQuickType(key){
    showLimit=PAGE_SIZE;selectedItemId='';compareOpen=false;
    document.getElementById('feat-more').open=false;
    var includeOld=st.old;
    st={type:key,brand:'',feats:{},ltc:'',dis:'',old:includeOld,q:'',scope:'local'};
    document.getElementById('q').value='';
    document.getElementById('url-msg').textContent='';
    render();goResults();
  }
  function renderQuickTypes(){
    var tbox=document.getElementById('g-type'),gaps=document.getElementById('type-gaps');
    tbox.innerHTML='';gaps.innerHTML='';gaps.hidden=true;
    var available=data.filter(function(p){return !p.govOnly||st.old;});
    var opts=quickTypeOptions();
    document.getElementById('step1-heading').textContent=CAT.key==='smart'?'先選想了解的照顧用途':'先選想看的種類';
    var scopeNote=(window.AT_COVERAGE_NOTES&&AT_COVERAGE_NOTES[CAT.key]||{})[st.type]||'';
    document.getElementById('quick-type-note').textContent=window.AT_QUICK_PICK.note(CAT)+(scopeNote?' '+scopeNote:'');
    function add(k,title,desc,items){
      var on=st.type===k,b=document.createElement('button');b.type='button';b.className='opt quick-type';
      b.setAttribute('data-fkey','type:'+k);b.setAttribute('data-quick-type',k);
      b.setAttribute('data-total',items.length);b.setAttribute('aria-pressed',on?'true':'false');
      b.innerHTML='<b>'+esc(title)+'</b><span>'+esc(desc)+'</span><span class="quick-type-count">'+(items.length===1?'目前收錄 1 款':items.length+' 筆資料')+'</span>';
      b.onclick=function(){chooseQuickType(k);};tbox.appendChild(b);
    }
    add('','全部','看這個類別的所有款式，每款只計一次。',available);
    opts.forEach(function(t){
      var items=available.filter(function(p){return itemMatchesType(p,t.k);});
      if(items.length)add(t.k,t.t,t.d,items);
      else{
        if(CAT.key==='bath'||CAT.key==='smart'||CAT.key==='transfer')return;
        gaps.hidden=false;
        var line=document.createElement('p');line.className='quick-type-gap';
        line.innerHTML='<b>'+esc(t.t)+'：</b>'+esc(t.d)+' ';
        var button=document.createElement('button');button.type='button';button.className='btn-inline';
        button.setAttribute('data-fkey','type:'+t.k);button.setAttribute('aria-pressed',st.type===t.k?'true':'false');
        button.textContent='查看這項資料缺口';button.onclick=function(){chooseQuickType(t.k);};
        line.appendChild(button);gaps.appendChild(line);
      }
    });
    var chosen=quickTypeOptions(true).find(function(t){return t.k===st.type;});
    document.getElementById('quick-type-status').textContent='目前：'+(chosen?chosen.t:'全部')+' · 符合目前條件 '+data.filter(function(p){return match(p);}).length+' 筆。';
  }

  // ===== 畫面渲染 =====
  function render(){
    var fkey=captureFocus(document.getElementById('main-content'));
    var hasLtcOpts=!!(CAT.ltcOrder&&CAT.ltcOrder.length);
    var ltcOn=hasLtcOpts&&(!CAT.ltcOnlyTypes||!st.type||CAT.ltcOnlyTypes.indexOf(st.type)>=0);
    if(!ltcOn)st.ltc='';
    CAT.feats.forEach(function(f){if(!featVisible(f))st.feats[f.k]=false;});

    renderWheelAdd();renderQuickTypes();renderBathWheels();renderScooterFold();

    // 廠商
    if(CAT.brandOrder&&CAT.brandOrder.length){
      var bbox=document.getElementById('g-brand');bbox.innerHTML='';
      [''].concat(brandKeys()).forEach(function(k){
        var n=data.filter(function(p){return (k===''||brandLab(p.brand)===k)&&match(p,'brand');}).length;
        if(k!==''&&n===0&&st.brand!==k)return;
        var on=(st.brand===k);
        var b=document.createElement('button');b.type='button';b.className='chip';
        b.setAttribute('data-fkey','brand:'+k);
        b.setAttribute('aria-pressed',on?'true':'false');
        if(k!==''&&n===0&&!on){b.disabled=true;}
        b.innerHTML=esc(k===''?'不限':k)+'<span class="n">'+n+'</span>';
        b.onclick=function(){showLimit=PAGE_SIZE;st.brand=on?'':k;render();};
        bbox.appendChild(b);
      });
    }

    // 2. 功能
    var rule=CAT.typeFeatRules&&st.type?CAT.typeFeatRules[st.type]:null;
    var fnote=document.getElementById('g-feat-note');
    if(rule&&rule.note){fnote.hidden=false;fnote.textContent=rule.note;}
    else{fnote.hidden=true;fnote.textContent='';}
    var fbox=document.getElementById('g-feat'),extraBox=document.getElementById('g-feat-more'),drawer=document.getElementById('feat-more');
    fbox.innerHTML='';extraBox.innerHTML='';
    var labels={wheelchair:{'利於移位':'方便從輪椅換位','輕便摺疊':'輕便好收納','可收折':'可收折','可仰躺':'椅背可後躺','空中傾倒':'整張座椅可後傾','擺位／頭靠':'擺位支撐或頭靠','高乘重':'較高承重','電動升降':'座椅可電動升高','高活動型':'高活動型'},bed:{'電動背腿升降':'可電動調整背部或腿部','電動整床升降':'整張床可電動升降','高升降行程(≥30cm)':'床面升降幅度至少 30 公分'},bath:{wheels_belt:'原廠列煞車輪與骨盆帶',transfer_arm:'扶手可移開',recline_complete:'有仰躺、頭頸支撐與胸帶',tilt_complete:'有座面傾倒、頭靠與胸帶'}};
    var priorities={wheelchair:['利於移位','可收折','可仰躺','空中傾倒','擺位／頭靠','高乘重'],bed:[],bath:['transfer_arm','wheels_belt','recline_complete','tilt_complete']};
    var catLabels=labels[CAT.key]||{},priority=priorities[CAT.key]||[];
    var withinType=data.filter(function(p){return (!p.govOnly||st.old)&&itemMatchesType(p,st.type);});
    var candidates=CAT.feats.filter(featVisible);
    function order(f){var i=priority.indexOf(f.k);return i<0?priority.length:i;}
    var common=candidates.filter(function(f){return withinType.some(function(p){return itemFeatures(p).indexOf(f.k)>=0;});})
      .sort(function(a,b){return order(a)-order(b);}).slice(0,3).map(function(f){return f.k;});
    candidates.forEach(function(f){
      var n=data.filter(function(p){return itemFeatures(p).indexOf(f.k)>=0&&match(p,'feats');}).length;
      if(!st.feats[f.k]&&!data.some(function(p){return itemFeatures(p).indexOf(f.k)>=0;}))return;
      var on=!!st.feats[f.k], b=document.createElement('button');b.type='button';b.className='chip';
      b.setAttribute('data-fkey','feat:'+f.k);
      b.setAttribute('aria-pressed',on?'true':'false');
      if(n===0&&!on&&data.length>0&&!CAT.allowEmptyFilters){b.disabled=true;}
      b.innerHTML=esc(catLabels[f.k]||f.l)+(data.length?'<span class="n">'+n+'</span>':'');
      b.onclick=function(){selectedItemId='';showLimit=PAGE_SIZE;st.feats[f.k]=!st.feats[f.k];render();};
      var front=CAT.key==='smart'||common.indexOf(f.k)>=0;
      (front?fbox:extraBox).appendChild(b);
    });
    drawer.hidden=!extraBox.children.length;
    drawer.querySelector('summary').textContent='看其他功能（'+extraBox.children.length+'）';
    if(CAT.key!=='smart'&&!common.length&&extraBox.querySelector('button:not([disabled])'))drawer.open=true;

    // 進階：長照／身障
    document.getElementById('wrap-ltc').style.display=ltcOn?'':'none';
    function chips(id,prefix,order,label,keyFn,cur,set){
      var box=document.getElementById(id);box.innerHTML='';
      [''].concat(order).forEach(function(k){
        var n=k===''?data.filter(function(p){return match(p,id==='g-ltc'?'ltc':'dis');}).length
          :data.filter(function(p){return keyFn(p,k)&&match(p,id==='g-ltc'?'ltc':'dis');}).length;
        var on=(cur===k);
        // v74 第七輪：這一類完全沒有款式符合的項目不顯示（避免出現 0 款的按鈕）
        if(k!==''&&!on&&!data.some(function(p){return keyFn(p,k);}))return;
        var b=document.createElement('button');b.type='button';b.className='chip';
        b.setAttribute('data-fkey',prefix+':'+k);
        b.setAttribute('aria-pressed',on?'true':'false');
        if(k!==''&&n===0&&!on&&data.length>0&&!CAT.allowEmptyFilters){b.disabled=true;}
        b.innerHTML=esc(k===''?'不限':label[k])+(data.length?'<span class="n">'+n+'</span>':'');
        b.onclick=function(){showLimit=PAGE_SIZE;set(on?'':k);render();};
        box.appendChild(b);
      });
    }
    chips('g-ltc','ltc',CAT.ltcOrder,CAT.ltcLabel,function(p,k){
      if(CAT.ltcOnlyTypes&&CAT.ltcOnlyTypes.indexOf(p.type)<0)return false;
      return !p.govOnly&&ltcKey(p)===k;
    },st.ltc,function(v){st.ltc=v;});
    chips('g-dis','dis',CAT.disOrder,CAT.disLabel,function(p,k){return disTagsFor(p).indexOf(k)>=0;},st.dis,function(v){st.dis=v;});

    syncUrlParams();

    // 已選條件列
    var af=document.getElementById('af-bar');af.innerHTML='';
    var afItems=[];
    if(st.type)afItems.push({l:'種類：'+((CAT.key==='bath'||CAT.humanFilterLabels)?(quickTypeOptions(true).filter(function(t){return t.k===st.type;})[0]||{t:st.type}).t:st.type),fn:function(){st.type='';}});
    if(CAT.key==='bath'&&st.wheels)afItems.push({l:'輪具：'+({wheeled:'有輪',none:'無輪',unknown:'待確認'})[st.wheels],fn:function(){st.wheels='';}});
    if(CAT.key==='scooter'&&st.fold)afItems.push({l:'摺疊：'+(st.fold==='yes'?'原廠列可摺疊':'待確認'),fn:function(){st.fold='';}});
    if(CAT.key==='wheelchair'&&st.wcadd)afItems.push({l:'附加功能：'+WHEEL_ADD_LABEL[st.wcadd],fn:function(){st.wcadd='';}});
    if(st.brand)afItems.push({l:'品牌：'+st.brand,fn:function(){st.brand='';}});
    CAT.feats.forEach(function(f){if(st.feats[f.k])afItems.push({l:'功能：'+((CAT.key==='bath'||CAT.humanFilterLabels)?f.l:f.k),fn:function(){st.feats[f.k]=false;}});});
    if(st.ltc)afItems.push({l:'長照：'+(CAT.ltcLabel[st.ltc]||st.ltc),fn:function(){st.ltc='';}});
    if(st.dis)afItems.push({l:(CAT.key==='smart'?'長照 EI 碼：':'身障：')+(CAT.disLabel[st.dis]||st.dis),fn:function(){st.dis='';}});
    if(st.old)afItems.push({l:'含舊型號',fn:function(){st.old=false;document.getElementById('old').checked=false;}});
    if(st.q)afItems.push({l:'關鍵字：'+st.q,fn:function(){st.q='';document.getElementById('q').value='';}});
    af.hidden=(afItems.length===0);
    if(afItems.length){
      var lbl=document.createElement('span');lbl.style.fontSize='.95rem';lbl.style.color='var(--mute)';lbl.textContent='目前條件：';af.appendChild(lbl);
      afItems.forEach(function(it,idx){
        var b=document.createElement('button');b.type='button';b.className='af-chip';
        b.textContent=it.l+' ×';
        b.onclick=function(){
          showLimit=PAGE_SIZE;it.fn();render();
          var rem=document.querySelectorAll('#af-bar .af-chip');
          if(rem.length){rem[Math.min(idx,rem.length-1)].focus({preventScroll:true});}
          else{document.getElementById('reset').focus({preventScroll:true});}
        };
        af.appendChild(b);
      });
    }

    // 跨品牌功能資料落差提示
    var hasFeat=Object.keys(st.feats).some(function(k){return st.feats[k];});
    var gapEl=document.getElementById('gap-note');
    if(hasFeat&&data.length){
      var untagged=data.filter(function(p){return p.vend&&!p.featsChecked&&p.feats.length===0&&match(p,'feats');}).length;
      if(untagged>0){
        gapEl.hidden=false;
        gapEl.innerHTML='<span>提示：另有 <b>'+untagged+'</b> 款其他品牌款式尚未完成功能整理，因此暫未列入上方結果。</span><button type="button" class="btn-inline" id="clear-feats-btn">清除功能條件，看全部品牌</button>';
        document.getElementById('clear-feats-btn').onclick=function(){
          showLimit=PAGE_SIZE;st.feats={};render();
          document.getElementById('count').focus({preventScroll:true});
        };
      }else{gapEl.hidden=true;gapEl.innerHTML='';}
    }else{gapEl.hidden=true;gapEl.innerHTML='';}

    // 結果與分頁
    var res=data.filter(function(p){return match(p);}),matchingCount=res.length;
    if(st.q&&!window.AT_FAMILY.intent(st.q))res.sort(function(a,b){return window.AT_FAMILY.identityScore(b,st.q)-window.AT_FAMILY.identityScore(a,st.q)||a._idx-b._idx;});
    else res=rotateBrands(res);
    var specified=data.find(function(p){return p.id===selectedItemId;});
    var focusedNote=document.getElementById('focused-item-note');focusedNote.hidden=!selectedItemId;
    if(selectedItemId){
      focusedNote.innerHTML='<p>'+esc(specified?(match(specified)?'正在回看指定產品，原有篩選保留。':'此指定產品不符合目前篩選，僅額外顯示供回看；原有篩選未變。'):'這筆收藏已無法對應目前資料，請使用原來源重新確認。')+'</p><button type="button" class="btn-inline" id="close-focused">返回純篩選結果</button>';
      document.getElementById('close-focused').onclick=function(){selectedItemId='';render();goResults();};
      if(specified)res=[specified].concat(res.filter(function(p){return p.id!==specified.id;}));
    }
    var shown=res.slice(0,showLimit);
    var emptyCatEl=document.getElementById('empty-catalog');
    if(data.length===0){
      document.getElementById('count').textContent='目前收錄 0 款產品型號（提供分類對照與店家查詢）';
      document.getElementById('grid').innerHTML='';
      document.getElementById('pager').hidden=true;
      document.getElementById('empty').hidden=true;
      emptyCatEl.hidden=false;
      emptyCatEl.textContent=CAT.emptyCatalogNote||'目前尚未匯入此類別的廠牌型號資料。';
    }else{
      emptyCatEl.hidden=true;
      document.getElementById('count').textContent='找到 '+matchingCount+' 款'+(specified&&!match(specified)?'（另顯示指定產品）':(res.length>shown.length?'（目前顯示前 '+shown.length+' 款）':''));
      var grid=document.getElementById('grid');grid.innerHTML='';
      shown.forEach(function(p){
        var d=document.createElement('article');d.className='card';d.id='card-'+p._idx;d.tabIndex=-1;
        var isSaved=findSavedIndex(p.id)>=0;
        var h='<div class="card-top"><h3>'+esc(p.name)+'</h3>'
          +'<button type="button" class="save-btn" data-save-id="'+esc(p.id)+'" aria-pressed="'+(isSaved?'true':'false')+'">'+(isSaved?'★ 已加入清單':'☆ 加入備忘清單')+'</button></div>'
          +'<div><span class="pill">'+esc(displayType(p))+'</span><span class="pill">'+esc(dispBrand(p))+'</span>';
        if(p.govOnly)h+='<span class="pill old">舊型號</span>';
        if(CAT.key==='smart')h+='<span class="pill">'+esc(p.ltc==='一般參考'?'一般參考（非給付登錄）':p.ltc)+'</span>';else 
        h+='</div>'+(CAT.key==='wheelchair'?wheelAddCard(p):'')+publicBrief(p)+decisionNotes(p)+productSubsidyCard(p,CAT);
        if(CAT.key==='bath')h+=bathCardDetails(p);
        if(CAT.key==='hoist')h+=hoistCard(p);
        var manualSpec=CAT.key==='wheelchair'&&window.AT_MANUAL_COMPARE.get(p);
        var powerSpec=CAT.key==='wheelchair'&&window.AT_POWER_COMPARE.get(p);
        var wheelSpec=manualSpec||powerSpec;
        var evReview=CAT.key==='wheelchair'&&window.AT_POWER_AUDIT.get(p);
        if(evReview&&evReview.kind==='registry')h+='<p class="sub">官方登錄型號：'+esc(evReview.model)+'。登錄頁沒寫規格，請向廠商確認。</p>';
        if(wheelSpec)h+='<details class="code"><summary>看此款輪椅的已核對規格</summary>'+(wheelSpec.note?'<p class="sub">'+esc(wheelSpec.note)+'</p>':'')+'<dl class="compare-facts">'+gapFacts(manualSpec?window.AT_MANUAL_COMPARE.facts(p):window.AT_POWER_COMPARE.facts(p),p,'wheelchair').map(function(f){return '<dt>'+esc(f[0])+'</dt><dd>'+esc(f[1])+'</dd>';}).join('')+'</dl><p><a href="'+esc(wheelSpec.url)+'">核對'+esc(wheelSpec.sourceType||'原廠規格')+'</a></p></details>';
        h+=catalogDetails(p);
        if(CAT.cardKind==='smart'){
          h+=smartCardDetails(p);d.innerHTML=h;
          d.querySelector('.save-btn').onclick=function(){toggleSaveItem(p);};
          grid.appendChild(d);return;
        }
        if(CAT.key==='transfer'){
          h+='<details class="complete-spec code"><summary>本款可比規格與注意事項</summary><dl class="compare-facts">'+AT_TRANSFER_REVIEW.facts(p).map(function(x){return '<dt>'+esc(x[0])+'</dt><dd>'+esc(x[1])+'</dd>';}).join('')+'</dl></details>';
        }else{
        h+='<details class="complete-spec code"><summary>完整規格與原資料說明</summary><p>來源種類：'+esc(p.type)+'</p>'+(p.summary?'<p class="sum">'+esc(legacyFix(p.summary,p))+'</p>'+(/看這款的新版產品頁/.test(legacyFix(p.summary,p))?'<p><a class="line-link" href="dm.html?cat='+encodeURIComponent(gapKey(p,CAT))+'&amp;item='+encodeURIComponent(p.id)+'">看這款的新版產品頁</a></p>':''):'')+publicProof(p);
        var brandObj=(CAT.brands&&CAT.brands[p.brand])?CAT.brands[p.brand]:null;
        var hasCatFeats=!!(CAT.feats&&CAT.feats.length);
        if(!hasCatFeats){
          if(p.dispFeats.length){
            h+='<ul class="feat'+((catalogEvidence(p)||{}).restricted?' none':'')+'">'+p.dispFeats.map(function(f){
              return '<li>'+esc((CAT.featPlain&&CAT.featPlain[f])||f)+(p.optFeats.indexOf(f)>=0?'<b>（選配，要另外加購）</b>':'')+'</li>';
            }).join('')+'</ul>';
          }
        }else if(p.vend&&!p.featsChecked&&!p.feats.length){
          h+='<ul class="feat none"><li>'+(brandObj?'附加功能尚未核實，請查看下方來源並確認實際配置':'附加功能尚未核實，請查看官方登錄資料或洽輔具中心確認')+'</li></ul>';
        }else if(p.dispFeats.length){
          h+='<ul class="feat'+((catalogEvidence(p)||{}).restricted?' none':'')+'">'+p.dispFeats.map(function(f){
            return '<li>'+esc((CAT.featPlain&&CAT.featPlain[f])||f)+(p.optFeats.indexOf(f)>=0?'<b>（選配，要另外加購）</b>':'')+'</li>';
          }).join('')+'</ul>';
        }else{
          h+='<ul class="feat none"><li>原廠沒寫附加功能，實際配置請向廠商確認</li></ul>';
        }
        h+='</details>';
        }
        h+='<details class="family-check code"><summary>家屬先確認</summary><ul>'+window.AT_POLICY.checks[CAT.key].map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul><a href="tel:089232263">撥 089-232263 問輔具中心</a></details>';
          var subRows=productSubsidyRows(p,CAT);
          h+='<details class="subsidy-detail code"><summary>補助來源與說明</summary><div class="sub-box">'+(subRows.one?'<p><b>補助項目：</b>'+esc(subRows.ltc)+'</p>':'<p><b>長照：</b>'+esc(subRows.ltc)+'</p><p><b>身障：</b>'+esc(subRows.dis)+'</p>')+'<small>'+esc(CAT.subsidyFootnote||'實際能不能補助、補多少，要經評估與縣市政府核定。')+'</small></div></details>';
        var code='';
        if(CAT.key==='transfer'){code='<p>查詢分類不是核定，請按同型號資料及評估確認。</p>';}
        else if(p.vend){
          var bnote=(CAT.brands&&CAT.brands[p.brand]&&CAT.brands[p.brand].note)?CAT.brands[p.brand].note:'';
          if(p.license)code+='<p>'+esc(CAT.key==='hoist'&&window.AT_HOIST_REVIEW.oldLicense(p)?window.AT_HOIST_REVIEW.oldNote(p):'醫療器材字號：'+p.license)+'</p>';
          if(p.warranty)code+='<p>保固：'+esc(p.warranty)+'</p>';
        }else if(p.govOnly){
          code='<p>醫療器材字號：'+esc(p.license)+'</p><p>保固：'+esc(p.warranty)+'</p>';
        }else{
          var wheelAdd=CAT.key==='wheelchair'&&wheelAddInfo(p);
          if(wheelAdd)code+=wheelAddCodes(wheelAdd);
          else if(AT_VERIFIED_REVIEW.isPowered(p,CAT)){code+='<p>'+esc(effectivePolicyPlain(p,CAT,'codeText'))+'</p>';}
          else if(CAT.key==='bath'){code+='<p>'+esc(subRows.ltc)+'</p><p>'+esc(subRows.dis)+'</p>';}
          else if(p.ltc){
            var ltcParts=[];
            if(p.ltcBand&&p.ltcBand!==p.ltc)ltcParts.push(esc(p.ltcBand));
            if(p.ltcAdd)ltcParts.push('附加功能 '+esc(p.ltcAdd));
            if(p.ltcPos)ltcParts.push('擺位 '+esc(p.ltcPos));
            var cuL=CAT.key==='cushion'&&{A:'EG03',B:'EG04',C:'EG05',D:'EG06',E:'EG07',F:'EG08',G:'EG09'}[String(p.ltc||'').replace(/\s*款$/,'')];
            if(cuL)ltcParts=[];
            code+='<p>長照代碼：'+(cuL?esc(cuL+'（'+String(p.ltc).replace(/\s*款$/,'')+' 款）'):esc(p.ltc))+(ltcParts.length?'（'+ltcParts.join('；')+'）':'')+'</p>';
          }
          code+='<p>身障分類：'+esc(p.dis||'未標示')+(p.disAdd?'；'+esc(p.disAdd):'')+'</p>';
          if(p.license)code+='<p>'+esc(CAT.key==='hoist'&&window.AT_HOIST_REVIEW.oldLicense(p)?window.AT_HOIST_REVIEW.oldNote(p):'醫療器材字號：'+p.license)+'</p>';
          if(p.warranty)code+='<p>保固：'+esc(p.warranty)+'</p>';
        }
        h+='<details class="code"><summary>給評估人員看的分類代碼</summary>'+code+'</details>';
        if(p.govOnly&&CAT.oldWarnText)h+='<div class="warn">'+esc(CAT.oldWarnText)+'</div>';
        h+=purchaseReminder(p)+'<div class="links">';
        h+=catalogMainLinks(p,'',true);
        h+='<a class="g2 toshop" data-b="'+esc(p.brand)+'" data-cid="card-'+p._idx+'" href="#shops">'+(AT_VERIFIED_REVIEW.isPowered(p,CAT)?'查臺東身障購置與長照方式':'找臺東服務窗口')+'<br><small>不是這一款的現貨確認</small></a>';
        var media=window.AT_OFFICIAL_MEDIA&&window.AT_OFFICIAL_MEDIA[p.id];
        var mediaApplied=!!media;
        if(mediaApplied){
          h+='<a class="k official-media-link" href="'+esc(media.url)+'">'+esc(media.label)+' ↗<br><small>'+esc(media.detail)+'</small></a>';
        }
        h+=catalogMainLinks(p,mediaApplied?media.url:'',false);
        h+='</div>';
        if(mediaApplied&&media.note)h+='<p class="official-media-note sub">'+esc(media.note)+'</p>';
        d.innerHTML=h;
        d.querySelector('.save-btn').onclick=function(){toggleSaveItem(p);};
        grid.appendChild(d);
      });
      attachCardActions(shown);
      grid.querySelectorAll('.toshop').forEach(function(a){
        a.onclick=function(e){
          e.preventDefault();
          lastCardId=a.getAttribute('data-cid')||'';
          renderShops();
          document.getElementById('shops').scrollIntoView();
          var heading=document.getElementById('shops-heading');heading.tabIndex=-1;heading.focus({preventScroll:true});
        };
      });
      var pager=document.getElementById('pager');pager.innerHTML='';
      if(res.length>shown.length){
        pager.hidden=false;
        var rem=res.length-shown.length;
        var bMore=document.createElement('button');bMore.type='button';bMore.className='btn-inline pri';
        bMore.setAttribute('data-fkey','pager:more');
        bMore.textContent='顯示更多（還有 '+rem+' 款）';
        bMore.onclick=function(){
          var prev=shown.length;
          showLimit+=PAGE_SIZE;render();
          if(!document.getElementById('pager').querySelector('[data-fkey="pager:more"]')&&res[prev]){
            var nc=document.getElementById('card-'+res[prev]._idx);
            if(nc)nc.focus({preventScroll:true});
          }
        };
        var bAll=document.createElement('button');bAll.type='button';bAll.className='btn-inline';
        bAll.setAttribute('data-fkey','pager:all');
        bAll.textContent='一次展開全部（共 '+res.length+' 款）';
        bAll.onclick=function(){
          var prev=shown.length;
          showLimit=res.length;render();
          if(res[prev]){
            var nc=document.getElementById('card-'+res[prev]._idx);
            if(nc)nc.focus({preventScroll:true});
          }
        };
        pager.appendChild(bMore);pager.appendChild(bAll);
      }else{pager.hidden=true;}
      document.getElementById('empty').hidden=res.length>0;
    }

    if(lastCardId&&!document.getElementById(lastCardId)){
      lastCardId='';
      renderShops();
    }
    renderShops();renderQueryHelp();renderComparison();applyViewMode();
    document.getElementById('nav-result-count').textContent='（'+(res?res.length:0)+' 款）';
    restoreFocus(document.getElementById('main-content'),fkey);
  }

  // ===== 官方服務入口，不另維護店家名錄 =====
  function renderShops(){
    var shopsEl=document.getElementById('shops');
    var selected=CAT.items.find(function(p){return lastCardId?'card-'+p._idx===lastCardId:!!selectedItemId&&p.id===selectedItemId;});
    var electric=CAT.key==='wheelchair'&&(selected?AT_VERIFIED_REVIEW.isPowered(selected,CAT):st.type==='電動輪椅');
    var mixed=CAT.key==='wheelchair'&&!selected&&!electric&&st.type!=='手動輪椅';
    var key=electric?'power':CAT.key;
    var jump=document.getElementById('category-local-service');
    jump.textContent='在臺東怎麼辦？';
    jump.onclick=function(event){event.preventDefault();var heading=document.getElementById('shops-heading');shopsEl.scrollIntoView();heading.tabIndex=-1;heading.focus({preventScroll:true});};
    document.getElementById('center-category-scope').innerHTML=mixed?'<p>手動與電動輪椅的管道不同，先選你要找的類型。</p><div class="home-service-links"><a class="btn-inline" href="dm.html?cat=wheelchair#category-next">手動輪椅：查臺東方式</a><a class="btn-inline" href="dm.html?cat=power#category-next">電動輪椅：查臺東方式</a></div>':window.AT_SERVICE_ROUTES.markup(key,selected?'legacy':'legacy-category',key==='hoist'&&selected&&window.AT_HOIST_REVIEW.get(selected)?.kind==='sling'?'sling':key==='smart'&&selected?selected.statusGroup:!selected&&(st.q||st.type&&CAT.key!=='wheelchair'||st.ltc||st.dis||Object.values(st.feats||{}).some(Boolean))?'filtered':'');
    var card=lastCardId&&document.getElementById(lastCardId);
    document.getElementById('s-back').hidden=!card;
    document.getElementById('back-to-card').onclick=card?function(){card.scrollIntoView({block:'center'});card.focus({preventScroll:true});}:null;
  }

  document.getElementById('q').addEventListener('focus',function(){queryEditing=false;});
  document.getElementById('q').addEventListener('blur',function(){queryEditing=false;});
  document.getElementById('q').addEventListener('input',function(e){
    showLimit=PAGE_SIZE;st.q=e.target.value.trim();st.scope='local';selectedItemId='';
    replaceHistoryOnQuery=queryEditing;queryEditing=true;render();replaceHistoryOnQuery=false;
  });
  document.getElementById('q').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();queryEditing=false;goResults();}});
  document.getElementById('old').addEventListener('change',function(e){showLimit=PAGE_SIZE;st.old=e.target.checked;render();});
  document.getElementById('reset').onclick=function(){
    showLimit=PAGE_SIZE;selectedItemId='';st={type:'',brand:'',feats:{},ltc:'',dis:'',old:false,q:''};
    document.getElementById('q').value='';document.getElementById('old').checked=false;
    document.getElementById('url-msg').textContent='';
    render();
  };
  var copyUrlBtn=document.getElementById('copy-url-btn');
  if(copyUrlBtn){
    copyUrlBtn.onclick=function(){
      var local=location.protocol!=='https:'||/^(?:localhost|127\.|10\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.|\[)|\.local$/i.test(location.hostname);
      if(local){document.getElementById('url-msg').textContent='本機網址不能分享給別人。請在卡片點「分享這款」，或分享備忘清單給家人。';return;}
      copyText(window.location.href,document.getElementById('url-msg'),1,'組篩選網址',copyUrlBtn);
    };
  }

  setupFamilyUI();setupComparison();setupSmartLocalGuide();
  if(window.AT_CATALOG_LOOKUP){
    var lookupNames={};CAT_KEYS.forEach(function(k){lookupNames[k]=CATEGORY_CHOICES[k].name;});
    AT_CATALOG_LOOKUP.mount(AT_CATALOG_LOOKUP.makeIndex(CATS,lookupNames),productURL,openEntry);
  }
  if(history.state){compareOpen=!!history.state.compareOpen;showLimit=history.state.limit||PAGE_SIZE;}
  renderShops();render();renderSaved();
  if(location.hash==='#legacy-categories')document.getElementById('legacy-categories').open=true;
  historyReady=true;
  if(selectedItemId)requestAnimationFrame(focusLinkedItem);
})();
