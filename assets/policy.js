/* Shared policy and family-facing safety copy. Verified 2026-12-09.
   No automatic eligibility, reimbursement or clinical suitability calculation. */
(function(){
  var sources={
    ltc:'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0070059',
    groups:'https://law.moj.gov.tw/LawClass/LawGetFile.ashx?FileId=0000398330&lan=C',
    copay:'https://law.moj.gov.tw/LawClass/LawGetFile.ashx?FileId=0000398333&lan=C',
    smart:'https://law.moj.gov.tw/LawClass/LawGetFile.ashx?FileId=0000398332&lan=C',
    disability:'https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=D0050060',
    taitung:'https://ttshbltc.ttshb.gov.tw/article/detail/JAQ9WMZKWX'
  };
  var checks={
    wheelchair:['請評估坐姿、皮膚與減壓需求；有傾倒或仰躺功能，也不代表一定適合。','量門寬、座寬與轉位空間，確認誰操作及煞車、腳踏板操作。'],
    scooter:['請評估上下車、視覺、反應與操控能力，不只看能否走路。','核對路面、坡道、轉彎及停車充電空間，先在適當場地試用。'],
    cushion:['請由專業人員評估皮膚、坐姿與壓傷風險；材質不代表治療效果。','核對尺寸、調整及保養方式，並確認仍需哪些姿勢變換與皮膚觀察。'],
    mattress:['請評估皮膚與翻身需求；氣墊床不取代照護或保證不會壓傷。','核對床架、體重範圍、電源／停電備援及警報處理。'],
    bed:['量門寬、床邊操作與轉位空間，確認地板承載及電源。','請評估床高、床墊與護欄搭配及夾困風險；低床或護欄不保證防跌。'],
    hoist:['請先評估承重、軀幹控制、配合能力及照顧者操作；不可只憑「能微承重」選站立式。','確認吊帶尺寸與主機相容、承重上限、移動空間，接受實際操作訓練。'],
    transfer:['先評估坐姿／承重能力、目的位置高度及照顧者能力；不能只憑下肢無力決定人力抱移。','請專業人員確認方法、所需人數及配件；不熟悉前不要自行搬抱或背負。'],
    walker:['請評估平衡、上肢控制、煞車操作與步態支撐需求。','核對身高、尺寸、路面及配件；訓練器與一般助步車不能只靠外型互換。'],
    bath:['先確認能否穩定坐著、如何上下椅及誰協助；坐不穩時先找專業人員評估。','量浴廁門寬、轉位空間與地面，核對止滑、煞車、扶手及必要支撐的完整配置。'],
    smart:['確認誰接收提醒、誰能到場回應，並演練斷電或斷網時的備援。','登錄功能不保證安全或療效；先確認使用限制、費用、維修與個資處理。']
  };
  function link(url,text){return '<a href="'+url+'">'+text+' ↗</a>';}
  var copayText='長照第一／第二／第三類，核定範圍內E、F碼部分負擔為0%／10%／30%。超額、未給付項目等仍可能自費；不是保證實際不用付錢。';
  function panel(){
    return '<summary>補助怎麼看？先分清長照、身障與自費</summary><div class="policy-content">'
    +'<p><b>不確定走哪種制度也可以先問。</b>本頁不判定個人資格，不把產品登錄當成補助核定。<a class="btn-inline" href="tel:1966">撥1966問長照</a> <a class="btn-inline" href="tel:089232263">撥 089-232263 問臺東輔具中心</a></p>'
    +'<h3>長照：先看核定的第一／第二／第三類</h3><p>長照須先由照管單位評估資格、失能程度與照顧計畫；有長者身分或身障證明，不代表自動取得輔具給付。</p>'
    +'<ul><li>第一類：含列冊低收入戶、中低收入戶，以及符合老人生活津貼辦法第5條第1項第1款資格者。</li><li>第二類：不屬第一類，符合老人生活津貼辦法第5條第1項第2款或身障生活補助資格者。</li><li>第三類：前兩類以外者。身分請由照管單位確認，不能直接套用身障收入分類。</li></ul>'
    +'<p>'+copayText+'</p><p>'+link(sources.ltc,'長照辦法第14、15條')+'；'+link(sources.copay,'附表五部分負擔')+'</p>'
    +'<h3>4萬／6萬元是三年制度額度，不是售價或每人可領現金</h3>'
    +'<ul><li>第一組：三年給付額度40,000元，適用附表四輔具及居家無障礙項目。</li><li>第二組：三年給付額度60,000元，限定EA01、EB01–EB03、FA08–FA44、EI01–EI05；其中居家無障礙三年以20,000元為限。<b>ED07移位機及EB04助步車不在第二組。</b></li><li>依資格與照顧計畫擇一申請。2026年6月30日以前已獲第一組給付者，須自該照顧計畫核定日起滿三年，始能申請第二組；不是隨時可改選或加領。</li></ul>'
    +'<p>制度額度、單項價格上限、已用額度及自付金額是不同概念。月租、耗材、裝設、網路訂閱與服務內容，須向地方特約單位核對。'+link(sources.groups,'附表二組別與額度')+'；'+link(sources.taitung,'臺東官方作業資訊')+'</p>'
    +'<h3>身障：另依身障證明、項目條件與核定辦理</h3>'
    +'<p>一般規則是按該項<b>最高補助金額</b>：低收入戶100%、中低收入戶75%、一般戶50%；指定項目有例外。這不是售價固定折扣，也不是個人必定可領的金額。原則每人每二年度補助四項，同項於使用年限內不得重複；特殊急迫需求可詢問專案申請，並非自動核准。'+link(sources.disability,'身障辦法第3、7、8條')+'</p>'
    +'<h3>申請前先確認，避免重複或先買後補</h3>'
    +'<p>長照與身障是不同制度；同一輔具項目尚未達最低使用年限，不得再依長照規定重複申請。不同項目仍要逐項核定，不是兩種制度永遠只能選一種。身障補助須先經縣市核定再買；免附評估報告不等於免申請、免核定。長照則依核定照顧計畫與項目規定安排購置或租賃。</p>'
    +'<p class="sub">政策核對：2026-12-09。'+link(sources.ltc,'長照辦法第10、12、20條')+'；'+link(sources.disability,'身障辦法第16條')+'。實際以現行規定、所在地主管機關與核定內容為準。</p></div>';
  }
  window.AT_POLICY={sources:sources,checkedAt:'2026-12-09',checks:checks,copayText:copayText,panel:panel,link:link,
    inquiryFooter:'這是詢問清單，不是處方、報價或補助核定。先確認適用性、購置／租賃及核定程序；租賃品請確認月租、服務、耗材及退租。長照1966；臺東輔具中心089-232263。'};
})();
