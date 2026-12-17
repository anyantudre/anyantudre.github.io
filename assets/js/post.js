/* Articles: contents, copy buttons, comments */
(function(){
  var d=document,r=d.documentElement;

  /* Contents: mark the section being read */
  var body=d.querySelector('.body'),links=[].slice.call(d.querySelectorAll('.toc a')),secs=links.map(function(a){return d.getElementById(decodeURIComponent(a.hash.slice(1)))}),busy=false;
  function mark(){
    busy=false;if(!links.length)return;var i=0;
    secs.forEach(function(s,k){if(s.getBoundingClientRect().top<innerHeight*.35)i=k});
    if(innerHeight+scrollY>=body.getBoundingClientRect().bottom+scrollY)i=secs.length-1;
    links.forEach(function(a,k){if(k===i)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
  }
  addEventListener('scroll',function(){if(!busy){busy=true;requestAnimationFrame(mark)}},{passive:true});if(links.length)mark();

  /* Copy buttons: code, LaTeX source, link of the page */
  function put(b,text){
    var t=b.querySelector('span')||b,was=b.dataset.was=b.dataset.was||t.textContent;
    function done(){t.textContent=b.dataset.done;b.classList.add('did');clearTimeout(b.wait);b.wait=setTimeout(function(){t.textContent=was;b.classList.remove('did')},1800)}
    function old(){var a=d.createElement('textarea');a.value=text;a.className='vh';d.body.appendChild(a);a.select();d.execCommand('copy');a.remove();b.focus();done()}
    if(navigator.clipboard)navigator.clipboard.writeText(text).then(done,old);else old();
  }
  d.querySelectorAll('.copy,.lk').forEach(function(b){b.addEventListener('click',function(){
    var code=b.closest('.code');put(b,code?code.querySelector('code').textContent:b.dataset.tex||location.href.split('#')[0]);
  })});

  /* Comments load when they come near, in the theme of the page */
  var box=d.querySelector('.giscus');if(!box)return;
  function theme(){return r.dataset.theme==='dark'?'dark':'light'}
  function load(){
    var s=d.createElement('script');s.src='https://giscus.app/client.js';s.async=true;s.crossOrigin='anonymous';
    Object.keys(box.dataset).forEach(function(k){s.dataset[k]=box.dataset[k]});s.dataset.theme=theme();
    box.appendChild(s);
  }
  var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();load()}},{rootMargin:'600px'});io.observe(box);
  addEventListener('themechange',function(){
    var f=d.querySelector('iframe.giscus-frame');if(f)f.contentWindow.postMessage({giscus:{setConfig:{theme:theme()}}},'https://giscus.app');
  });
})();
