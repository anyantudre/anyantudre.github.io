/* Search, categories and tags: one filter over the posts */
(function(){
  var d=document,box=d.querySelector('.find input'),B=[].slice.call(d.querySelectorAll('.bh button')),P=d.querySelectorAll('.post'),key='';
  function plain(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
  function run(){
    var w=plain(box.value.trim()),c=0;
    P.forEach(function(p){
      var ok=(!key||p.dataset.k.split(' ').indexOf(key)>=0)&&(!w||plain(p.textContent+' '+p.dataset.words).indexOf(w)>=0);
      p.hidden=!ok;if(ok)c++;
    });
    d.querySelector('main').classList.toggle('empty',!c);
    B.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.k===key))});
  }
  function hash(){var h=decodeURIComponent(location.hash.slice(1));if(B.some(function(b){return b.dataset.k&&b.dataset.k===h})){key=h;run()}}
  B.forEach(function(b){b.addEventListener('click',function(){key=key===b.dataset.k?'':b.dataset.k;run()})});
  box.addEventListener('input',run);addEventListener('hashchange',hash);hash();
})();

/* Each drawing plays once when it comes into view */
(function(){
  var d=document,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(still||!('IntersectionObserver' in window))return;
  var busy=new WeakMap();
  function act(p){
    if(Date.now()<(busy.get(p)||0))return;
    busy.set(p,Date.now()+1500);
    p.classList.remove('arm','play');void p.offsetWidth;
    p.classList.add('play');
  }
  var io=new IntersectionObserver(function(es){
    es.filter(function(e){return e.isIntersecting}).forEach(function(e,i){
      io.unobserve(e.target);busy.set(e.target.parentNode,Infinity);
      setTimeout(function(){busy.delete(e.target.parentNode);act(e.target.parentNode)},i*120);
    });
  },{threshold:.45});
  d.querySelectorAll('.post').forEach(function(p){
    var f=p.querySelector('.fig');p.classList.add('arm');io.observe(f);
  });
})();
