/* Shared by every page: masthead, theme, speech lines, footer */
(function(){
  var d=document,r=d.documentElement,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mini=d.querySelector('.mini'),toggle=d.querySelector('.toggle'),home=!!d.querySelector('.net');

  /* How strongly each edge and unit feeds output k. Fixed, so both networks always agree */
  function hash(){var x=0,i;for(i=0;i<arguments.length;i++){x=(x+arguments[i]+1)|0;x^=x<<13;x|=0;x^=x>>>17;x^=x<<5;x|=0}return ((x>>>0)%100000)/100000}
  function field(k,z){
    var L=z.length,n=[],e=[],l,a,b;n[L-1]=[];for(b=0;b<z[L-1];b++)n[L-1][b]=b===k?1:.06;
    for(l=L-2;l>=0;l--){n[l]=[];e[l]=[];for(a=0;a<z[l];a++){var m=0;for(b=0;b<z[l+1];b++){var w=n[l+1][b]*(.14+.86*hash(k,L-1-l,a,b));e[l][a*z[l+1]+b]=w;m=Math.max(m,w)}n[l][a]=.16+.84*m}}
    return {e:e,n:n};
  }
  window.net={
    field: field,
    paint: function(svg,z,k){
    var f=field(k,z);
    svg.querySelectorAll('[data-e]').forEach(function(x){var p=x.dataset.e.split('-');x.style.setProperty('--w',f.e[+p[0]][+p[1]*z[+p[0]+1]+ +p[2]].toFixed(3))});
    svg.querySelectorAll('[data-u]').forEach(function(x){var p=x.dataset.u.split('-'),l=+p[0],i=+p[1];x.style.setProperty('--w',f.n[l][i].toFixed(3));x.classList.toggle('on',l===z.length-1&&i===k)});
  }};

  /* The unit of the current page is lit in the small network */
  var on=d.querySelector('.mast nav [aria-current]'),at=on?[].indexOf.call(d.querySelectorAll('.mast nav a'),on):0;
  net.paint(mini,[3,5,6],[0,3,2,4,5][at]);

  /* On a phone the bar leaves while reading down and comes back on the way up */
  var y0=scrollY,phone=matchMedia('(max-width:760px)'),top=home?620:160;
  addEventListener('scroll',function(){
    var y=scrollY,k=phone.matches&&y>top&&y>=y0-2;
    if(Math.abs(y-y0)>3||!k){r.classList.toggle('away',k);y0=y}
  },{passive:true});

  function label(b){var k=r.dataset.theme==='dark';b.setAttribute('aria-label',k?b.dataset.light:b.dataset.dark);b.title=b.getAttribute('aria-label')}
  function flip(e){
    var go=function(){
      r.classList.add('swap');if(r.dataset.theme==='dark')delete r.dataset.theme;else r.dataset.theme='dark';
      try{localStorage.setItem('theme',r.dataset.theme||'light')}catch(x){}
      dispatchEvent(new Event('themechange'));
      label(toggle);getComputedStyle(d.body).color;setTimeout(function(){r.classList.remove('swap')},1);
    };
    if(!d.startViewTransition||still)return go();
    var k=e.currentTarget.getBoundingClientRect(),x=k.left+k.width/2,y=k.top+k.height/2;
    r.style.setProperty('--vx',x+'px');r.style.setProperty('--vy',y+'px');
    r.style.setProperty('--vr',Math.ceil(Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)))+'px');
    r.classList.add('reveal');var t=d.startViewTransition(go),end=function(){r.classList.remove('reveal')};t.finished.then(end,end);
  }
  label(toggle);toggle.addEventListener('click',flip);

  /* Speech line under every section heading */
  var rules=d.querySelectorAll('.rule');
  if(still||!('IntersectionObserver' in window))rules.forEach(function(e){e.classList.add('in')});
  else{
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px'});
    rules.forEach(function(e){io.observe(e)});
  }

  /* Footer: gradient descent with momentum on a small loss surface */
  var box=d.querySelector('.plot'),svg=box.querySelector('.map0'),th=box.querySelector('.theta');
  var X0=-1.15,X1=3.25,Y0=-.95,Y1=1.75,W=0,H=0,P=[2.9,1.2];
  function F(x,y){var v=y-.16*x*x;return .09*x*x+1.5*v*v}
  function G(x,y){var v=y-.16*x*x;return [.18*x-.96*x*v,3*v]}
  /* Momentum, eta .05, beta .9 */
  function run(){
    var x=P[0],y=P[1],px=x,py=y,out=[[x,y]];
    for(var t=1;t<=120;t++){var g=G(x,y),nx=x-.05*g[0]+.9*(x-px),ny=y-.05*g[1]+.9*(y-py);px=x;py=y;x=nx;y=ny;out.push([x,y])}
    return out;
  }
  function sx(x){return (x-X0)/(X1-X0)*W}function sy(y){return H-(y-Y0)/(Y1-Y0)*H}
  function iso(){
    var nx=72,ny=36,s='',lv=[.012,.05,.12,.24,.42,.68,1.05,1.6,2.4],z=[],i,j;
    for(j=0;j<=ny;j++){z[j]=[];for(i=0;i<=nx;i++)z[j][i]=F(X0+(X1-X0)*i/nx,Y0+(Y1-Y0)*j/ny)}
    lv.forEach(function(L,k){var p='';
      for(j=0;j<ny;j++)for(i=0;i<nx;i++){
        var c=[[i,j,z[j][i]],[i+1,j,z[j][i+1]],[i+1,j+1,z[j+1][i+1]],[i,j+1,z[j+1][i]]],e=[];
        for(var n=0;n<4;n++){var A=c[n],B=c[(n+1)%4];if((A[2]<L)!==(B[2]<L)){var u=(L-A[2])/(B[2]-A[2]);e.push(((A[0]+u*(B[0]-A[0]))/nx*W).toFixed(1)+' '+(H-(A[1]+u*(B[1]-A[1]))/ny*H).toFixed(1))}}
        if(e.length>1)p+='M'+e[0]+'L'+e[1];if(e.length>3)p+='M'+e[2]+'L'+e[3];
      }
      s+='<path class="iso" d="'+p+'" stroke-opacity="'+(.34-k*.026).toFixed(3)+'"/>'});
    return s;
  }
  var base='';
  function draw(){
    var a=run().map(function(p){return [sx(p[0]),sy(p[1])]}),s=base+'<polyline class="path" pathLength="1" points="'+a.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1)}).join(' ')+'"/>';
    s+='<g class="its">'+a.slice(1,60).map(function(p){return '<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="1.7"/>'}).join('')+'</g>';
    s+='<text class="minname" x="'+sx(0).toFixed(1)+'" y="'+(sy(0)+26).toFixed(1)+'" text-anchor="'+(W<460?'start':'middle')+'"'+(W<460?' dx="-64"':'')+'>'+svg.dataset.name+'</text>';
    svg.innerHTML=s;th.style.transform='translate('+a[0][0].toFixed(1)+'px,'+a[0][1].toFixed(1)+'px)';
  }
  function size(){var w=box.clientWidth;if(!w||w===W)return;W=w;H=Math.round(Math.max(190,Math.min(260,W*.4)));svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.setAttribute('height',H);base=iso();draw()}
  function put(x,y){P=[Math.max(X0+.1,Math.min(X1-.1,x)),Math.max(Y0+.1,Math.min(Y1-.1,y))];draw()}
  th.addEventListener('pointerdown',function(e){th.classList.add('held');th.setPointerCapture(e.pointerId);e.preventDefault();th.focus({preventScroll:true})});
  th.addEventListener('pointermove',function(e){if(!th.hasPointerCapture(e.pointerId))return;var b=svg.getBoundingClientRect();put(X0+(e.clientX-b.left)/b.width*(X1-X0),Y0+(b.bottom-e.clientY)/b.height*(Y1-Y0))});
  th.addEventListener('keydown',function(e){th.classList.remove('held');var v={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[e.key];if(v){e.preventDefault();put(P[0]+v[0],P[1]+v[1])}});
  size();new ResizeObserver(size).observe(box);
  if(!still&&'IntersectionObserver' in window){box.classList.add('wait');var fo=new IntersectionObserver(function(e){if(e[0].isIntersecting){fo.disconnect();box.classList.remove('wait');box.classList.add('go');setTimeout(function(){box.classList.remove('go')},1500)}},{threshold:.5});fo.observe(box)}
})();
