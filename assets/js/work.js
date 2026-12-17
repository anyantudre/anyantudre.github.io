/* Figures of the projects, drawn at the width they get */
(function(){
  var d=document,r=d.documentElement,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function rng(s){return function(){s=(s*16807)%2147483647;return s/2147483647}}
  function f1(n){return n.toFixed(1)}
  function T(x,y,t,c,a){return '<text class="'+(c||'')+'" x="'+f1(x)+'" y="'+f1(y)+'"'+(a?' text-anchor="'+a+'"':'')+'>'+t+'</text>'}
  function P(p,c){return '<path class="'+(c||'')+'" d="'+p+'"/>'}

  /* Figures: ink is what goes in, accent is what the model returns. Each takes a width and gives [height, marks] */
  var F={
    speech:function(w){
      var m=w<620,a=m?w*.09:w*.2,b=m?w*.91:w*.8,c=46,z=b-a<560,R=rng(23),q='',k='',x,i;
      var W=[5,6,9,6,6,2,6],tot=W.reduce(function(s,v){return s+v+1.5},0),u=(b-a-10)/tot,at=a+6,seg=W.map(function(v){var s=[at,at+v*u];at+=(v+1.5)*u;return s});
      var left=[[-.02,.05],[.065,.12],[.135,.175]].map(function(s){return [s[0]*w,s[1]*w]}),right=[[.83,.88],[.895,.97],[.98,1.02]].map(function(s){return [s[0]*w,s[1]*w]});
      var gap=m?2.6:3.4;
      for(x=1;x<w;x+=gap){
        var inn=x>a&&x<b,L=inn?seg:(m?[]:left.concat(right)),h=.8+R()*.8;
        for(i=0;i<L.length;i++)if(x>=L[i][0]&&x<=L[i][1]){var t=(x-L[i][0])/(L[i][1]-L[i][0]);h=Math.max(2.5,40*Math.pow(Math.sin(Math.PI*(t*.86+.07)),.8)*(.5+.5*Math.abs(Math.sin(t*6+i*2)))*(.55+.45*R()))}
        var s='M'+f1(x)+' '+f1(c-h)+'V'+f1(c+h);if(inn)k+=s;else q+=s;
      }
      var s2='Sɩngr wẽndẽ, Wẽnnaam naana yĩngr la tẽnga.';
      return [z?156:130,P(q,'q')+P(k,'q')+'<g class="cut">'+P(k,'a')+P('M'+f1(a)+' 0V'+(z?98:130)+'M'+f1(b)+' 0V'+(z?98:130),'a')+
        (z?T(a,118,'9.626 s','at')+T(b,118,'13.549 s','at','end')+T(w/2,148,s2,m?'say sm':'say','middle'):T(a+10,127,'9.626 s','at')+T(b-10,127,'13.549 s','at','end')+T((a+b)/2,125,s2,'say','middle'))+'</g>'];
    },
    boxes:function(w,t){
      /* Box coordinates of the detection example, 640 px wide image */
      var k=w/640,oy=112,p=function(s){return s.replace(/(-?[\d.]+) (-?[\d.]+)/g,function(_,x,y){return f1(x*k)+' '+f1((y-oy)*k)})},h=316*k;
      var box=function(a){return P(p('M'+a[0]+' '+a[1]+'L'+a[2]+' '+a[1]+'L'+a[2]+' '+a[3]+'L'+a[0]+' '+a[3]+'Z'),'a')};
      var wheel=function(x,y){return [47,27,6].map(function(q){return '<circle class="p" cx="'+f1(x*k)+'" cy="'+f1((y-oy)*k)+'" r="'+f1(q*k)+'"/>'}).join('')};
      var s='<rect class="q" x=".6" y=".6" width="'+f1(w-1.2)+'" height="'+f1(h-1.2)+'" rx="2"/>'+P(p('M0 371L640 371'),'q');
      s+=P(p('M42 338C30 290 52 250 104 236C146 226 172 206 198 188C236 164 290 161 322 161C378 161 406 190 432 224C486 226 552 238 574 270C594 300 598 322 592 340L562 342M442 342L210 342M88 342L42 338'));
      s+=P(p('M84 344C82 296 104 266 147 264C194 264 214 300 216 344M438 344C440 298 462 266 504 264C546 264 566 300 566 344'));
      s+=P(p('M212 222C234 190 276 178 316 177L316 224ZM332 177C372 179 392 198 410 226L332 224Z'));
      s+=P(p('M268 226C262 270 270 316 284 342M424 232C432 270 426 316 412 342M572 268C558 270 554 290 564 298L584 294'));
      s+=P(p('M282 244L302 244'))+wheel(145,325)+wheel(502,323);
      s+=box([33.6,159.6,596.8,371.8])+box([91.2,280.1,198.1,370.3])+box([449.6,276.2,554.6,370.3]);
      s+=T(34*k,(160-oy)*k-8,t[0],'at')+T(91.2*k,(371-oy)*k+18,t[1],'at')+T(449.6*k,(371-oy)*k+18,t[1],'at');
      return [h,s];
    },
    traffic:function(w,t){
      var m=w<420,R=m?50:66,cx=R+14,cy=R+18,s='',i,j,e=R*.3,o=R*.52,top=8;
      /* Roundabout: island, ring, four arms with two lanes each */
      s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+f1(e*.78)+'"/>';
      for(i=0;i<4;i++){
        var v=function(x,y){var c=[1,0,-1,0][i],n=[0,1,0,-1][i];return f1(cx+x*c-y*n)+' '+f1(cy+x*n+y*c)},g=R*.2,x0=Math.sqrt(o*o-g*g);
        s+=P('M'+v(x0,g)+'L'+v(R,g))+P('M'+v(x0,-g)+'L'+v(R,-g))+P('M'+v(o+3,0)+'L'+v(R,0),'q');
        var an=Math.asin(g/o),a0=an,a1=Math.PI/2-an;s+='<path d="M'+v(o*Math.cos(a0),o*Math.sin(a0))+'A'+f1(o)+' '+f1(o)+' 0 0 1 '+v(o*Math.cos(a1),o*Math.sin(a1))+'"/>';
        var lab=[[R+9,5],[0,R+17],[-R-9,5],[0,-R-7]][i];s+=T(cx+lab[0],cy+lab[1],[2,3,4,1][i],'','middle');
        var q=[2,1,2,1][i];for(j=0;j<q;j++){var xa=o+6+j*R*.17;s+=P('M'+v(xa,-g/2)+'L'+v(Math.min(R-1,xa+R*.09),-g/2)).replace('path','path style="stroke-linecap:butt;stroke-width:'+(m?4:5)+'"')}
      }
      /* Minutes: 15 seen, 2 missing, 5 to predict */
      var x1=cx+R+(m?42:54),pt=(w-x1)/22,rh=(cy*2-2*top-18)/4;
      for(i=0;i<4;i++){var y=top+10+i*rh,hh=rh*.56,p='',a='';
        for(j=0;j<22;j++){if(j===15||j===16)continue;var x=x1+j*pt,z='M'+f1(x)+' '+f1(y)+'h'+f1(pt*.66)+'v'+f1(hh)+'h'+f1(-pt*.66)+'z';if(j<15)p+=z;else a+=z}
        s+=T(x1-12,y+hh/2+5,i+1,'','end')+P(p)+P(a,'a af')}
      var yb=cy*2+14;
      s+=T(x1,yb,t[0])+T(w,yb,t[1],'at','end');
      return [yb+8,s];
    },
    scene:function(w){
      var sw=w*.63,h=w*.5,k=sw/280,s='',n=16,x;
      var c=function(x,y,a,b){return 'M'+f1(x+a*n)+' '+f1(y)+'H'+f1(x)+'V'+f1(y+b*n)};
      s+=P(c(1,1,1,1)+c(sw-1,1,-1,1)+c(1,h-1,1,-1)+c(sw-1,h-1,-1,-1));
      var X=function(v){return f1(v*k)},Y=function(v){return f1(v/222*h)};
      /* Houses, trees, path */
      s+=P('M'+X(14)+' '+Y(150)+'V'+Y(44)+'L'+X(78)+' '+Y(66)+'V'+Y(116)+'M'+X(28)+' '+Y(74)+'L'+X(42)+' '+Y(78)+'V'+Y(102)+'L'+X(28)+' '+Y(103)+'ZM'+X(54)+' '+Y(82)+'L'+X(66)+' '+Y(85)+'V'+Y(104)+'L'+X(54)+' '+Y(105)+'Z');
      s+=P('M'+X(78)+' '+Y(98)+'H'+X(202),'q');
      s+=P('M'+X(126)+' '+Y(98)+'L'+X(24)+' '+Y(212)+'M'+X(154)+' '+Y(98)+'L'+X(256)+' '+Y(212));
      s+=P([118,142,174].map(function(y){var t=(y-98)/114,a=126-102*t,b=154+102*t;return 'M'+X(a)+' '+Y(y)+'H'+X(b)}).join(''),'g');
      s+=P('M'+X(226)+' '+Y(140)+'V'+Y(88)+'M'+X(196)+' '+Y(112)+'V'+Y(84))+'<circle class="p" cx="'+X(226)+'" cy="'+Y(64)+'" r="'+f1(22*k)+'"/><circle class="p" cx="'+X(196)+'" cy="'+Y(74)+'" r="'+f1(12*k)+'"/>';
      /* Obstacle on the path */
      s+='<path class="p" d="M'+X(150)+' '+Y(178)+'L'+X(163)+' '+Y(128)+'H'+X(169)+'L'+X(182)+' '+Y(178)+'Z"/>'+P('M'+X(142)+' '+Y(178)+'H'+X(190)+'M'+X(159.5)+' '+Y(142)+'H'+X(172.5)+'M'+X(155)+' '+Y(160)+'H'+X(177));
      s+='<rect class="a" x="'+X(134)+'" y="'+Y(118)+'" width="'+X(64)+'" height="'+Y(70)+'"/>';
      /* Speech */
      var R=rng(31),a='',x0=sw+w*.1,gp=w<380?4:5;s+=P('M'+f1(sw+10)+' '+f1(h/2)+'H'+f1(x0-10),'q');
      for(x=x0;x<w;x+=gp){var t=(x-x0)/(w-x0),z=Math.max(2,h*.25*Math.pow(Math.sin(Math.PI*(t*.94+.03)),.7)*(.3+.7*Math.abs(Math.sin(t*9)))*(.6+.4*R()));a+='M'+f1(x)+' '+f1(h/2-z)+'V'+f1(h/2+z)}
      return [h,s+P(a,'a')];
    },
    sales:function(w,t){
      var m=w<620,h=m?120:128,R=rng(9),D=[31,30,31,30],N=122,X=function(i){return i/(N-1)*w},v=[],i,j,s='',g=0;
      for(i=0;i<N;i++){g=g*.6+(R()-.5)*16;var pr=(i%31>18&&i%31<23)?20:0;v.push(62+g+12*Math.sin(i/7*6.283)+pr*(.6+.4*Math.sin(i))+10*Math.sin(i/26))}
      var Y=function(z){return h-12-z*.86},line=function(a,b,f){var p='';for(i=a;i<=b;i++)p+=(i===a?'M':'L')+f1(X(i))+' '+f1(Y(f(i)));return p},c=91;
      s+=P('M0 '+h+'H'+w,'g');i=0;t.forEach(function(t,n){s+=P('M'+f1(X(i)||.5)+' '+h+'v6','q')+T(X(i),h+23,t,n===3?'at':'');i+=D[n]});
      s+=P(line(0,c,function(i){return v[i]}));
      for(j=0;j<6;j++){var o=rng(j*37+5),e=0,wv=[];for(i=0;i<N;i++){e=e*.75+(o()-.5)*15;wv[i]=i<=c?0:e+(j-2.5)*4*Math.min(1,(i-c)/10)}s+=P(line(c,N-1,function(i){return v[i]*.9+6+wv[i]-(i===c?6-v[i]*.1:0)}),'q')}
      s+=P(line(c,N-1,function(i){return i===c?v[i]:v[i]*.9+6}),'a');
      return [h+28,s];
    },
    molecule:function(w){
      /* Zileuton, unit bond length */
      var L=w/7.1,ox=.866*L+1,oy=1.35*L,A={a:[.866,-.5],b:[.866,.5],c:[0,1],d:[-.866,.5],e:[-.866,-.5],f:[0,-1],g:[1.817,-.809],h:[2.405,0],S:[1.817,.809],i:[3.405,0],j:[3.905,-.866],N:[3.905,.866],k:[4.905,.866],O:[5.405,0],M:[5.405,1.732],H:[3.405,1.732]},s='',p='';
      var pt=function(n){return [ox+A[n][0]*L,oy+A[n][1]*L]},bond=function(x,y,dbl){var a=pt(x),b=pt(y);p+='M'+f1(a[0])+' '+f1(a[1])+'L'+f1(b[0])+' '+f1(b[1]);
        if(dbl){var ux=b[0]-a[0],uy=b[1]-a[1],n=Math.hypot(ux,uy),nx=-uy/n*5.5*dbl,ny=ux/n*5.5*dbl;p+='M'+f1(a[0]+ux*.14+nx)+' '+f1(a[1]+uy*.14+ny)+'L'+f1(b[0]-ux*.14+nx)+' '+f1(b[1]-uy*.14+ny)}};
      bond('a','b',1);bond('b','c');bond('c','d',1);bond('d','e');bond('e','f',1);bond('f','a');bond('a','g');bond('g','h',1);bond('h','S');bond('S','b');bond('h','i');bond('i','j');bond('i','N');bond('N','k');bond('N','H');bond('k','O',1);bond('k','M');
      s=P(p);[['S','S'],['N','N'],['O','O'],['H','HO'],['M','NH₂']].forEach(function(q){var a=pt(q[0]);s+=T(a[0]+(q[0]==='M'?-5:q[0]==='H'?5:0),a[1]+5.5,q[1],'atom',q[0]==='M'?'start':q[0]==='H'?'end':'middle')});
      var h=oy+2.15*L;return [h+18,s+T(0,h+12,'Zileuton, a 5-LOX inhibitor')];
    }
  };
  d.querySelectorAll('.fig').forEach(function(e){if(e.dataset.fig)(function(e){
    var W=0,go=function(){var w=Math.round(e.clientWidth);if(!w||w===W)return;W=w;var o=F[e.dataset.fig](w,(e.dataset.words||'').split('|'));e.innerHTML='<svg viewBox="0 0 '+w+' '+f1(o[0])+'" aria-hidden="true">'+o[1]+'</svg>'};
    go();new ResizeObserver(go).observe(e);
  })(e)});

  /* One entrance, played once */
  var act=d.querySelectorAll('[data-fig=speech]');
  if(!still&&'IntersectionObserver' in window)act.forEach(function(e){
    e.classList.add('wait');var io=new IntersectionObserver(function(x){if(!x[0].isIntersecting)return;io.disconnect();e.classList.add('go');e.classList.remove('wait');setTimeout(function(){e.classList.remove('go')},2400)},{rootMargin:'0px 0px -25% 0px'});io.observe(e)});
})();
