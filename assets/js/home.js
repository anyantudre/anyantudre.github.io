/* Home page: the network of the first screen and the row of posts */
(function(){
  var d=document,r=d.documentElement,still=matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Network: three inputs, two hidden layers of ReLU units, one output per section */
  var fig=d.querySelector('.net'),svg=fig.querySelector('svg'),mini=d.querySelector('.mini'),IN=svg.dataset.in.split('|'),
      OUT=[].map.call(fig.querySelectorAll('li a'),function(a){var h=a.getAttribute('href');return [a.textContent,h,h[0]==='#'?h.slice(1):'']}),
      K=OUT.length,fr=r.lang==='fr',G=null,W=0,spy=0,hov=-1,cur=0;
  function show(){var k=cur=hov<0?spy:hov;net.paint(svg,[3,5,5,K],k);net.paint(mini,[3,5,K],k);svg.querySelectorAll('a').forEach(function(a){a.classList.toggle('on',+a.dataset.o===k)});if(window.fly)fly.tint()}
  function build(){
    var w=fig.clientWidth;if(w===W||!w)return;W=w;
    var m=w<560,row=m?42:36,top=2,H=top+row*K+4,xs=fr?[m?98:176,0,0,w-(m?134:138)]:[m?82:162,0,0,w-(m?118:128)];xs[1]=xs[0]+(xs[3]-xs[0])/3;xs[2]=xs[0]+(xs[3]-xs[0])*2/3;
    var mid=top+row*K/2,ys=[3,5,5,K].map(function(n,l){var a=[],g=l===3?row:l===0?row*(m?1.35:1.15):row*1.06;for(var i=0;i<n;i++)a.push(mid+(i-(n-1)/2)*g);return a}),s='',l;
    for(l=0;l<3;l++){s+='<g data-l="'+l+'">';ys[l].forEach(function(a,i){ys[l+1].forEach(function(b,j){s+='<path class="e" data-e="'+l+'-'+i+'-'+j+'" d="M'+xs[l]+' '+a+'L'+xs[l+1]+' '+b+'"/>'})});
      s+='</g>'}
    for(l=0;l<3;l++)ys[l].forEach(function(y,i){var R=l?(m?8:9):5.5;s+='<g class="n" data-u="'+l+'-'+i+'"><circle class="bg" cx="'+xs[l]+'" cy="'+y+'" r="'+R+'"/><circle class="act" cx="'+xs[l]+'" cy="'+y+'" r="'+R+'"/>'+(l?'<path class="relu" d="M'+(xs[l]-5)+' '+(y+2.6)+'H'+xs[l]+'L'+(xs[l]+4.4)+' '+(y-3.6)+'"/>':'')+'</g>'});
    IN.forEach(function(t,i){var x=xs[0]-14,y=ys[0][i],p=m?t.split(' '):[t];s+='<text class="lab in" text-anchor="end">'+p.map(function(k,j){return '<tspan x="'+x+'" y="'+(y+5+(j-(p.length-1)/2)*17)+'">'+k+'</tspan>'}).join('')+'</text>'});
    OUT.forEach(function(o,i){var y=ys[3][i];s+='<a href="'+o[1]+'" data-o="'+i+'"><rect class="hit" x="'+(xs[3]-10)+'" y="'+(y-row/2)+'" width="'+(w-xs[3]+10)+'" height="'+row+'"/><circle class="o" data-u="3-'+i+'" cx="'+xs[3]+'" cy="'+y+'" r="5.5"/><text class="lab" x="'+(xs[3]+15)+'" y="'+(y+5)+'">'+o[0]+'</text></a>'});
    svg.setAttribute('viewBox','0 0 '+w+' '+H);svg.innerHTML=s;
    svg.querySelectorAll('a').forEach(function(a){a.onpointerenter=a.onfocus=function(){hov=+a.dataset.o;show()};a.onpointerleave=a.onblur=function(){hov=-1;show()}});G={xs:xs,ys:ys,R:m?8:9};show();if(window.fly)fly.build();
  }
  function lit(i){fig.classList.toggle('pick',i>=0);svg.querySelectorAll('[data-l]').forEach(function(e){e.classList.toggle('on',+e.dataset.l===i)})}
  build();new ResizeObserver(build).observe(fig);
  /* One forward pass on load */
  if(!still)[0,1,2,-1].forEach(function(i,k){setTimeout(function(){if(!fig.matches(':hover'))lit(i)},700+k*520)});
  /* The section being read is the active output, in both networks */
  if('IntersectionObserver' in window){var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){spy=OUT.findIndex(function(o){return o[2]===e.target.id});show()}})},{rootMargin:'-30% 0px -60% 0px'});OUT.forEach(function(o){if(o[1][0]==='#')so.observe(d.getElementById(o[2]))})}

  /* The network folds into the one in the header, following the scroll both ways */
  if(still)return;
  r.classList.add('sock');
  var NS='http://www.w3.org/2000/svg',ov=d.createElementNS(NS,'svg'),Z=[],E=[],p=0,to=[0,1,1,2];ov.setAttribute('class','fly');ov.setAttribute('aria-hidden','true');d.body.appendChild(ov);
  var MINI=[[4,[8,15,22]],[22,[4,9.5,15,20.5,26]],[40,[2.5,7.5,12.5,17.5,22.5,27.5]]];
  function mix(a,b,t){return a+(b-a)*t}function cl(x){return x<0?0:x>1?1:x}
  function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
  window.fly={
    build:function(){
      ov.innerHTML='';Z=[];E=[];var l;
      for(l=0;l<3;l++)G.ys[l].forEach(function(y,i){G.ys[l+1].forEach(function(z,j){var e=d.createElementNS(NS,'path');e.setAttribute('class','fe');ov.appendChild(e);E.push({l:l,i:i,j:j,e:e})})});
      G.ys.forEach(function(c,l){Z[l]=c.map(function(y,i){var b=d.createElementNS(NS,'circle'),c=d.createElementNS(NS,'circle');b.setAttribute('class','fb');c.setAttribute('class','fc');ov.appendChild(b);ov.appendChild(c);return {b:b,c:c,x:0,y:0}})});
      fly.tint();tick();
    },
    tint:function(){
      var f=net.field(cur,[3,5,5,K]),g=net.field(cur,[3,5,K]);
      E.forEach(function(e){var n=[3,5,5,K][e.l+1];e.w=f.e[e.l][e.i*n+e.j];e.v=e.l===1?0:g.e[e.l?1:0][e.i*n+e.j]});
      if(Z.length)Z.forEach(function(c,l){c.forEach(function(n,i){n.w=f.n[l][i];n.c.classList.toggle('on',l===3&&i===cur)})});if(p>0&&p<1)draw();
    }
  };
  function draw(){
    var b=svg.getBoundingClientRect(),m=mini.getBoundingClientRect(),k=m.width/44,top=Math.max(b.top,d.querySelector('.mast').getBoundingClientRect().bottom+14);
    Z.forEach(function(c,l){var t=cl((p-l*.05)/.85),u=ease(cl(t/.8)),v=ease(cl((t-.5)/.5));c.forEach(function(n,i){
      var q=MINI[to[l]];n.t=u;n.x=mix(b.left+G.xs[l],m.left+q[0]*k,u);n.y=mix(top,m.top,v)+mix(G.ys[l][i],q[1][i]*k,u);
      var on=l===3&&i===cur,R=mix(l===1||l===2?G.R:5.5,(on?2.6:1.6)*k,u);
      [n.b,n.c].forEach(function(o){o.setAttribute('cx',n.x.toFixed(1));o.setAttribute('cy',n.y.toFixed(1));o.setAttribute('r',R.toFixed(2))});
      n.c.setAttribute('fill-opacity',on?1:u.toFixed(2));n.c.setAttribute('stroke-width',mix(1.1,.2,u).toFixed(2));n.c.setAttribute('stroke-opacity',mix(.4+.6*n.w,1,u).toFixed(2))})});
    E.forEach(function(e){var a=Z[e.l][e.i],z=Z[e.l+1][e.j],t=(a.t+z.t)/2;
      e.e.setAttribute('d','M'+a.x.toFixed(1)+' '+a.y.toFixed(1)+'L'+z.x.toFixed(1)+' '+z.y.toFixed(1));
      e.e.setAttribute('stroke-opacity',mix(.06+.5*e.w,e.l===1?0:.1+.55*e.v,t).toFixed(3));e.e.setAttribute('stroke-width',mix(1,.5*k,t).toFixed(2))});
  }
  function set(q){
    if(q===p)return;var was=p;p=q;
    fig.classList.toggle('off',p>0);ov.classList.toggle('go',p>0&&p<1);mini.classList.toggle('in',p>=1);
    if(p>=1&&was<1){mini.classList.remove('hit');void mini.getBoundingClientRect();mini.classList.add('hit')}
    svg.querySelectorAll('.lab').forEach(function(e){e.style.opacity=p?cl(1-p*3.2).toFixed(2):''});
    if(p>0&&p<1)draw();
  }
  function tick(){
    if(!G)return;var b=svg.getBoundingClientRect(),h=d.querySelector('.mast').getBoundingClientRect().bottom;
    var s=Math.min(b.top+scrollY,h+150),e=h+70-b.height;
    set(cl((s-b.top)/(s-e)));
  }
  fly.build();var wait=0;addEventListener('scroll',function(){if(!wait){wait=1;requestAnimationFrame(function(){wait=0;tick()})}},{passive:true});addEventListener('resize',tick);
})();

(function(){
  var sec=document.getElementById('posts'),row=sec.querySelector('.posts'),it=[].slice.call(row.children),A=sec.querySelectorAll('.arr button'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!it.length)return;
  function left(e){return e.offsetLeft-it[0].offsetLeft}
  function go(i){row.scrollTo({left:left(it[Math.max(0,Math.min(it.length-1,i))]),behavior:calm?'auto':'smooth'})}
  function near(){var k=0;it.forEach(function(e,i){if(Math.abs(left(e)-row.scrollLeft)<Math.abs(left(it[k])-row.scrollLeft))k=i});return k}
  function paint(){A[0].disabled=row.scrollLeft<4;A[1].disabled=row.scrollLeft>=row.scrollWidth-row.clientWidth-4}
  A[0].onclick=function(){go(near()-1)};A[1].onclick=function(){go(near()+1)};
  row.addEventListener('scroll',function(){requestAnimationFrame(paint)},{passive:true});new ResizeObserver(paint).observe(row);paint();
})();
