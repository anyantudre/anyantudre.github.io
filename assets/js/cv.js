/* Contents: the section being read, and how far down the page is */
(function(){
  var d=document,r=d.documentElement,toc=d.querySelector('.toc');
  var A=[].slice.call(toc.querySelectorAll('a')),S=A.map(function(a){return d.querySelector(a.hash)}),ol=toc.querySelector('ol'),busy=0,last=-1;
  function mark(){
    busy=0;var k=0,y=innerHeight*.35,best=-1e9;
    S.forEach(function(t,i){var p=t.getBoundingClientRect().top;if(p<y&&p>best){best=p;k=i}});
    var end=r.scrollHeight-innerHeight,p=Math.min(1,scrollY/Math.max(1,S[S.length-1].getBoundingClientRect().bottom+scrollY-innerHeight*.8));
    if(scrollY>=end-4)k=S.length-1;
    toc.style.setProperty('--p',(p*100).toFixed(1)+'%');
    if(k===last)return;last=k;
    A.forEach(function(a,i){if(i===k)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
    if(ol.scrollWidth>ol.clientWidth)ol.scrollTo({left:A[k].parentNode.offsetLeft-ol.offsetLeft-40,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  }
  addEventListener('scroll',function(){if(!busy){busy=1;requestAnimationFrame(mark)}},{passive:true});setTimeout(mark,0);
})();
