/* v63：電子型錄各頁共用首頁的「字體大小」設定（同一個 wheelchair_font_v1）。 */
(function(){
  if(typeof document==='undefined'||!document.documentElement)return;
  var KEY='wheelchair_font_v1',OK=['100%','118%','135%'];
  function load(){try{var v=JSON.parse(localStorage.getItem(KEY));return OK.indexOf(v)>=0?v:'100%';}catch(e){return '100%';}}
  function apply(sz,save){
    document.documentElement.style.fontSize=sz==='100%'?'':sz;
    var bs=document.querySelectorAll('.fbtn[data-fsize]');
    for(var i=0;i<bs.length;i++)bs[i].setAttribute('aria-pressed',bs[i].getAttribute('data-fsize')===sz?'true':'false');
    if(save){try{localStorage.setItem(KEY,JSON.stringify(sz));}catch(e){}}
  }
  apply(load(),false);
  function wire(){
    apply(load(),false);
    var bs=document.querySelectorAll('.fbtn[data-fsize]');
    for(var i=0;i<bs.length;i++)bs[i].addEventListener('click',function(){apply(this.getAttribute('data-fsize'),true);});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wire);else wire();
})();
