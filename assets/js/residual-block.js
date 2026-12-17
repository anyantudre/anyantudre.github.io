(function(){
  var d=document;

  /* Residual block on a 1-D signal: F(x) = W2 relu(W1 x), y = F(x) + x, output relu(y).
     W1 and W2 are fixed 3-tap filters, both scaled by w. */
  var live=d.querySelector('.live'),N=64,W1=[.45,1.05,-.9],W2=[-.7,1.15,.55],x=[],i,u;
  for(i=0;i<N;i++){u=i/(N-1);x.push(.08+.9*Math.exp(-Math.pow((u-.2)/.07,2))+.5*Math.exp(-Math.pow((u-.52)/.11,2))+.75*Math.exp(-Math.pow((u-.8)/.05,2)))}
  function conv(a,k){return a.map(function(v,i){return k[0]*(a[i-1]||0)+k[1]*v+k[2]*(a[i+1]||0)})}
  function relu(a){return a.map(function(v){return Math.max(0,v)})}
  function norm(a){return Math.sqrt(a.reduce(function(s,v){return s+v*v},0))}
  function dist(y){return (norm(y.map(function(v,i){return v-x[i]}))/norm(x)).toFixed(2)}
  function path(a){return a.map(function(v,i){return (i?'L':'M')+(18+i*278/(N-1)).toFixed(1)+' '+(76-v*40).toFixed(1)}).join('')}
  var base=conv(relu(conv(x,W1)),W2),range=live.querySelector('input'),out=live.querySelectorAll('output'),tabs=live.querySelectorAll('[data-b]'),plain=false;
  function draw(){
    var w=+range.value,F=base.map(function(v){return v*w*w}),yr=relu(F.map(function(v,i){return v+x[i]})),yp=relu(F);
    live.querySelector('[data-p=F]').setAttribute('d',path(F));
    live.querySelector('[data-p=res]').setAttribute('d',path(yr));
    live.querySelector('[data-p=pla]').setAttribute('d',path(yp));
    out[0].textContent=w.toFixed(2);out[1].textContent=dist(plain?yp:yr);
  }
  range.addEventListener('input',draw);
  tabs.forEach(function(b){b.addEventListener('click',function(){plain=b.dataset.b==='plain';live.classList.toggle('is-plain',plain);tabs.forEach(function(t){t.setAttribute('aria-pressed',t===b)});draw()})});
  draw();
})();
