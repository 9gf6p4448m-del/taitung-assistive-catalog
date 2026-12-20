// 輪椅座墊設定與實查資料檔（資料來源：各品牌／販售商官網、康揚官網與衛福部社家署「輔具資源入口網」，查證日 2026-12-07）
(function () {
  var GOV_BASE = 'https://newrepat.sfaa.gov.tw/home/pavs/product/detail/';
  var BRANDS = {
    '康揚': { url: 'https://www.karma.com.tw/product_cate/position/' },
    '光星 NOVA': { url: 'https://www.novaortho.com.tw/product?category=6' },
    '必翔': { url: 'https://www.pshc.com.tw/' },
    '雃博／ROHO': { url: 'https://tw.wellell.com/zh-tw/product-categories/pressure-seating' },
    '淳碩': { url: 'https://www.medical-truesource.com/zh-hant/product/' },
    '惠生': { url: 'https://www.hueishen.com/productL.php?tId=2' },
    '新加科技': { url: 'https://www.singa.com.tw/product-category/neoprene-cushion-zh/' },
    '利遊醫療': { url: 'https://www.liyofreedom.com/products/index.php?gid=7152&sid=6549' },
    '景運塑膠': { url: 'https://www.jyplastics.com/product.html' },
    '桑瑞斯 Union': { url: 'https://www.ez66.com.tw/products?query=Union', note: '連結為政府入口網登錄販售商「樂齡網」產品頁' },
    '弘采／Comfort': { url: 'https://www.theralife.com.tw/product_cg265545.html' },
    '喬福醫療': { url: 'https://www.fuddo.com.tw/zh-TW/collections/bedsores' }
  };
  var BRAND_ORDER = [
    '康揚', '光星 NOVA', '必翔', '雃博／ROHO', '淳碩', '惠生', '新加科技',
    '利遊醫療', 'Geltron', '景運塑膠', '桑瑞斯 Union', '崴鴻', '居家企業',
    '弘采／Comfort', '喬福醫療'
  ];

  // 2 款康揚官網查證資料（官網明確標示為長照 E 款 / 身障項次 119）
  var KARMA_CUSHIONS = [
    {
      id: '康揚::Vicair 專家五 O2 氣墊座（Vicair Adjuster O2）',
      brand: '康揚',
      type: '輪椅座墊 E 款（填充式氣囊）',
      name: 'Vicair 專家五 O2 氣墊座（Vicair Adjuster O2）',
      summary: '五區間左右分區調整智慧氣囊氣墊座，免充氣、可完整機洗。',
      feats: [],
      dispFeats: [],
      optFeats: [],
      ltc: 'E款',
      ltcBand: 'E款',
      ltcAdd: '',
      ltcPos: '',
      ltcPlain: '符合「輪椅座墊 E 款（填充式氣囊氣墊座）」',
      dis: '填充式氣囊輪椅座墊（項次 119）',
      disAdd: '',
      disTags: ['E款'],
      disPlain: '符合「輪椅座墊 E 款（填充式氣囊）」',
      codeText: '長照 E款／身障：填充式氣囊輪椅座墊（項次 119）',
      url: 'https://www.karma.com.tw/featured_item/vicair-adjuster-o2/',
      site: '',
      gov: GOV_BASE + '2c90e4c76e7cc273016e7cc383e104da',
      govOnly: false,
      vend: false,
      vlabel: '',
      unk: false,
      license: '衛署醫器輸壹字第003623號',
      warranty: '智慧氣囊保固五年',
      notes: '高度 6 / 10 cm、最大承重 250 kg（康揚官網與政府資料庫皆有登錄）'
    },
    {
      id: '康揚::Vicair 專家九 O2 氣墊座（Vicair VECTOR O2）',
      brand: '康揚',
      type: '輪椅座墊 E 款（填充式氣囊）',
      name: 'Vicair 專家九 O2 氣墊座（Vicair VECTOR O2）',
      summary: '九區間前後左右獨立調整智慧氣囊氣墊座，免充氣、可完整機洗。',
      feats: [],
      dispFeats: [],
      optFeats: [],
      ltc: 'E款',
      ltcBand: 'E款',
      ltcAdd: '',
      ltcPos: '',
      ltcPlain: '符合「輪椅座墊 E 款（填充式氣囊氣墊座）」',
      dis: '填充式氣囊輪椅座墊（項次 119）',
      disAdd: '',
      disTags: ['E款'],
      disPlain: '符合「輪椅座墊 E 款（填充式氣囊）」',
      codeText: '長照 E款／身障：填充式氣囊輪椅座墊（項次 119）',
      url: 'https://www.karma.com.tw/featured_item/vicair-vector-o2/',
      site: '',
      gov: '',
      govOnly: false,
      vend: false,
      vlabel: '',
      unk: false,
      license: '衛署醫器輸壹字第003623號',
      warranty: '智慧氣囊保固五年',
      notes: '高度 6 / 10 cm、最大承重 250 kg（取自康揚官網；政府入口網未查獲登錄）'
    }
  ];

  // 35 款衛福部「輔具資源入口網」查證產品（搭配各品牌／販售商官網實查單品連結與補助標示）
  // 欄位：[brand, type, name, feats, govId, license, warranty, notes, siteUrl, grade, gradeDetail]
  var GOV_CUSHIONS = [
    ['光星 NOVA', '凝膠座墊（C／D款）', 'GeLive 凝膠適型座墊 底座子系統-座墊', ['高減壓防壓瘡', '免頻繁打氣'], '4bc1e2b4932907af01934e3db9e411e8', '衛部醫器製壹字第 009856 號', '主體保固兩年', '廠商定價 NT$ 10,000元（光星官網列有 16吋/18吋，未標示 A–G 款別）', 'https://www.novaortho.com.tw/product/162', '', ''],
    ['光星 NOVA', '其他／未標示款別', 'Spex Standard 標準廓形 底座子系統-座墊', ['擺位／適形支撐'], '4bc1e2b4932907af01934e257c460ed6', '衛部醫器輸壹字第023228號', '主體保固兩年', '廠商定價 NT$ 15,800～20,800元(一個)（官網僅標行動等級，未標 A–G 款別）', 'https://www.novaortho.com.tw/product/48', '', ''],
    ['光星 NOVA', '其他／未標示款別', 'Spex High 加深廓形 底座子系統-座墊', ['擺位／適形支撐'], '4bc1e2b4932907af01934e30bc1910d6', '衛部醫器輸壹字第023228號', '主體保固兩年', '廠商定價 NT$ 16,400～22,300元（官網僅標行動等級，未標 A–G 款別）', 'https://www.novaortho.com.tw/product/81', '', ''],
    ['光星 NOVA', '其他／未標示款別', 'Spex SuperHigh 超加深廓形 底座子系統-座墊', ['擺位／適形支撐'], '4bc1e2b4932907af01934e33d1de118e', '衛部醫器輸壹字第023228號', '主體保固兩年', '廠商定價 NT$ 21,600～25,600元（官網僅標行動等級，未標 A–G 款別）', 'https://www.novaortho.com.tw/product/82', '', ''],
    ['光星 NOVA', '其他／未標示款別', 'Spex Flex 廓形 底座子系統-座墊', ['擺位／適形支撐'], '4bc1e2b4932907af01934e34b1ff11af', '衛部醫器輸壹字第023228號', '主體保固兩年', '廠商定價 NT$ 31,200～35,400元（官網僅標行動等級，未標 A–G 款別）', 'https://www.novaortho.com.tw/product/115', '', ''],
    ['必翔', '其他／未標示款別', '減壓坐墊', ['高減壓防壓瘡'], '2c90e4c76e7cc273016e7cc3b9280f0b', '衛署醫器製壹字第004386號', '無標示', '製造商：佳新醫療復健器材；廠商定價 NT$ 1,680元', '', '', ''],
    ['雃博／ROHO', '連通管氣囊型（A／B款）', 'ROHO浮動氣墊座-QS四邊可調型系列(型號：QS89C)4', ['高減壓防壓瘡', '可分區調整'], '2c90e4c76e7cc273016e7cc3b9b810d4', '衛署醫器輸壹字第005840號', '3年', '廠商定價 NT$ 18,000元（雃博官網 FAQ 標示長照 B 款／身障連通管氣囊分區型）', 'https://tw.wellell.com/zh-tw/products/ROHO_Quadtroselect', 'B款', '雃博官網 FAQ 標示：長照輪椅座墊 B 款／身障連通管氣囊輪椅座墊（分區型）'],
    ['雃博／ROHO', '連通管氣囊型（A／B款）', 'ROHO浮動氣墊座-QS四邊可調型系列(型號：QS99C)4', ['高減壓防壓瘡', '可分區調整'], '2c90e4c76e7cc273016e7cc3b9d11122', '衛署醫器輸壹字第005840號', '3年', '廠商定價 NT$ 18,000元（雃博官網 FAQ 標示長照 B 款／身障連通管氣囊分區型）', 'https://tw.wellell.com/zh-tw/products/ROHO_Quadtroselect', 'B款', '雃博官網 FAQ 標示：長照輪椅座墊 B 款／身障連通管氣囊輪椅座墊（分區型）'],
    ['雃博／ROHO', '連通管氣囊型（A／B款）', 'ROHO浮動氣墊座-QS四邊可調型系列(型號：QS89MPC)', ['高減壓防壓瘡', '可分區調整'], '2c90e4c76e7cc273016e7cc3b9d01121', '衛署醫器輸壹字第005840號', '3年', '廠商定價 NT$ 15,000元（雃博官網 FAQ 標示長照 B 款／身障連通管氣囊分區型）', 'https://tw.wellell.com/zh-tw/products/ROHO_Quadtroselect', 'B款', '雃博官網 FAQ 標示：長照輪椅座墊 B 款／身障連通管氣囊輪椅座墊（分區型）'],
    ['雃博／ROHO', '連通管氣囊型（A／B款）', 'ROHO浮動氣墊座-QS四邊可調型系列(編號：QS99MPC)3', ['高減壓防壓瘡', '可分區調整'], '2c90e4c76e7cc273016e7cc3b9d01120', '衛署醫器輸壹字第005840號', '3年', '廠商定價 NT$ 15,000元（雃博官網 FAQ 標示長照 B 款／身障連通管氣囊分區型）', 'https://tw.wellell.com/zh-tw/products/ROHO_Quadtroselect', 'B款', '雃博官網 FAQ 標示：長照輪椅座墊 B 款／身障連通管氣囊輪椅座墊（分區型）'],
    ['雃博／ROHO', '連通管氣囊型（A／B款）', 'ROHO浮動氣墊座-QS四邊可調型系列(型號：QS89LPC)2', ['高減壓防壓瘡', '可分區調整'], '2c90e4c76e7cc273016e7cc3b9d0111f', '衛署醫器輸壹字第005840號', '3年', '廠商定價 NT$ 13,000元（雃博官網 FAQ 標示長照 B 款／身障連通管氣囊分區型）', 'https://tw.wellell.com/zh-tw/products/ROHO_Quadtroselect', 'B款', '雃博官網 FAQ 標示：長照輪椅座墊 B 款／身障連通管氣囊輪椅座墊（分區型）'],
    ['雃博／ROHO', '連通管氣囊型（A／B款）', 'ROHO浮動氣墊座-QS四邊可調型系列(型號：QS99LPC)2', ['高減壓防壓瘡', '可分區調整'], '2c90e4c76e7cc273016e7cc3b9cf111e', '衛署醫器輸壹字第005840號', '3年', '廠商定價 NT$ 13,000元（雃博官網 FAQ 標示長照 B 款／身障連通管氣囊分區型）', 'https://tw.wellell.com/zh-tw/products/ROHO_Quadtroselect', 'B款', '雃博官網 FAQ 標示：長照輪椅座墊 B 款／身障連通管氣囊輪椅座墊（分區型）'],
    ['淳碩', '連通管氣囊型（A／B款）', '淳碩 AR55/AR85 橡膠分區型氣囊氣墊座（TS-AR55 / TS-AR85）', ['高減壓防壓瘡', '可分區調整'], '4bc1e2b49ff927f601a07a0766ea690c', '衛部醫器製壹字第006666號', '長照兩年；身障三年', '氯平橡膠 64/72 顆氣囊、兩區/四區分區；AR55 NT$13,000 / AR85 NT$14,000', 'https://www.medical-truesource.com/zh-hant/product/ts-ar55-ar85-%e6%a9%a1%e8%86%a0%e6%b0%a3%e5%9b%8a%e6%b0%a3%e5%a2%8a%e5%ba%a7-%e5%88%86%e5%8d%80%e5%9e%8b/', 'B款', '淳碩官網補助表標示：長照 B 款／身障氣囊橡膠分區型'],
    ['淳碩', '連通管氣囊型（A／B款）', '淳碩TS-R55 橡膠氣囊氣墊座', ['高減壓防壓瘡'], '4bc1e2b49ff927f601a07a03cafb689b', '衛部醫器製壹字第006666號', '長照兩年；身障三年', '定價 NT$ 11,000元；氯平橡膠單區 64/72 顆氣囊、高 5.5cm、載重 130kg', 'https://www.medical-truesource.com/zh-hant/product/ts-r55%e6%a9%a1%e8%86%a0%e6%b0%a3%e5%9b%8a%e6%b0%a3%e5%a2%8a%e5%ba%a7-%e5%9f%ba%e7%a4%8e%e5%9e%8b/', 'B款', '淳碩官網補助表標示：長照 B 款／身障氣囊橡膠基礎型'],
    ['淳碩', '凝膠座墊（C／D款）', '淳碩TS-SC08 固態凝膠輪椅座墊', ['高減壓防壓瘡', '免頻繁打氣'], '4bc1e2b49ff927f601a079fd320167a0', '衛部醫器製壹字第006666號', '三年', '定價 NT$ 11,000元；固態凝膠＋高密度 PU 泡棉底座、載重 130kg', 'https://www.medical-truesource.com/zh-hant/product/ts-sc08-%e5%9b%ba%e6%85%8b%e5%87%9d%e8%86%a0%e8%bc%aa%e6%a4%85%e5%ba%a7%e5%a2%8a/', 'D款', '淳碩官網補助表標示：輪椅座墊 D 款（固態凝膠）'],
    ['淳碩', '凝膠座墊（C／D款）', '淳碩TS-LC07系列液態凝膠坐墊', ['高減壓防壓瘡', '免頻繁打氣'], '2c90e4c774fd462e01751b5619ae5f90', '衛部醫器製壹字第006666號', '二年', '定價 NT$ 12,000元；液態凝膠搭配臀型泡棉底座、高 7cm', 'https://www.medical-truesource.com/zh-hant/product/ts-lc07-%e6%b6%b2%e6%85%8b%e5%87%9d%e8%86%a0%e5%ba%a7%e5%a2%8a/', 'C款', '淳碩官網標示：適用輪椅座墊 C 款補助'],
    ['淳碩', '連通管氣囊型（A／B款）', '淳碩TS-R06系列 橡膠氣囊氣墊座（6公分）', ['高減壓防壓瘡', '可分區調整'], '2c90e4c76e7cc273016e7cc3ba8c1385', '部醫器輸壹字第014760號', '氣囊本體 長照2年；身障3年', '定價 NT$ 11,000元；氯平橡膠兩區獨立氣室、高 6cm、載重 130kg', 'https://www.medical-truesource.com/zh-hant/product/ts-r06-r10-%e6%a9%a1%e8%86%a0%e6%b0%a3%e5%9b%8a%e6%b0%a3%e5%a2%8a%e5%ba%a7%e5%9f%ba%e7%a4%8e%e5%9e%8b/', 'B款', '淳碩官網標示：適用輪椅座墊 B 款補助'],
    ['淳碩', '連通管氣囊型（A／B款）', 'TS-R10系列 橡膠氣囊氣墊座(10公分)', ['高減壓防壓瘡', '可分區調整'], '2c90e4c76e7cc273016e7cc3ba8c1384', '衛部醫器輸壹字第014760號', '氣囊本體 長照2年；身障3年', '定價 NT$ 15,000元；氯平橡膠兩區獨立氣室、高 10cm、載重 130kg', 'https://www.medical-truesource.com/zh-hant/product/ts-r06-r10-%e6%a9%a1%e8%86%a0%e6%b0%a3%e5%9b%8a%e6%b0%a3%e5%a2%8a%e5%ba%a7%e5%9f%ba%e7%a4%8e%e5%9e%8b/', 'B款', '淳碩官網標示：適用輪椅座墊 B 款補助'],
    ['淳碩', '連通管氣囊型（A／B款）', '【True Air】減壓浮動座墊【L1AS4009BLU】', ['高減壓防壓瘡'], '4bc1e2b47db7a8ca017ddaa3ddbc0c6a', '衛部醫器輸壹字第014760號', '無標示', '製造商：淳碩科技／販售商：樂齡生活（TS-R06 座高 6cm）；廠商定價 NT$ 10,000元', 'https://www.ez66.com.tw/products/l1as4009blu', 'B款', '販售商樂齡網標示：長照輪椅座墊 B 款（連通管型氣囊・橡膠材質）'],
    ['惠生', '凝膠座墊（C／D款）', '【惠生】固態凝膠座墊HS-005【L2AS4010BLU】', ['高減壓防壓瘡', '免頻繁打氣'], '4bc1e2b48068acbc01816b34e7bf44a1', '衛署醫器製壹字第001400號', '無標示', '廠商定價 NT$ 8,000元（惠生官網 HS-005 頁面未標款別；販售商樂齡網標示 D 款）', 'https://www.hueishen.com/productDetail.php?pId=48', 'D款', '販售商樂齡網標示：長照／身障輪椅座墊 D 款（固態凝膠）'],
    ['惠生', '凝膠座墊（C／D款）', '【惠生】HS-018-3 液態凝膠座墊【L2AS4013】', ['高減壓防壓瘡', '免頻繁打氣'], '4bc1e2b48068acbc018166bc49176b49', '衛署醫器製壹字第001400號', '無標示', '廠商定價 NT$ 11,000元', 'https://www.hueishen.com/productDetail.php?pId=215', 'C款', '惠生官網標示：輪椅座墊 C 款'],
    ['惠生', '連通管氣囊型（A／B款）', '【惠生】浮動座墊【L2AS4005DBU0000】', ['高減壓防壓瘡'], '4bc1e2b47e28de71017e8a25ec906158', '衛署醫器製壹字第001400號', '請參見產品包裝上標示', '廠商定價 NT$ 10,000元（對應惠生官網 HS-011 浮動座墊）', 'https://www.hueishen.com/productDetail.php?pId=172', 'B款', '惠生官網標示：輪椅座墊 B 款'],
    ['新加科技', '連通管氣囊型（A／B款）', '新加浮動坐墊-方圓氣墊座', ['高減壓防壓瘡'], '2c90e4c76e7cc273016e7cc3ba0d11f5', '衛署醫器製壹字第001556號', '無標示', '售價請洽販售商報價（新加官網僅列 MAI 系列，未標示 A–G 款別）', '', '', ''],
    ['新加科技', '連通管氣囊型（A／B款）', '新加浮動坐墊-微風氣墊座(Breeze)-4英吋', ['高減壓防壓瘡'], '2c90e4c76e7cc273016e7cc3ba0d11f4', '衛署醫器製壹字第001556號', '保固2年', '廠商定價 NT$ 13,000~15,000元（新加官網僅列 MAI 系列，未標示 A–G 款別）', '', '', ''],
    ['利遊醫療', '凝膠座墊（C／D款）', '輪椅座墊-固態凝膠座墊', ['高減壓防壓瘡', '免頻繁打氣'], '4bc1e2b49ff927f601a07f0dd2e535ea', '衛部醫器製壹字第008670號', '無標示', '廠商定價 NT$ 8,000元', 'https://www.liyofreedom.com/products/info.php?id=129108&title_id=', 'D款', '利遊官網標示：輪椅座墊補助 D 款（8,000 元）'],
    ['利遊醫療', '凝膠座墊（C／D款）', '輪椅座墊-液態凝膠減壓座墊', ['高減壓防壓瘡', '免頻繁打氣'], '4bc1e2b49ff927f601a07f08d4763555', '衛部醫器製壹字第008670號', '無標示', '廠商定價 NT$ 10,000元', 'https://www.liyofreedom.com/products/info.php?id=129109&title_id=', 'C款', '利遊官網標示：輪椅座墊補助 C 款（10,000 元）'],
    ['Geltron', '凝膠座墊（C／D款）', 'Geltron 3D立體防褥瘡凝膠坐墊', ['高減壓防壓瘡', '免頻繁打氣'], '2c90e4c76e7cc273016e7cc3bb3f159c', '衛部醫器輸壹字第017509號', 'Geltron 凝膠部分保固兩年，泡綿與布套一年', '廠商定價 NT$ 5,980元（販售商：鑫承國際；代理官網未列單品資料）', '', '', ''],
    ['Geltron', '凝膠座墊（C／D款）', 'Geltron 雙重舒壓防褥瘡凝膠坐墊', ['高減壓防壓瘡', '免頻繁打氣'], '2c90e4c76e7cc273016e7cc3bb4215a4', '衛部醫器輸壹字第017509號', 'Geltron 凝膠部分保固兩年，泡綿與布套一年', '廠商定價 NT$ 8,250元（販售商：鑫承國際；代理官網未列單品資料）', '', '', ''],
    ['景運塑膠', '其他／未標示款別', '流體減壓座墊-雙氣室系列', ['高減壓防壓瘡', '可分區調整'], '2c90e4c76e7cc273016e7cc385de0bb4', '衛部醫器製壹字第005397號', '無標示', '製造商：景運塑膠（官網未標示 A–G 款別）', '', '', ''],
    ['景運塑膠', '其他／未標示款別', '流體減壓座墊-單氣室', ['高減壓防壓瘡'], '2c90e4c76e7cc273016e7cc385dd0bb3', '衛部醫器製壹字第005397號', '無標示', '製造商：景運塑膠（官網未標示 A–G 款別）', '', '', ''],
    ['桑瑞斯 Union', '凝膠座墊（C／D款）', '【Union】記憶凝膠坐墊- "桑瑞斯" 浮動坐墊 (未滅菌)【L2AS4017】', ['高減壓防壓瘡', '免頻繁打氣'], '4bc1e2b490b5196d0190dea76c3141f6', '衛部醫器輸壹字第021938號', '本體保固一年', '廠商定價 NT$ 17,000元（販售商：樂齡生活）', 'https://www.ez66.com.tw/products/l2as4017', 'C款', '販售商樂齡網標示：長照輪椅座墊 C 款（液態凝膠座墊）'],
    ['崴鴻', '連通管氣囊型（A／B款）', '“崴鴻”浮動坐墊(未滅菌)', ['高減壓防壓瘡'], '4bc1e2b496f1be98019733cb48361f00', '衛部醫器陸輸壹字第003155號', '保固1年', '廠商定價 NT$ 8,000元（官網無座墊介紹頁）', '', '', ''],
    ['居家企業', '連通管氣囊型（A／B款）', '法製輪椅氣墊座(2"*18*16")2孔', ['高減壓防壓瘡'], '2c90e4c772d774dd01732375a08e3ed3', '衛署醫器輸壹字第004253號', '非人為問題保固二年，第二年保修', '廠商定價 NT$ 12,000~13,000元；承重 40~120kg（官網商城未見該分類）', '', '', ''],
    ['弘采／Comfort', '其他／未標示款別', 'Embrace ATI 坐墊', ['擺位／適形支撐'], '4bc1e2b483e9ae650183f9fbe92f38a4', '衛部醫器輸壹字第019137號', '無標示', 'Comfort 坐姿擺位系列（弘采官網未標示 A–G 款別）', 'https://www.theralife.com.tw/product_cg265545.html', '', ''],
    ['喬福醫療', '連通管氣囊型（A／B款）', '智慧提醒氣囊減壓坐墊', ['高減壓防壓瘡'], '4bc1e2b4848435ec018489a6822239cb', '衛部醫器製壹字第007350號', '坐墊本體二年保固', '廠商定價 NT$ 10,000元', 'https://www.fuddo.com.tw/zh-TW/products/%E6%99%BA%E6%85%A7%E6%8F%90%E9%86%92%E6%B0%A3%E5%9B%8A%E6%B8%9B%E5%A3%93%E5%9D%90%E5%A2%8A', 'B款', '喬福／福朵官網標示：符合政府 B 款輪椅坐墊補助']
  ];

  var TYPE_SUMMARY = {
    'B款': '連通管橡膠氣囊座墊（B 款），透過相通氣室高度分散臀部壓力，需定期檢查氣壓。',
    'C款': '液態凝膠減壓座墊（C 款），免頻繁打氣、包覆與散熱佳、本體較重。',
    'D款': '固態凝膠減壓座墊（D 款），免頻繁打氣、坐姿穩固且好清潔保養。',
    'E款': '填充式氣囊氣墊座（E 款），可分區調整氣囊充填量、免頻繁打氣。',
    '其他／未標示款別': '於衛福部「輔具資源入口網」或品牌官網登錄之減壓／擺位／凝膠座墊（未標示 A–G 款別）。'
  };
  var GRADE_TYPE = {
    'B款': '輪椅座墊 B 款（連通管氣囊・橡膠）',
    'C款': '輪椅座墊 C 款（液態凝膠）',
    'D款': '輪椅座墊 D 款（固態凝膠）',
    'E款': '輪椅座墊 E 款（填充式氣囊）'
  };
  var GRADE_PLAIN = {
    'B款': '符合「輪椅座墊 B 款（連通管型氣囊・橡膠材質）」',
    'C款': '符合「輪椅座墊 C 款（液態凝膠座墊）」',
    'D款': '符合「輪椅座墊 D 款（固態凝膠座墊）」',
    'E款': '符合「輪椅座墊 E 款（填充式氣囊氣墊座）」'
  };

  var items = KARMA_CUSHIONS.concat(GOV_CUSHIONS.map(function (o) {
    var grade = o[9] || '';
    var gradeDetail = o[10] || '';
    var hasGrade = !!grade;
    return {
      id: o[0] + '::' + o[2],
      brand: o[0],
      type: GRADE_TYPE[grade] || '其他／未標示款別',
      name: o[2],
      summary: TYPE_SUMMARY[grade] || TYPE_SUMMARY['其他／未標示款別'],
      feats: [],
      dispFeats: [],
      optFeats: [],
      ltc: grade,
      ltcBand: grade,
      ltcAdd: '',
      ltcPos: '',
      ltcPlain: hasGrade ? (GRADE_PLAIN[grade] + '（依官網／販售商標示，僅供參考）') : '政府資料庫與官網未標示款別，請依試坐與材質由輔具中心評估',
      dis: hasGrade ? gradeDetail : '',
      disAdd: '',
      disTags: hasGrade ? [grade] : ['未標示'],
      disPlain: hasGrade ? (GRADE_PLAIN[grade] + '（實際項次與金額由評估人員判定）') : '政府資料庫與官網未標示項次，請致電問輔具中心',
      codeText: (hasGrade ? ('官網標示 ' + grade + '／') : '') + '醫器字號：' + o[5],
      url: '',
      site: o[8] || '',
      gov: GOV_BASE + o[4],
      govOnly: false,
      vend: true,
      vlabel: gradeDetail,
      unk: !hasGrade,
      license: o[5],
      warranty: o[6],
      notes: o[7]
    };
  }));

  window.AT_CATEGORIES = window.AT_CATEGORIES || {};
  window.AT_CATEGORIES.cushion = {
    key: 'cushion',
    tabLabel: '輪椅座墊',
    groupBadge: '預防壓瘡／減壓輔具｜長照／身障（A–G 款）',
    pageTitle: '輪椅座墊怎麼選？減壓氣墊座／凝膠座墊查詢',
    heading: '輪椅座墊怎麼選？',
    subtitle: '減壓氣墊座、凝膠座墊、填充式氣囊查詢　先認識 A–G 款差異，再找輔具中心評估',
    shopCats: ['輪椅座墊'],
    supportsOldToggle: false,
    ltcHeading: '長照補助分類（輪椅座墊 A–G 款）',
    disHeading: '身障補助分類（輪椅座墊）',
    searchPlaceholder: '例如：氣囊、凝膠、ROHO、Vicair、淳碩、B款',
    emptyText: '找不到符合條件的輪椅座墊。請減少條件，或直接洽詢臺東縣輔具資源中心由治療師評估。',
    featSubNote: '不確定可以不選。部分品牌已在官網或販售頁標示 B–E 款別，其餘依政府「輔具資源入口網」整理；若需 F 款（交替充氣）或 G 款（量製取模）座墊，屬高度客製或醫療專業評估品項，請直接洽詢臺東縣輔具資源中心。',
    guideSummary: '輪椅座墊 A–G 款差在哪（含長照 EG03–09 上限與年限）？看對照表一次懂',
    guideHtml: [
      '<table class="diff-table">',
      '  <thead><tr><th>補助款別（長照碼）</th><th>長照上限／年限</th><th>類型與規格重點</th><th>適合對象參考</th></tr></thead>',
      '  <tbody>',
      '    <tr><td><b>A 款（EG03）</b></td><td>5,000 元<br><small style="color:var(--mute)">最低 2 年</small></td><td>連通管型氣囊（塑膠材質），氣囊數 &gt; 20 顆、高度 &gt; 5 公分；需定期檢查氣壓。</td><td>需基礎減壓、久坐容易不適者（入門減壓）。</td></tr>',
      '    <tr><td><b>B 款（EG04）</b></td><td>10,000 元<br><small style="color:var(--mute)">最低 2 年</small></td><td>連通管型氣囊（橡膠材質），氣囊數 &gt; 20 顆、高度 &gt; 5 公分；貼合度佳、需定時巡視充氣。</td><td>高度壓瘡風險、或曾有壓瘡史需高減壓者。</td></tr>',
      '    <tr><td><b>C 款（EG05）</b></td><td>10,000 元<br><small style="color:var(--mute)">最低 2 年</small></td><td>液態凝膠座墊（附適形泡棉底座），凝膠覆蓋 ≥ 1/2 面積、厚度 &gt; 2.5 公分；免打氣但較重。</td><td>需穩定坐姿、分散剪切力、不想頻繁檢查打氣者。</td></tr>',
      '    <tr><td><b>D 款（EG06）</b></td><td>8,000 元<br><small style="color:var(--mute)">最低 5 年</small></td><td>固態凝膠座墊（附適形泡棉底座），凝膠覆蓋 ≥ 1/2 面積、厚度 ≥ 2.5 公分；免打氣、好清潔。</td><td>中度減壓需求、日常久坐舒適支撐。</td></tr>',
      '    <tr><td><b>E 款（EG07）</b></td><td>8,000 元<br><small style="color:var(--mute)">最低 5 年</small></td><td>填充式氣囊氣墊座，高度 &gt; 5 公分，可針對不同區域調整氣囊充填量。</td><td>骨盆左右受力不均、需局部減壓或調整坐姿者。</td></tr>',
      '    <tr><td><b>F 款（EG08）</b></td><td>5,000 元<br><small style="color:var(--mute)">最低 3 年</small></td><td>交替充氣型座墊（含電動空氣幫浦定時交替充洩氣），需注意電力與管線。</td><td>重度壓瘡風險、傷口不易癒合或完全無法自行減壓者。</td></tr>',
      '    <tr><td><b>G 款（EG09）</b></td><td>10,000 元<br><small style="color:var(--mute)">最低 3 年</small></td><td>量製型座墊（客製適形），需依個別體型與姿態需求「取模」專屬客製製作。</td><td>嚴重脊柱側彎、骨盆歪斜或特殊體型無法套用現成品者。</td></tr>',
      '  </tbody>',
      '</table>',
      '<p style="margin:6px 0 0;font-size:.95rem;color:var(--mute)">※ 輪椅座墊基準表無額外附加功能項目；申請 B 款至 G 款等進階減壓座墊，多須經治療師或輔具評估人員開立評估報告書。同時具長照與身障身分時，請洽臺東縣輔具中心評估擇優申請，核定前切勿自行購買。</p>'
    ].join('\n'),
    scenarios: [
      { id: 'bgrade', t: '高度壓瘡風險、需橡膠氣囊高減壓（B 款）', d: '連通管型橡膠氣囊，高度 > 5 cm、氣囊數 > 20 顆，貼合減壓效果佳', type: '輪椅座墊 B 款（連通管氣囊・橡膠）', feats: {} },
      { id: 'cgrade', t: '免打氣且重視散熱與服貼包覆（C 款液態凝膠）', d: '液態凝膠＋適形底座，免頻繁打氣、分散剪切力', type: '輪椅座墊 C 款（液態凝膠）', feats: {} },
      { id: 'dgrade', t: '免打氣、好清潔且坐姿穩固（D 款固態凝膠）', d: '固態凝膠＋適形泡棉底座，日常保養較單純', type: '輪椅座墊 D 款（固態凝膠）', feats: {} },
      { id: 'egrade', t: '骨盆受力不均、需分區調整（E 款填充氣囊）', d: '多區間氣囊充填調整，可依左右／前後擺位（如 Vicair 專家系列）', type: '輪椅座墊 E 款（填充式氣囊）', feats: {} }
    ],
    types: [
      { k: '輪椅座墊 B 款（連通管氣囊・橡膠）', t: 'B 款：連通管氣囊（橡膠）', d: '氣囊數 > 20 顆、高 > 5 cm，高減壓防壓瘡，需定時檢查氣壓' },
      { k: '輪椅座墊 C 款（液態凝膠）', t: 'C 款：液態凝膠座墊', d: '液態凝膠＋泡棉底座，免打氣、降剪力但較重' },
      { k: '輪椅座墊 D 款（固態凝膠）', t: 'D 款：固態凝膠座墊', d: '固態凝膠＋泡棉底座，免打氣、支撐穩固好清潔' },
      { k: '輪椅座墊 E 款（填充式氣囊）', t: 'E 款：填充式氣囊座墊', d: '高 > 5 cm，可分區調整氣囊充填量、免頻繁補氣' },
      { k: '其他／未標示款別', t: '其他／未標示 A–G 款別', d: '資料庫登錄之廓形擺位、凝膠或減壓座墊（官網與資料庫未標款別）' }
    ],
    brands: BRANDS,
    brandOrder: BRAND_ORDER,
    feats: [],
    featPlain: {},
    ltcLabel: {
      'B款': 'B 款（連通管氣囊・橡膠）',
      'C款': 'C 款（液態凝膠座墊）',
      'D款': 'D 款（固態凝膠座墊）',
      'E款': 'E 款（填充式氣囊氣墊座）',
      '未標示': '政府資料庫／官網未標示'
    },
    ltcOrder: ['B款', 'C款', 'D款', 'E款', '未標示'],
    disLabel: {
      'B款': '輪椅座墊 B 款（連通管氣囊・橡膠）',
      'C款': '輪椅座墊 C 款（液態凝膠）',
      'D款': '輪椅座墊 D 款（固態凝膠）',
      'E款': '輪椅座墊 E 款（填充式氣囊）',
      '未標示': '政府資料庫／官網未標示'
    },
    disOrder: ['B款', 'C款', 'D款', 'E款', '未標示'],
    footerNote: '資料整理日期：2026-12-07。輪椅座墊資料來自各品牌／販售商官網與衛福部社會及家庭署「輔具資源入口網」（預防壓瘡輔具）；入口網為查詢與教育推廣用，非補助依據或資格認證。實際補助款別、金額與規格請以評估人員、各品牌官網及販售商為準。',
    items: items
  };
})();
