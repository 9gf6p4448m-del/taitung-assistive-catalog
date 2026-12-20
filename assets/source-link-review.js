(function(){
  var evidence=window.AT_CATALOG_EVIDENCE, cats=window.AT_CATEGORIES;
  var dated='2026-12-11';
  // This allowlist is for URLs with product-specific destinations proven to have
  // been reused as a brand fallback. Do not infer incompatibility from a shared
  // URL alone: product-series pages, multi-model manuals and registries can be valid.
  var specific={
    'https://tw.bestcare-md.com/?product/18.html':{keep:/::PL150NE /,overview:'https://tw.bestcare-md.com/'},
    'https://www.padstaiwan.com/h/ProductDetail?key=779882251622&productId=1046':{keep:/::Liko Viking M /,overview:'https://www.padstaiwan.com/'},
    'https://fullcare-tech.tw/product_detail.php?board_sid=00001':{keep:/::全能照護 Canpower／TF-120 /,overview:'https://fullcare-tech.tw/'},
    'https://www.promedical.com.tw/page/products_v2/tw/36/78/181/417':{keep:/::拉立福站立移位機/,overview:'https://www.promedical.com.tw/page/products_v2/tw/36/78/181'},
    'https://www.novaortho.com.tw/product/109':{keep:/::STAR mini /,overview:'https://www.novaortho.com.tw/product'},
    'https://laactivite.com/products/gemino30':{keep:/::Gemino 30 傑米諾/,overview:'https://laactivite.com/'},
    'https://www.karma.com.tw/featured_item/ergo-aqua/':{keep:/::保時潔（CC-5051/,overview:'https://www.karma.com.tw/'},
    'https://www.novaortho.com.tw/product/10':{keep:/::Baja /,overview:'https://www.novaortho.com.tw/product'}
  };
  var reopened={
    'https://www.singa.com.tw/product/nuy418bf-b1/':/::NUY418BF\/B1 /,
    'https://www.singa.com.tw/product/ma1925m-m1/':/::MA1925M\/M1 /,
    'https://www.redhealthtech.com/show-1240915.html':/::睿德 Balance Walker（MW-113）/
  };
  var nonModelIds={
    'https://newrepat.sfaa.gov.tw/home/pavs/product/detail/4bc1e2b48513d36301852ee8e752559c':'歷史 TiLite 系列登錄',
    'https://www.singa.com.tw/product-category/neoprene-cushion-zh/':'品牌產品分類',
    'https://www.jyplastics.com/product.html':'品牌產品總覽',
    'https://www.novaortho.com.tw/product':'品牌產品總覽',
    'http://www.heartway.com.tw/tw/product':'品牌產品總覽',
    'https://www.chienti.com.tw/webls-zh-tw/product.html':'品牌產品總覽'
  };
  var confirmedUnavailable=[];
  function overview(l){
    return nonModelIds[l.url]||(/https?:\/\/[^/?#]+\/?$/.test(l.url)?'品牌、代理或通路首頁':
      (/總覽|(?:分類|品牌)首頁|品牌.*列表/.test(l.label||'')?'品牌／代理或產品總覽':''));
  }
  function clean(p,l){
    if(confirmedUnavailable.indexOf(l.url)>=0)return null;
    var spec=specific[l.url],again=reopened[l.url],out;
    if(again&&again.test(p.id))return Object.assign({},l,{label:'看同型號原廠產品頁',detail:'已核對本款名稱與型號；不代表現貨或補助核定',main:true,status:'readable'});
    if(spec&&!spec.keep.test(p.id))return {url:spec.overview,label:'品牌／代理總覽',detail:'非本款規格、供應或補助證明',main:false,status:'directory'};
    var title=overview(l);
    if(title){
      out=Object.assign({},l,{label:title,main:false,detail:'非本款規格、供應或補助證明'});
      if(l.status==='transport_unverified')out.detail+='；連線待確認';
      return out;
    }
    return l;
  }
  var stats={cards:0,categories:{},crossCards:0,directoryCards:0,deadCards:0,reopenedCards:0};
  function addStat(k,v){var row=stats.categories[k]||(stats.categories[k]={cards:0,crossCards:0,directoryCards:0,deadCards:0,reopenedCards:0});row[v]=(row[v]||0)+1;stats[v]++;}
  Object.keys(cats).forEach(function(k){
    var c=cats[k];
    Object.keys(c.brands||{}).forEach(function(b){
      var x=c.brands[b],spec=x&&specific[x.url];
      if(spec)x.url=spec.overview;
    });
    c.items.forEach(function(p){
      addStat(k,'cards');
      var e=evidence.get(p);if(!e)return;
      var crossed=false,demoted=false,dead=false,resolved=false;
      var next=e.links.map(function(l){
        var v=clean(p,l);if(!v){dead=true;return null;}
        if(specific[l.url]&&v.url!==l.url)crossed=true;
        if(l.status==='http_error'&&v.status==='readable')resolved=true;
        if(l.main&&!v.main&&!specific[l.url])demoted=true;
        return v;
      }).filter(Boolean);
      var seen={};
      // Keep the exact-model link if a directory replacement already exists.
      next.sort(function(a,b){return Number(b.main)-Number(a.main);});
      e.links=next.filter(function(l){var key=l.url;if(seen[key])return false;seen[key]=true;return true;});
      if(crossed)addStat(k,'crossCards');
      if(demoted)addStat(k,'directoryCards');
      if(dead)addStat(k,'deadCards');
      if(resolved){
        addStat(k,'reopenedCards');
        if(!e.links.some(function(l){return l.status==='http_error'||l.status==='transport_unverified'||l.status==='skipped_host_rate_or_access_limit';}))
          e.notes=(e.notes||[]).filter(function(n){return n.indexOf('部分來源本次未能讀取或受網站限制')!==0;});
      }
      if(crossed||demoted||dead||resolved)e.reviewCheckedAt=dated;
    });
  });
  window.AT_SOURCE_LINK_REVIEW={checkedAt:dated,clean:clean,overview:overview,specific:specific,stats:stats};
})();
