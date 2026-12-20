/* Shared, bounded catalog vocabulary. Routes explain topics, never personal suitability.
   Product records stay unchanged; missing types are explicit, not invented matches. */
(function(){
  var summaries={
    wheelchair:'手動與電動輪椅；先分清誰操控，再確認坐姿、尺寸、環境與移位。',
    scooter:'電動代步車；需另確認操控、路線、停放與充電條件。',
    cushion:'輪椅座墊；材料與支撐方式不同，不以疼痛或壓傷風險直接決定款式。',
    mattress:'氣墊床；與照顧床床架不同，也不能取代照護與皮膚觀察。',
    bed:'居家照顧床；區分背腿調整與整床升降，另核對護欄及空間。',
    hoist:'電動、人力、軌道移位設備與專用吊帶；先評估與試用，配件不等於主機。',
    transfer:'腰帶、移位板、人力吊帶、滑墊／滑布與轉盤；用途與所需能力不同。',
    walker:'帶輪助步車、姿勢控制型助行器與步態訓練器；不是所有助行器或拐杖的完整目錄。',
    bath:'沐浴椅、便盆椅及兩用款；先確認姿勢支撐、移位、空間與清潔。',
    smart:'已核實官方登錄的智慧設備；登錄不代表臺東可租、現貨或個人補助。'
  };
  function r(cat,type){return {cat:cat,type:type||'',summary:summaries[cat]};}
  var belt='移位腰帶（ED01／身障 49）',board='移位板（ED02／身障 51）';
  var slide='移位滑墊-A款／移位滑布（ED04／身障 53）',longSlide='移位滑墊-B款／躺式移位滑墊（ED05／身障 54）';
  var disc='移位轉盤（ED06／身障 50）',sling='人力移位吊帶（ED03／身障 52）';
  var rollator='帶輪型助步車（長照 EB04／身障 46）';
  var rules=[
    {id:'gap-pure-commode',aliases:['純便盆椅','純便盆','只要純便盆椅','只供如廁的便盆椅'],cat:'bath',routes:[],note:'本站目前未收錄純便盆椅。兩用椅可如廁，也可洗澡，不當作純便盆椅的相符結果。未收錄不代表市面上沒有。'},
    {id:'bath-shower',aliases:['坐著洗澡','坐著沐浴','洗澡坐不穩','洗澡','沐浴','洗澡椅','沐浴椅'],routes:[r('bath','shower')],note:'先看沐浴用途。坐不穩時應先評估姿勢支撐與轉位，不由搜尋結果決定哪張椅子適合。'},
    {id:'night',aliases:['晚上起床','半夜起床','夜間起床','夜間離床','晚上離床','半夜離床','起夜','離床','離床提醒','離床感應器','床感器','想知道家人有沒有起床'],routes:[r('smart','bed')],note:'顯示有離床提醒資料的產品。提醒不等於防跌，請先約定誰接收、誰能回應。'},
    {id:'remote',aliases:['不住一起','住外地','住得遠','遠距照顧','和家人不同住','家人獨自在家','緊急求救','求救按鈕','居家感測器'],routes:[r('smart','home-safety')],note:'顯示家中感測、求救或通知類型。請比較通知家人或監控中心服務，並確認誰能到場，不保證緊急事件一定被發現。'},
    {id:'commode',aliases:['如廁','便盆','便盆椅','上廁所','坐著上廁所','床邊上廁所'],routes:[r('bath','commode')],note:'先了解便盆用途，另確認轉位、空間及清潔方式。'},
    {id:'transfer',aliases:['轉移位','移轉位','轉位','移位','轉移位輔具','移位輔具','轉位輔具','床↔輪椅移位'],routes:[r('transfer'),r('hoist')],note:'以下是兩個相關類別的既有資料，不是每一款都適合床與輪椅轉移。請先分清用途，再由專業人員確認承重、坐姿與配合能力、皮膚、空間及照顧者操作，再試用。不要只憑搜尋結果選擇或自行嘗試搬抱。'},
    {id:'hoist',aliases:['抱不動家人','抱不動長輩','照顧者抱不動','想用機器協助抱起','搬抱很吃力','移位機','轉位機','轉移位機','移位升降機'],routes:[r('hoist')],note:'顯示移位機與配件類別，不直接決定機型。先評估人員、空間、身體能力及主機與吊帶相容性；不要自行嘗試搬抱。'},
    {id:'wheelchair',aliases:['輪椅','輪椅車','想找輪椅','坐輪椅出門'],routes:[r('wheelchair')],note:'先了解手動與電動輪椅的差異；搜尋結果不是個人選用建議。'},
    {id:'manual-wheelchair',aliases:['手動輪椅','出門需要人推','外出需要人推','想讓家人推著出門','由家人推著出門'],routes:[r('wheelchair','手動輪椅')],note:'先看由自己或照顧者推動的輪椅類型，再核對坐姿、尺寸及環境。'},
    {id:'electric-wheelchair',aliases:['電動輪椅','手沒力想自己出門','用搖桿控制輪椅'],routes:[r('wheelchair','電動輪椅')],note:'先了解一般電動輪椅，不代表能安全自行操控，也不等於官方智慧EI02產品。請評估操控與環境。'},
    {id:'scooter',aliases:['電動代步車','代步車','想自己騎車買菜','騎代步車買菜','外出買菜想用代步車'],routes:[r('scooter')],note:'先了解電動代步車類別，不推定能自行安全駕駛；另確認操控、路線、停放與充電。'},
    {id:'cushion',aliases:['輪椅座墊','輪椅坐墊','坐墊','座墊','減壓坐墊','減壓座墊','坐久屁股痛','久坐屁股不舒服','坐輪椅怕壓傷','坐著怕壓瘡'],routes:[r('cushion')],note:'先了解輪椅座墊。疼痛或皮膚變化需先釐清原因，不由搜尋判斷材料或款式適合，也不保證改善。'},
    {id:'mattress',aliases:['氣墊床','減壓床墊','交替式床墊','防褥瘡床墊','防壓瘡床墊','躺久怕壓傷','躺久怕壓瘡','臥床怕壓傷','躺著怕壓瘡'],routes:[r('mattress')],note:'先了解氣墊床類型，不保證預防或治療壓傷，也不能取代照護。床墊與可升降床架是不同設備。'},
    {id:'bed',aliases:['照顧床','照護床','護理床','病床','居家照顧床','照顧時想把床升高','想把床升高照顧','想調高床照顧','想調整床的高度'],routes:[r('bed')],note:'先分清整床升降與只調背腿的床型，並確認護欄、夾困風險、空間及照顧者操作，不由需求一句話決定款式。'},
    {id:'walker',aliases:['助行器','助步車','助行車','助行輔具','走路想扶著東西','走路需要扶著東西','走路需要支撐'],routes:[r('walker')],note:'本站目前收錄帶輪助步車、姿勢控制型助行器與步態訓練器。一般固定／折疊助行器及拐杖尚未完整收錄；請先評估支撐、操控與環境，不把所有款式當成同一種。'},
    {id:'rollator',aliases:['帶輪助步車','四輪助行器','四輪助步車','走一走想坐下休息','走路累想坐下休息'],routes:[r('walker',rollator)],note:'先了解有休憩座墊的帶輪助步車；仍須確認行走能力、煞車操作、坐下前鎖定與環境。'},
    {id:'gait',aliases:['步態訓練器','走路訓練器'],routes:[r('walker','軀幹支撐型步態訓練器（身障 48）')],note:'先認識步態訓練器類型；支撐、配件與訓練方式須由專業人員評估。'},
    {id:'smart',aliases:['智慧輔具','智慧科技輔具','智能輔具','智慧感測輔具'],routes:[r('smart')],note:'顯示本頁已核實的智慧設備。全國登錄不等於臺東可租、現貨或個人補助；不同功能不能互相替代。'},
    {id:'location',aliases:['定位器','GPS定位器','外出定位','擔心走失','外出怕走失'],routes:[r('smart','location')],note:'先了解定位與通知設備，確認通訊涵蓋、訂閱、攜帶、充電及誰能到場，不保證找回或即時通知。'},
    {id:'excretion',aliases:['臥床排泄','臥床排泄清潔','臥床排泄照顧','排泄處理機'],routes:[r('smart','excretion')],note:'先了解排泄處理設備，確認身體適用性、清潔、耗材與照護流程，不能只看自動化功能決定。'},
    {id:'board',aliases:['移位板','轉位板','轉移位板','移位滑板'],routes:[r('transfer',board)],note:'顯示目前分類為移位板的資料。板材、床椅高度、坐姿與操作方式需另評估，不代表每款均適用。'},
    {id:'belt',aliases:['移位腰帶','轉位腰帶'],routes:[r('transfer',belt)],note:'先了解移位腰帶；不同腰帶用途不同，不用搜尋結果判定可承重或可搬抱。'},
    {id:'slide',aliases:['移位滑布','滑布','短移位滑墊'],routes:[r('transfer',slide)],note:'先了解移位滑布／短滑墊，需確認姿勢、操作人數及使用方式。'},
    {id:'slide-all',aliases:['移位滑墊','滑墊'],routes:[r('transfer')],note:'移位滑墊有坐姿、短距與臥姿過床等不同用途；請用下方類型再區分，不表示所有移位工具都是滑墊。',restrictTypes:[slide,longSlide]},
    {id:'disc',aliases:['移位轉盤','轉位盤','轉盤'],routes:[r('transfer',disc)],note:'先了解轉位盤，需評估坐姿或站姿、承重與照顧者操作，不直接建議站立使用。'},
    {id:'manual-sling',aliases:['人力移位吊帶','搬運帶'],routes:[r('transfer',sling)],note:'人力搬運與機械懸吊吊帶用途不同，先由專業人員確認操作人數及方法。'},
    {id:'sling-ambiguous',aliases:['吊帶','移位吊帶'],routes:[r('transfer',sling),r('hoist','移位機專用吊帶')],note:'請先分清人力搬運帶或移位機專用吊帶。兩者不能直接互換，須核對主機、掛鉤及使用方式。'},
    {id:'pressure-ambiguous',aliases:['怕壓傷','怕壓瘡','減壓','壓瘡','壓傷','褥瘡'],routes:[r('cushion'),r('mattress')],note:'先分清主要是坐著還是躺著：座墊與床墊是不同類別。若已有皮膚變化或疼痛，請先尋求專業評估；不由搜尋選擇治療。'},
    {id:'air-ambiguous',aliases:['氣墊','氣囊墊'],routes:[r('cushion'),r('mattress')],note:'「氣墊」可能指輪椅座墊或床墊，請先選用途。不是所有座墊都是氣囊式，進類別後再核對材料。'},
    {id:'outdoor-ambiguous',aliases:['外出代步','出門走不遠','走不遠','出門很累'],routes:[r('walker'),r('wheelchair'),r('scooter')],note:'先分清仍想步行、需要坐姿由人推，或想操控代步設備。這些是不同路徑，不表示三種都適合，也不依一句話判定操控能力。'},
    {id:'bed-ambiguous',aliases:['床','臥床照顧'],routes:[r('bed'),r('mattress'),r('smart','bed')],note:'請分清想調整床架、了解床墊，或接收離床提醒。設備功能不同，不互相替代。'},
    {id:'night-toilet',aliases:['晚上起床上廁所','半夜上廁所','夜間上廁所'],routes:[r('smart','bed'),r('bath','commode')],note:'可先分開了解離床通知與便盆用途；通知不是防跌，便盆椅也不是直接選用建議，仍需確認轉位與環境。'},
    {id:'electric-bed',aliases:['電動床','電動病床','電動照顧床'],routes:[r('bed')],restrictTypes:['三馬達／四馬達（具整床高低升降）','二馬達／單馬達（僅背／腿升降）'],note:'顯示既有資料已分類為電動調整的床型，不含手動或馬達資訊未明款。電動調背腿不一定能整床升降，請核對功能。'},
    {id:'sensor',aliases:['感應器','感測器'],routes:[r('smart')],restrictTopics:['bed','home-safety'],note:'先分清床邊離床提醒或居家安全通知；顯示相應主題的已核實設備，不是所有感測器的完整目錄。'},
    {id:'transfer-belt',aliases:['移位帶'],routes:[r('transfer')],restrictTypes:[belt,sling],note:'移位帶可能指腰帶或人力搬運吊帶，兩者用途不同，請核對型號及操作方式，不直接用來搬抱。'},
    {id:'gap-cane',aliases:['拐杖','四腳拐','四腳拐杖','單點拐杖','單拐','助行杖'],cat:'walker',routes:[],note:'本站尚未建立拐杖的完整型號目錄，這次沒有相符產品，不代表市面沒有。助步車不是拐杖的等效替代；可帶需求與原型號詢問輔具中心。',related:[{q:'助步車',label:'另了解助步車類別（不是拐杖搜尋結果）'}]},
    {id:'gap-fixed-walker',aliases:['固定式助行器','無輪助行器','折疊助行器','折疊式助行器'],cat:'walker',routes:[],note:'本站尚未完整收錄一般固定／折疊無輪助行器的型號。未收錄不代表沒有；不能用帶輪助步車冒充相同產品。',related:[{q:'助步車',label:'另了解帶輪助步車（不同類型）'}]}
  ];
  function normalized(q){return String(q||'').normalize('NFKC').toLowerCase().replace(/[‐‑‒–—−]/g,'-').replace(/轉移位|移轉位|轉位/g,'移位').replace(/坐墊/g,'座墊').replace(/折疊/g,'摺疊').trim();}
  function phrase(q){return normalized(q).replace(/[\s，。？！?！]/g,'');}
  function compact(q){return normalized(q).replace(/[\s\-_/／.()（）]/g,'');}
  function materialize(rule){
    return Object.assign({},rule,{cat:rule.cat||(rule.routes[0]&&rule.routes[0].cat),type:rule.routes[0]?rule.routes[0].type:''});
  }
  function intent(q){
    var s=phrase(q),short=s.replace(/^(?:請問|我想了解|想了解|我想找|想找|我需要|需要|如何|怎麼協助|怎麼幫|幫|找)/,'').replace(/^(?:爸爸|媽媽|長輩|家人)(?:需要|想要|想|要)?/,'');
    var choices=[s,short,short.replace(/(?:的輔具|有什麼輔具|怎麼辦)$/,'')];
    for(var i=0;i<rules.length;i++)if(rules[i].aliases.some(function(a){return choices.indexOf(phrase(a))>=0;}))return materialize(rules[i]);
    var night=short.replace(/(?:怕跌倒|想知道)$/,'');
    var nightRule=rules.find(function(x){return x.id==='night';});
    if(night!==short&&nightRule.aliases.some(function(a){return phrase(a)===night;}))return materialize(nightRule);
    var rest=short.replace(/^(?:從|由)?床(?:上|邊)?(?:到|↔|→|移到|移至|轉到|轉移到|移位到|換到)(?:輪椅|椅子)/,'').replace(/^(?:從|由)?(?:輪椅|椅子)(?:到|↔|→|移到|移至|轉到|轉移到|移位到|換到)床(?:上|邊)?/,'');
    if(rest!==short&&/^(?:移位|轉位|轉移位|的輔具|輔具|怎麼辦|怎麼移|怎麼移位|需要幫忙|要人幫忙)?$/.test(rest))return materialize(rules.filter(function(x){return x.id==='transfer';})[0]);
    return null;
  }
  function routes(i){return i?(i.routes||[{cat:i.cat,type:i.type}]):[];}
  function text(p){return [p.name,(p.searchAliases||[]).join(' '),p.brand,p.type,(p.feats||[]).join(' '),(p.dispFeats||[]).join(' '),p.ltc,p.ltcBand,p.ltcAdd,p.ltcPos,p.dis,p.disAdd,p.vlabel,p.license,p.notes,p.summary,p.model,(p.codes||[]).join(' '),(p.verify||[]).join(' ')].join(' ');}
  function identityScore(p,q){
    var value=normalized(q),key=compact(q),name=normalized(p.name),model=normalized(p.model);
    if((p.searchAliases||[]).some(function(a){return compact(a)===key;}))return 95;
    if(!value||!key)return 0;
    if(compact(name)===key||(model&&model.split(/[/／]/).some(function(x){return compact(x)===key;})))return 100;
    var groups=String(p.name||'').match(/[（(]([^）)]+)[）)]/g)||[];
    if(groups.some(function(x){return compact(x)===key;}))return 100;
    if(/[a-z]/.test(value)&&/\d/.test(value)){
      var tokens=name.match(/[a-z0-9]+(?:[-.][a-z0-9]+)*/g)||[];
      if(tokens.some(function(x){return compact(x)===key;}))return 95;
    }
    if(compact(name).indexOf(key)>=0||(model&&compact(model).indexOf(key)>=0))return 60;
    if(compact(p.brand).indexOf(key)>=0)return 40;
    return 20;
  }
  function matches(p,cat,q,local){
    if(!String(q||'').trim())return true;
    var i=intent(q);
    if(i&&(!local||routes(i).some(function(r){return r.cat===cat.key;})))return routes(i).some(function(r){return cat.key===r.cat&&(!r.type||p.type===r.type||(p.types||[]).indexOf(r.type)>=0)&&(!i.restrictTypes||i.restrictTypes.indexOf(p.type)>=0)&&(!i.restrictTopics||i.restrictTopics.some(function(t){return (p.types||[]).indexOf(t)>=0;}));});
    if(i&&i.routes.length===0)return false;
    var value=normalized(text(p)),flat=compact(value);
    var terms=normalized(q).split(/\s+/).filter(function(t){return !!compact(t);});
    return terms.length>0&&terms.every(function(t){return value.indexOf(t)>=0||flat.indexOf(compact(t))>=0;});
  }
  window.AT_FAMILY={intent:intent,routes:routes,matches:matches,identityScore:identityScore,summaries:summaries,rules:rules};
})();
