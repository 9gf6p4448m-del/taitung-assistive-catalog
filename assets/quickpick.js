(function(){
  // Presentation only: match stable catalog keys; never rewrite product records.
  var labels={
    wheelchair:{
      '手動輪椅':['手動輪椅','以手推圈或由照顧者推行的輪椅。'],
      '電動輪椅':['電動輪椅','以電力驅動，控制方式依型號確認。']
    },
    scooter:{
      '大型四輪代步車':['大型四輪','資料名稱標為大型四輪的款式。'],
      '中型／摺疊代步車':['中型／摺疊','資料標為中型或摺疊款；不代表每款都可摺。'],
      '其他／未標示車身尺寸':['其他／尺寸未分類','未分入中型或大型，請逐款核對尺寸。']
    },
    cushion:{
      '輪椅座墊 B 款（連通管氣囊・橡膠）':['連通管氣囊','既有資料分為B款；氣囊相互連通的設計。'],
      '輪椅座墊 C 款（液態凝膠）':['液態凝膠','既有資料分為C款；以液態凝膠為分類。'],
      '輪椅座墊 D 款（固態凝膠）':['固態凝膠','既有資料分為D款；以固態凝膠為分類。'],
      '輪椅座墊 E 款（填充式氣囊）':['填充式氣囊','既有資料分為E款；以填充氣囊為分類。'],
      '其他／未標示款別':['其他／款別待確認','含擺位或其他坐墊，未核實上述款別。']
    },
    mattress:{
      '氣墊床 B 款（三管交替進階型）':['來源標示B款','含來源同時標示A、B的款式；不是效果排名。'],
      '氣墊床 A 款（基礎交替型）':['來源僅標示A款','依來源款別分類，實際構造仍須逐款確認。'],
      '其他／未標示款別':['來源未標A／B款','規格或給付款別待確認，不代表不能使用。']
    },
    bed:{
      '三馬達／四馬達（具整床高低升降）':['可整床升降','三／四馬達類，整張床面可調高低。'],
      '二馬達／單馬達（僅背／腿升降）':['背／腿電動調整','單／雙馬達類，未列整床高低升降。'],
      '手動搖桿照顧床':['手搖床','以手動搖桿調整，調整部位依型號確認。'],
      '其他／特殊機能床（未標馬達數）':['特殊／未分類床款','含床椅分離等設計或馬達資料未明。']
    },
    hoist:{
      '電動懸吊式移位機（落地／攜帶式）':['電動懸吊式','以電力升降搭配吊帶的落地／攜帶式設備。'],
      '軌道懸吊式移位系統':['軌道懸吊系統','搭配天軌或自立軌道的移位設備。'],
      '電動站立式移位機':['電動站立式','以電力輔助站立轉位；先確認使用限制。'],
      '人力型移位機（油壓／手動站立／起身轉位椅）':['人力型移位機','油壓、手動站立或轉位椅等人力設備。'],
      '移位機專用吊帶':['移位機專用吊帶','搭配移位機的配件，不是移位機主體。']
    },
    transfer:{
      '移位腰帶（ED01／身障 49）':['移位腰帶','腰帶式抓握輔具，操作方式須先評估。'],
      '移位板（ED02／身障 51）':['移位板','板狀移位輔具；形狀與尺寸依型號確認。'],
      '人力移位吊帶（ED03／身障 52）':['人力移位吊帶','由人力操作的帶具，不等同移位機吊帶。'],
      '移位滑墊-A款／移位滑布（ED04／身障 53）':['滑布／滑墊','既有分類的滑布、短墊與組合款。'],
      '移位滑墊-B款／躺式移位滑墊（ED05／身障 54）':['長版／躺式滑墊','長版滑墊、滑板與過床用組合。'],
      '移位轉盤（ED06／身障 50）':['移位轉盤','含站式轉盤與旋轉坐墊，兩者用途不同。']
    },
    walker:{
      '帶輪型助步車（長照 EB04／身障 46）':['帶輪助步車','含帶輪助步車與助行椅，煞車等配備依款式確認。'],
      '姿勢控制型助行器（身障 47）':['姿勢控制型','以姿勢控制及支撐配件為分類的助行器。'],
      '軀幹支撐型步態訓練器（身障 48）':['步態訓練器','含軀幹支撐結構的步態訓練設備。']
    },
    bath:{
      shower:['用途含沐浴（舊連結）','含純沐浴及兩用椅；不是全部都是純沐浴。'],
      'shower-only':['純沐浴椅','既有資料僅列沐浴用途，不含便盆用途。'],
      'commode-only':['純便盆椅','目前尚未收錄純便盆款，不代表市面上沒有。'],
      commode:['用途含便盆（舊連結）','含純便盆及兩用椅；不是全部便盆椅都可洗澡。'],
      dual:['兩用椅','可如廁，也可洗澡。']
    },
    smart:{
      transfer:['起身、換位置','目前未核實可列的EI01型號，不以一般移位機充數。'],
      mobility:['站立、步行與代步','依既有產品的支撐與移動用途分類。'],
      excretion:['排泄照顧','感測與排泄處理設備，配備與耗材依型號確認。'],
      bed:['離床、久臥提醒','床上狀態通知，提醒不等於自動照顧。'],
      'home-safety':['居家通知與求救','辨別家人接收通知或另有監控中心服務。'],
      location:['外出定位','隨身定位與通知設備，通訊及訂閱依方案確認。']
    }
  };
  function options(cat,legacy){
    var list=cat.types.slice();
    if(cat.key==='bath'){list=[{k:'shower-only'},{k:'dual'},{k:'commode-only'}];if(legacy)list=list.concat(cat.types);}
    return list.map(function(t){var x=(labels[cat.key]||{})[t.k];
      return {k:t.k,t:x?x[0]:t.t,d:x?x[1]:'既有資料分類；詳細用途請逐款確認。'};
    });
  }
  function matches(cat,p,k){
    if(!k)return true;
    if(cat.key==='bath'&&k==='shower-only')return matches(cat,p,'shower')&&!matches(cat,p,'commode');
    if(cat.key==='bath'&&k==='commode-only')return matches(cat,p,'commode')&&!matches(cat,p,'shower');
    if(cat.key==='bath'&&k==='dual')return Array.isArray(p.types)&&p.types.indexOf('shower')>=0&&p.types.indexOf('commode')>=0;
    return p.type===k||(Array.isArray(p.types)&&p.types.indexOf(k)>=0);
  }
  function note(cat){
    if(cat.key==='bath'){
      var a=cat.items.filter(function(p){return !p.govOnly;}),both=a.filter(function(p){return matches(cat,p,'dual');}).length;
      var shower=a.filter(function(p){return matches(cat,p,'shower')&&!matches(cat,p,'commode');}).length;
      var commode=a.filter(function(p){return matches(cat,p,'commode')&&!matches(cat,p,'shower');}).length;
      return '這裡的種類互不重複；目前'+shower+'款純沐浴、'+both+'款兩用'+(commode?'、'+commode+'款純便盆':'')+'，全部每款只計一次。';
    }
    if(cat.key==='smart')return '這裡依照顧用途分組，不是互斥的產品種類或EI碼別；同一產品可出現在多組，「全部」只計一次。';
    if(cat.key==='mattress')return '既有資料是依來源A／B款標示整理，不是效果或安全等級；未改推定成每款都具有相同的氣管構造。';
    if(cat.key==='cushion')return '材質與既有款別只供認識，不代表個人減壓效果、適用性或補助核定。';
    if(cat.key==='walker')return '目前收錄帶輪助步車與訓練器，尚未收錄一般無輪助行器或拐杖，不代表市面上沒有。';
    return '依產品類型分類，只供認識產品，不代表個人適用性、補助核定或臺東現貨。';
  }
  window.AT_QUICK_PICK={options:options,matches:matches,note:note,labels:labels};
})();