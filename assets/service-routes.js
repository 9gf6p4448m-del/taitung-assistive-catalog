/* Category-level next steps. A service category is not evidence for an individual model. */
(function(root){
'use strict';
const urls={
 dis:'https://repat.taitung.gov.tw/service/detail/5', disRule:'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0050060',
 ltc:'https://1966.gov.tw/LTC/cp-6453-69940-207.html',
 inventory:'https://repat.taitung.gov.tw/service/detail/7?id=376',
 center:'https://repat.taitung.gov.tw/apply/borrow', contact:'https://taitung-at.org/guide?view=contact',
 vendors:'https://repat.taitung.gov.tw/article/216', ltcVendors:'https://ttshbltc.ttshb.gov.tw/article/detail/unit',
 buy:'https://buy.taitung-at.org/#find', disTable:'https://law.moj.gov.tw/LawClass/LawGetFile.ashx?FileId=0000326887&lan=C',
 crossTable:'https://www.mohw.gov.tw/dl-101150-4a11b900-418b-4d24-9689-da22b6d58b0d.html'
};
const rows={
 wheelchair:{check:'先分清本體款別與移位、仰躺、傾倒等附加功能。',ltc:'部分手動輪椅（如 B 款）與適用的附加功能可購置或租賃；其他款別另查。',short:'中心公告列有輕量化量產型手動輪椅及含附加功能的手動輪椅。'},
 power:{first:'dis',noCenter:'臺東縣輔具資源中心公告的租借品項沒有電動輪椅；想用長照 EC11 租賃，請問個管員或長照特約廠商，不要打給中心借電動輪椅。',check:'想買電動輪椅，先問身障購置補助及評估；不要用長照 EC11 的租賃規定判斷能不能買。',dis:'身障購置：本體分基礎型（14）及進階型（15），配件（16–21）另核實際配置與核定。',ltc:'長照 EC11 限租賃，不補助購買。想確認個案能否使用此給付，請問長照個管員或 1966。'},
 walker:{check:'先分清拐杖、助行器、帶輪助步車與購物車；有輪不等於是助行器。',ltc:'部分步行輔具可申請購置；帶輪型助步車（EB04）可租可購。',short:'中心公告列有助行器、助步車、單手拐杖、四腳拐及腋下拐。'},
 bath:{check:'先分洗澡、如廁或兩用。有輪不等於兩用，也不等於符合身障附輪項次。',ltc:'一般便盆椅／沐浴椅依品項對照購置；智慧沐浴排泄類另看長照規定。',dis:'有輪款要另核輪鎖、骨盆帶等配備，不能只看照片或看有輪就認定。',short:'中心公告列的是浴廁兩用椅，不是所有浴廁椅或附輪款。'},
 transfer:{check:'先說要從哪裡移到哪裡、本人能否出力。移位板、滑墊和移位機用途不同。',ltc:'一般移位板、腰帶、滑墊等依各品項對照購置，不是移位機的租賃項目。',short:'中心庫存公告列有移位腰帶、滑墊及滑板；型號、尺寸與實際庫存先問中心。'},
 hoist:{check:'買或租移位機前先問評估；換吊帶請提供主機型號、接頭、吊帶料號及尺寸。',ltc:'ED07 移位機依核定可租可購；ED08 吊帶是不同項目，不套用主機的租賃規定。',short:'中心公告有列移位機，但沒有說明能不能另外租吊帶、是哪一台機型，或哪些吊帶可以搭配。'},
 smart:{first:'ltc',check:'要離床提醒、求救或追蹤定位？先問通知誰、是否要網路，以及自己的鄉鎮能否裝設。',ltc:'智慧租賃依長照碼別與特約服務確認。有些資料另有購置碼；請看同型號的給付方式，別一律當租賃。',dis:'不能把長照智慧租賃碼或政府產品登錄當成身障補助；有身障需求請帶功能和型號問中心。'},
 bed:{first:'short',check:'出院要用，先問使用日期和送裝；床架、升降功能與床墊分開。',ltc:'照顧床及適用的附加功能依核定可租可購；床墊要另外評估，不會因為床核定就一起算。',short:'中心公告列電動病床，不含床墊與枕頭；即使有此類服務，也可能沒有庫存。'},
 mattress:{check:'已有床架？先確認床面尺寸、幫浦及使用需求。氣墊床不等於電動病床。',ltc:'氣墊床 A／B 款依規格與核定可租可購；不是所有減壓床墊皆符合。',short:'中心公告列氣墊床；先問可用尺寸、幫浦與庫存。'},
 cushion:{check:'先量輪椅可用座寬和座深；材質、氣囊數或「減壓」字樣不能代替評估。',ltc:'輪椅坐墊依各款項目對照購置，不套用輪椅或氣墊床租賃。'},
 scooter:{first:'dis',noCenter:'臺東縣輔具資源中心公告的租借品項沒有電動代步車；長照 EC12 租賃請問個管員或長照特約廠商。',check:'想買有把手的外出代步車，先問身障購置；搖桿操控的電動輪椅是另一類。',dis:'身障購置另查電動代步車項次 30；不要用電動輪椅 14／15 或長照規定代替。',ltc:'長照 EC12 限租賃，不補助購買。想確認個案能否使用此給付，請問長照個管員或 1966。'}
};
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const a=(href,label)=>'<a class="line-link" href="'+esc(href)+'">'+esc(label)+'</a>';
const links=(...items)=>'<div class="actions service-actions">'+items.map(([href,label])=>a(href,label)).join('')+'</div>';
function details(title,body,extra){return '<details><summary>'+esc(title)+'</summary><p>'+esc(body)+'</p>'+extra+'</details>';}
function markup(k,scope='category',context=''){
 const base=rows[k];if(!base)return '';
 if(context==='shopping')return '<div class="service-routes" data-service-category="walker"><p>這是散步購物車，不列為助行器或助步車的補助對照。</p>'+links(['dm.html?cat=walker','回拐杖與助步類查其他型號'],['tel:089232263','想找步行輔具？撥 089-232263 問臺東輔具中心'])+'</div>';
 const r={...base};
 if(context==='sling'){
  r.check='只換吊帶？先提供主機型號、接頭、吊帶料號和尺寸，不要用移位機租賃代替。';
  r.ltc='長照吊帶 ED08 與移位機 ED07 是不同項目；請問能否依個人照顧計畫核定。';
 }
 if(k==='smart'&&context==='purchase'){
  r.check='LTCAT 明細列限購置；不要從智慧租賃名單找本款。請帶完整型號和登錄碼問個管員。';
  r.ltc='本款不列作租賃。先核對長照碼別、臺東購置管道及個人核定，再決定要不要買。';
 }
 if(k==='smart'&&context==='rent'){
  r.ltc='LTCAT 列租賃；目前沒有臺東同型號、特約單位及備查租金的逐款證據。請帶完整型號與登錄碼問個管員或 1966。';
 }
 if(k==='smart'&&context==='reference'){
  r.check='這是一般產品資料，未核對此款的補助或地方供應。請先帶需求和型號問中心。';
  r.ltc='未核對這款有長照租賃或購置登錄；不要當成已列入智慧科技長照項目。';
 }
 const power=k==='power'||k==='scooter';
 // Only link a documented short-term service from an applicable category.
 // Product and compare views never imply that the center lends the displayed models.
 // A filtered list keeps the center route visible (families often filter first), with a note that the filtered models are not the center's items.
 const showCenter=!!r.short&&(scope==='category'||scope==='legacy-category')&&context!=='sling';
 const filteredNote=context==='filtered'?'上面篩選出的型號是產品型錄，不是中心的出租品項。':'';

 const dis=details('身障補助：'+(power?'想申請補助購置':'查身障補助'),r.dis||'有身障證明、想問輔具補助，先確認適用項次與是否需評估，依核定再購置。',links([urls.dis,'看臺東身障補助申請'],['tel:089232263','打給臺東輔具中心 089-232263']));
 const ltc=details('長照：'+(power?'查給付規定':'依照顧計畫問給付'),r.ltc,links(['tel:1966','撥 1966 問長照'],[urls.ltc,'看衛福部長照給付']));
 const center=showCenter?details('短期急用：查中心公告品項',r.short+' 公告不代表有指定型號，也不代表現在有庫存。'+filteredNote+'租借條件與辦理方式以中心頁為準。',links([urls.inventory,'查中心公告庫存'],[urls.center,'看中心租借條件'],['tel:089232263','打給臺東輔具中心 089-232263'])):'';
 const noCenter=r.noCenter&&scope!=='compare'?'<p class="callout">'+esc(r.noCenter)+'</p>':'';
 const confirmed=details('已核定：找對的合約或特約廠商','拿到核定函後，帶核定文件上的方案、品項與型號問承辦或廠商。臺東輔具中心的「輔具安心買」把身障與長照的代償墊付合約廠商（廠商先幫你墊補助款，你只付自付額）整理在同一處，可依類別查；以縣府公告名冊為準。品牌經銷、身障合約與長照特約不同；名單不代表現貨。',links([urls.buy,'查可先墊補助款的合約廠商（輔具安心買）'],[urls.vendors,'看縣府身障生活輔具合約廠商公告'],[urls.ltcVendors,'看縣府長照特約名冊']));
 const head=scope.startsWith('legacy')?'':'<h2 id="category-next" tabindex="-1">在臺東怎麼辦？</h2>';
 const first=r.first==='short'&&showCenter?a(urls.inventory,'出院前急用：先查中心公告庫存') : context==='reference'?a('tel:089232263','撥 089-232263 問臺東輔具中心'):context==='purchase'?a('tel:1966','先問 1966 或個管員能否辦理購置'):r.first==='dis'?a(urls.dis,'想買：先查臺東身障補助') : r.first==='ltc'?a('tel:1966','想用長照：先撥 1966 或問個管員'):a('tel:089232263','不確定：撥 089-232263 問臺東輔具中心');
 return '<div class="service-routes" data-service-category="'+k+'">'+head+'<p>'+esc(r.check)+'</p>'+noCenter+'<div class="actions service-actions">'+first+(!r.first?'<a class="line-link" href="'+urls.dis+'">查臺東身障補助</a><a class="line-link" href="tel:1966">撥 1966 問長照</a>':'')+'</div>'+
 (r.first==='short'?center+dis+ltc:r.first==='ltc'?ltc+dis+center:dis+ltc+center)+confirmed+
 '<p class="muted service-note">兩套制度可以分開查；若兩邊都符合，先問承辦選哪一種，不要把同一輔具當成可重複領。型號或服務項目列出，不代表個人已核定。</p></div>';
}
root.AT_SERVICE_ROUTES={rows,urls,markup};
})(window);
