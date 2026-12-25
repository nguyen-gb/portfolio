'use strict';
/* Canvas choreography. Distances are in thousandths of the view height. */
function snowShow(canvas,assets,makeCanvas) {
  const c=canvas.getContext('2d',{alpha:false});
  const {sin,cos,PI,min,max,pow}=Math, tau=2*PI;
  const clamp=n=>min(1,max(0,n)),mix=(a,b,u)=>a+(b-a)*u;
  function ease(a,b,t){let u=clamp((t-a)/(b-a));return u*u*(3-2*u)}
  let seed=7263;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const rnd=n=>Array.from({length:n},()=>[random(),random(),random(),random(),random(),random()]);
  let W,X,S,wide,T,time,cardRects=[],motion={};
  function sprite(w,h,paint){
    let s=makeCanvas(w,h),p=s.getContext('2d');paint(p);return s;
  }
  function glow(rgb,soft=false){
    return sprite(128,128,p=>{
      const g=p.createRadialGradient(64,64,0,64,64,64);
      for(const [i,a] of (soft?[[0,.96],[.3,.84],[.72,.36],[1,0]]:[[0,1],[.045,.98],[.15,.54],[.38,.21],[.7,.06],[1,0]]))g.addColorStop(i,'rgba('+rgb+','+a+')');
      p.fillStyle=g;p.fillRect(0,0,128,128);
    })
  }
  const amber=glow('255,181,54'),white=glow('255,251,207'),ice=glow('214,239,255',true),shade=glow('1,11,40',true);
  function stamp(im,x,y,w,h=w,a=1){
    if(a<.002||w<=0)return;
    let old=c.globalAlpha;c.globalAlpha=old*clamp(a);c.drawImage(im,x-w/2,y-h/2,w,h);c.globalAlpha=old;
  }
  function light(x,y,w,a=1){
    stamp(amber,x,y,w,w,a*.8);stamp(white,x,y,w*.44,w*.44,a)
  }
  const snowCrystals=[0,1,2].map(i=>sprite(144,144,p=>{
    p.translate(72,72);p.lineCap='round';p.lineJoin='round';p.strokeStyle='#f5ffff';p.fillStyle='white';p.shadowColor='#97ceff';p.shadowBlur=4;
    for(let j=0;j<6;j++){
      p.rotate(PI/3);p.lineWidth=4.3;
      p.beginPath();p.moveTo(0,0);p.lineTo(0,-62);
      for(let k=0;k<3;k++){
        const y=-(22+k*12),dx=(i===0?16:12)-k*3;
        for(let m of [-1,1]){p.moveTo(0,y);p.lineTo(m*dx,y-dx*.98)}
      }
      p.stroke();p.lineWidth=2.9;
      p.beginPath();p.moveTo(0,-(i===1?31:21));p.lineTo(9,-15.6);p.lineTo(i===1?26.8:18.2,i===1?-15.5:-10.5);p.stroke();
      if(i!==0){p.beginPath();p.arc(0,-62,i===1?3:4.5,0,tau);p.fill()}
      if(i===2){p.beginPath();p.moveTo(0,-18);p.lineTo(-7,-32);p.lineTo(0,-51);p.lineTo(7,-32);p.closePath();p.stroke()}
    }
  }));
  const dust=rnd(850),crystals=rnd(66),points=rnd(156),sparks=rnd(240),motes=rnd(96);
  function crystal(i,x,y,d,a,r){
    c.save();c.translate(x,y);c.rotate(r);stamp(snowCrystals[i%3],0,0,d,d*(.87+.13*cos(2*r)),a);c.restore();
  }
  function snow(t,foreground,protect){
    const count=foreground?min(66,19+W*.026):min(850,W*.245+112);
    for(let i=0;i<count;i++){
      let [u,v,s,r,d,h]=(foreground?crystals:dust)[i];
      const z=.13+s*s;
      let x=u*(W+110)-55+sin(t*(.38+r*.36)+v*tau)*(10+z*24)+sin(t*.28+u*4)*12;
      x=((x+55+(motion.drift||0)*(.45+z))%(W+110)+(W+110))%(W+110)-55;
      let y=(((v*1140+t*(foreground?33+z*46:14+z*40))%1140)+1140)%1140-70;
      let a=(.5+.5*h)*(.78+.22*sin(t*1.6+d*9));
      const edge=wide?0:ease(W*.29,W*.465,Math.abs(x-X));
      a*=1-protect*(1-edge)*ease(0,180,y)*(1-ease(820,1000,y));
      if(foreground){
        if(i%4===0) stamp(ice,x,y,z*18+9,z*18+9,a*.39);
        else crystal(i,x,y,12+z*32,a*(.67+.32*edge),d*tau+t*(.28+r*.5)*(i%2?-1:1));
      } else if(s>.7)stamp(ice,x,y,3+z*6,3+z*6,a*.8);
      else {
        c.globalAlpha=a;c.fillStyle='#eefaff';c.beginPath();c.arc(x,y,.56+1.93*z,0,tau);c.fill();c.globalAlpha=1;
      }
    }
  }
  function title(x,y,w,opacity=1){
    if(opacity<=0)return;
    c.save();c.globalAlpha=clamp(opacity);
    c.drawImage(assets.foil,0,22,1254,815,x-w*.5,y-w*.325,w,w*.65);
    c.restore();
  }
  function type(txt,x,y,size,face='Lora',color='#fff8e6',a=1,spacing=0){
    if(a<=0)return;
    c.save();c.globalAlpha=clamp(a);c.textAlign='center';c.textBaseline='middle';
    c.fillStyle=color;c.font=face+' '+size+'px '+(face==='bold'?'Mont':'Lora');
    c.shadowColor='#00102f';c.shadowBlur=6*S;c.shadowOffsetY=2*S;
    if(spacing)c.letterSpacing=spacing+'px';
    c.fillText(txt,x,y);
    c.restore();
  }
  function cover(t){
    const wideImg=max(W,1777);stamp(assets.village,X,500,wideImg,1000);
    const grad=c.createLinearGradient(0,0,0,1000);
    grad.addColorStop(0,'#010b2538');grad.addColorStop(.69,'#04102b00');grad.addColorStop(1,'#0014358c');
    c.fillStyle=grad;c.fillRect(0,0,W,1000);
    const zoom=1+.06*ease(.1,1.5,t),k=min(1,W/465);
    const lift=ease(.23,1.04,t),exit=ease(.38,1.42,t);
    const fade=1-ease(.15,.75,t);
    title(X,238-80*exit,min(W*.74,398),fade);
    type('GỬI VỢ TÈO',X,75-50*exit,17.5*k,'bold','#ffdf9d',fade,4.7*k);
    const b=753+225*exit-bounce(t)*10;
    const width=299*k*zoom,unit=width/960;
    const pulse=.5+.5*sin(time*2.15);
    stamp(shade,X,756,width*1.6,74,.87);
    stamp(amber,X,748,width*2,127,.8);
    stamp(amber,X,570,width*2.55,width*2.2,.41+pulse*.19);
    c.save();c.translate(X,b);c.rotate((.019*sin(time*3.1)*pow(.5+.5*cos(time*2.2),5)+.026*sin(t*49)*ease(0,.16,t))*(1-lift));c.scale(unit,unit);
    c.drawImage(assets.gift,0,546,1254,708,-626,-695,1254,708);
    light(0,-645,300+lift*2000,lift*1.4);
    c.translate(0,-622-lift*1340);c.rotate(-.41*lift+.011*sin(time*2.15)*(1-lift)+.038*sin(t*38)*ease(0,.15,t)*(1-lift));
    c.translate(0,-512-3*pulse);
    if(t>.09&&t<1.1)unravel(t);
    c.drawImage(assets.gift,0,0,1254,540,-626,0,1254,540);
    c.restore();
    for(const [i,j,s,r,d] of motes){
      const u=(time*(.16+s*.1)+i)%1;
      let x=X+width*(j>.5?1:-1)*(.5+r*.33)*sin((1-u)*PI*.82+.6)+sin(time+d*8)*12;
      light(x,785-u*384,8+23*s,Math.sin(PI*u)*(.62+.34*sin(time*4+r*tau)));
    }
  }
  function bounce(t){return sin(time*2.15)*.35 + sin(clamp(t/.46)*PI)*1.3}
  function burst(x,y,t,scale){
    if(t<0||t>1.85)return;
    c.save();c.globalCompositeOperation='lighter';
    for(let i=0;i<sparks.length;i++){
      const [a,b,s,j,r]=sparks[i],age=t-j*.24;
      if(age<0)continue;
      const u=age/(1.12+r*.44);
      if(u>1)continue;
      const v=(1-pow(1-u,3))*scale*(.22+b*.82);
      const xx=x+v*cos(a*tau),yy=y+v*sin(a*tau)-scale*(u*.75-u*u*.84);
      const opacity=sin(PI*pow(u,.65));
      if(i%10===1)crystal(i,xx,yy,12+28*s,opacity,a*tau+u*3);
      else light(xx,yy,8+s*32,opacity)
    }
    c.restore();
  }
  const imageKeys=['IMG_0331','IMG_0409','IMG_0310','IMG_0385'];
  const trims=[];
  function framed(i){
    if(trims[i])return trims[i];
    return trims[i]=sprite(900,1168,p=>{
      const g=p.createLinearGradient(0,0,926,1170);
      ['#b36111','#ffeb95','#c88322','#fff5c5','#f3bc51','#935010','#ffeeb2','#cb8128'].forEach((col,j)=>g.addColorStop(j/7,col));
      function rect(n,col){
        p.fillStyle=col;p.beginPath();p.roundRect?p.roundRect(n,n,900-2*n,1168-2*n,max(1,28-n*.62)):p.rect(n,n,900-2*n,1168-2*n);p.fill()
      }
      rect(0,'#62300e');rect(4,'#ffeb9a');rect(9,g);rect(24,'#65350d');rect(29,'#fff6c3');rect(34,g);rect(42,'#fff7e6');rect(52,'#b67932');
      p.drawImage(assets[imageKeys[i]],55,57,790,1054);
    })
  }
  function card(i,x,y,w,r,alpha,focus,face=1){
    if(alpha<.005)return;
    let h=w*1168/900;
    if(alpha>.34)cardRects[i]={x,y,w:w*face,h};
    c.save();c.translate(x,y);c.rotate(r);c.scale(face,1);c.globalAlpha=clamp(alpha);
    if(focus<.99){
      let k=1-focus,wire=37*k;
      c.save();c.globalAlpha*=k;c.lineWidth=2;c.strokeStyle='#ffde88';
      c.beginPath();c.moveTo(0,-h/2);c.lineTo(0,-h/2-wire);c.stroke();
      light(0,-h/2-wire,28);
      c.fillStyle='#ffeeba';c.beginPath();c.arc(0,-h/2-wire,3.5,0,tau);c.fill();c.restore();
    }
    stamp(shade,0,12,w*1.5,h*1.44,.9);
    stamp(framed(i),0,0,w,h);
    const ribbon=w*(.36-.13*focus);
    c.drawImage(assets.foil,320,920,615,334,-ribbon/2,-h/2-ribbon*.225,ribbon,ribbon*.543);
    light(w*.46,-h*.48,32+18*focus,.58+.39*sin(time*3+i));
    c.restore()
  }
  // Two loose satin tails curl outwards from the bow as the lid lifts.
  function unravel(t){
    const f=ease(.10,.83,t);
    for(let sign of [-1,1]){
      let a=[0,261],b=[0,276];
      for(let i=1;i<=55;i++){
        const v=i/55,phase=v*8-8*t,px=sign*v*f*1090;
        const py=270+v*(140-f*340)+sin(phase)*v*124*f;
        const r=(57+36*sin(phase*1.6))*(1-f*.5)*f;
        c.fillStyle='hsl(40,98%,'+(56+26*cos(phase*1.7))+'%)';
        c.beginPath();c.moveTo(...a);c.lineTo(...b);c.lineTo(px,py+r);c.lineTo(px,py-r);c.fill();
        a=[px,py-r];b=[px,py+r];
      }
    }
  }
  const batch=(typeof window==='undefined'?require('./glitter.js'):lightBatch)(makeCanvas);
  const particles=[],gems=[];
  function plant(level,angle,rad,size,color,shade,delay,kind=0){
    const h=random()*tau;
    const shell=(random()<.61?.88+.12*random():Math.sqrt(random()))*(.985+.041*random());
    particles.push({
      y:level,x:rad*sin(angle),z:rad*cos(angle),size,color,shade,delay,kind,
      hx:Math.pow(sin(h),3)*shell,
      hy:-(13*cos(h)-5*cos(h*2)-2*cos(h*3)-cos(h*4)+2.5)*shell/16,
      depth:random(),seed:random(),phase:random()*tau,
      heat:random(),twist:random()-.5
    })
  }
  // Layered whorls of down-swept boughs. Each branch has a spine and lateral sprays.
  for(let j=0;j<15;j++){
    const level=(j+.7)/15.7,spokes=Math.round(10+level*16);
    for(let b=0;b<spokes;b++){
      let angle=b*tau/spokes+j*2.37;
      const tip=(.072+level*.958)*(.88+random()*.16);
      for(let i=0;i<34;i++){
        const v=Math.sqrt(random()),w=random()-.5,r=v*tip;
        const a=angle+w*(.34-.2*v)+.023*sin(v*7);
        const y=level-.115*(1-v)+v*v*.038+.032*random()-.012*Math.abs(w);
        const tint=random();
        plant(y,a,r,(3.1+random()*4.9),tint<.38?0:tint<.82?1:tint<.96?2:3,.55+.42*random(),random()*.72);
        if(i%6===0)plant(y-.005,a+.02,r,1.4+random()*2.7,random()<.42?5:4,.7+random()*.3,random()*.66,1);
      }
    }
  }
  for(let i=0;i<1980;i++){
    const h=i/1980,angle=tau*(6.75*h)+.38;
    const r=.074+.956*h+random()*.048;
    plant(.026+h*.961+.026*sin(angle*3.0)+(random()-.5)*.021,angle+random()*.041,r,1.5+random()*3.3,i%4===0?6:i%3===0?5:4,1,random()*.45,2);
  }
  for(let j=0;j<10;j++){
    for(let a=0;a<6+j;a++){
      let h=.089+j*.087+random()*.047,theta=tau*(a+.3*random())/(6+j)+j*2.3;
      gems.push({x:sin(theta)*(.073+.925*h),z:cos(theta)*(.073+.925*h),h,diam:14+random()*17+h*10,col:(a+j)%3});
    }
  }
  const baubles=['#b0081e','#f3ab27','#ad001d'].map((col,i)=>sprite(108,124,p=>{
    p.fillStyle='#e8bf71';p.fillRect(45,6,18,14);
    let g=p.createRadialGradient(29,33,3,52,65,53);
    for(const [k,color] of [[0,'#fffcde'],[.12,i===1?'#fffbb2':'#ff7962'],[.43,col],[.86,i===1?'#69310c':'#420013'],[1,i===1?'#ffdc89':'#ff5f44']])g.addColorStop(k,color);
    p.fillStyle=g;p.beginPath();p.arc(54,67,52,0,tau);p.fill();
    p.fillStyle='#ffffed';p.beginPath();p.ellipse(29,39,6,11,.6,0,tau);p.fill();
    for(let j=0;j<43;j++){let x=random()*88-44,y=random()*88-44;if(x*x+y*y<2025)p.fillRect(54+x,67+y,random()*2.6,2.5)}
  }));
  const abs=Math.abs;
  function topper(x,y,r,spin){
    c.save();c.translate(x,y);
    light(0,0,r*5.8,.9+.1*cos(time*5));
    c.scale(.93+.07*cos(spin*2),1);
    for(let j=0;j<10;j++){
      const a=j*PI/5,b=(j+1)*PI/5,r1=(j%2?.421:1)*r,r2=(j%2?1:.421)*r;
      c.beginPath();c.moveTo(0,0);c.lineTo(r1*sin(a),-r1*cos(a));c.lineTo(r2*sin(b),-r2*cos(b));c.closePath();
      c.fillStyle='hsl(42,100%,'+((j%2?54:79)+13*Math.sin(spin*4+j*1.74))+'%)';
      c.fill();c.lineWidth=.95;c.strokeStyle='#fff8cb';c.stroke()
    }
    light(0,0,r*2.6,.95);c.restore()
  }
  function fir(t,turn,scale,finish){
    const sy=146,span=636,radius=253*scale;
    const ca=cos(turn),sa=sin(turn),heart=min(W*.36,248)*(1+.024*sin(time*5));
    const alpha=ease(.68,1.13,t),grow=ease(1.07,3.2,t)*(1-finish);
    const halos=[];
    c.save();
    if(grow>.001){
      stamp(shade,T,782,radius*2.8,113,grow*.91);
      stamp(amber,T,784,radius*2.8,91,grow*.93);
      for(let i=0;i<7;i++){
        let h=(i+1)/7;stamp(shade,T,sy+h*602,(1.89*h+.22)*radius,205,grow*.92)
      }
    }
    for(let n=0;n<particles.length;n++){
      const l=particles[n],X3=l.x*ca+l.z*sa,Z3=l.z*ca-l.x*sa;
      const depth=Z3*radius,pr=1440/(1440-depth);
      let x=T+X3*radius*pr,y=468+(sy+l.y*span-468)*pr;
      let col=l.color,s=l.size*pr*min(1,scale+.22);
      let bright=l.shade*(.66+.34*Z3)*(.73+.27*sin(time*(2.5+1.4*l.heat)+l.phase));
      if(l.kind)bright=clamp(bright*1.9)*(Z3<-.1?.49:1);
      if(t<3.32){
        const age=t-.73-l.delay-.68*(1-l.y);
        if(age<0)continue;
        const v=clamp(age/1.06),w=ease(0,1,v),a=l.y*16+v*8+l.phase*.067;
        const orbit=sin(v*PI)*((83+l.seed*115)*min(1,W/540));
        x=mix(X,x,w)+orbit*cos(a);y=mix(554,y,w)-sin(v*PI)*(90+95*l.heat)+orbit*.32*sin(a);
        s*=min(1,v*5);bright=mix(.84,bright,w);
        if(v<l.seed*.63+.28)col=l.depth<.55?4:5;
      }
      if(finish>0){
        let v=ease(l.seed*.28,.73+l.seed*.27,finish);
        const a=l.phase+v*2.9,dr=sin(PI*v)*(65+l.depth*184);
        x=mix(x,X+heart*l.hx,v)+dr*sin(a);
        y=mix(y,304+heart*l.hy,v)+dr*cos(a);
        if(v>l.heat*.35)col=l.depth<.15?5:l.depth<.3?4:l.depth<.66?10:9;
        bright=mix(bright,(.56+.4*sin(l.phase+time*3))*(.44+l.heat*.63),v);
        s=mix(s,1.1+2.9*l.depth,v)
      }
      batch.add(x,y,s,col,bright*alpha);
      if((l.kind&&n%8===1||finish>.3&&n%85===0)&&bright>.51)
        halos.push(x,y,18+s*4,bright)
    }
    batch.draw(c,W,S);
    c.save();c.globalCompositeOperation='lighter';
    for(let i=0;i<halos.length;i+=4)light(halos[i],halos[i+1],halos[i+2],halos[i+3]*.72);
    c.restore();
    if(grow>.01){
      for(const gem of gems){
        let z=gem.z*ca-gem.x*sa;
        if(z<-.045)continue;
        const pr=1440/(1440-z*radius);
        let x=T+(gem.x*ca+gem.z*sa)*radius*pr,y=468+(sy+span*gem.h-468)*pr;
        const s=gem.diam*pr*scale*grow;
        stamp(baubles[gem.col],x,y,s,s*1.15,grow*ease(-.045,.055,z));
      }
      topper(T,137,min(61,W*.1)*grow,turn);
    }
    c.restore();
  }
  const fireworks=rnd(98);
  function firework(x,y,start,t,r,hue){
    const age=t-start;
    if(age<-.54||age>1.75)return;
    c.save();c.globalCompositeOperation='lighter';
    if(age<0){
      let height=age*age*1780;
      light(x,y+height,38,.9);
      for(let i=0;i<19;i++)light(x+1.2*sin(i),y+height+5*i,12-i*.54,1-i/19);
    } else {
      light(x,y,350,pow(1-clamp(age*2),3));
      for(let j=0;j<fireworks.length;j++){
        const [r0,l,d,e,phase]=fireworks[j],angle=j*2.39996,vy=sin(angle),vx=cos(angle);
        const u=age/(1.2+.55*d);if(u>=1)continue;
        const length=r*(.44+r0*.62);
        const intensity=(1-u*u)*(.74+.26*cos(38*age+phase*42));
        const advance=v=>length*(1-pow(1-v,3));
        const a=advance(u),b=advance(max(0,u-.13));
        let xx=x+a*vx,yy=y+a*vy+80*u*u;
        c.beginPath();c.moveTo(x+b*vx,y+b*vy+80*pow(max(0,u-.13),2));c.lineTo(xx,yy);
        c.strokeStyle='hsla('+(e<.24?45:hue)+',97%,72%,'+intensity*.62+')';c.lineWidth=.75+l*1.48;c.stroke();
        if(j%3===0)light(xx,yy,16,intensity);
      }
    }
    c.restore();
  }
  // Silhouette with independently articulated legs, painted against the moon.
  function flight(u){
    if(u<0||u>1)return;
    const s=min(1,W/624),x=(W+306*s)*u-160*s,y=79+37*cos(5*u);
    c.save();c.translate(x,y);c.scale(s,s);c.rotate(-.085);
    for(let i=0;i<65;i++){
      let d=(i*.017+time*.48)%1;
      light(-82-196*d,17+19*d+sin(67*i)*d*19,15-9*d,(1-d)*.9)
    }
    c.strokeStyle='#ffdd97';c.lineWidth=1.3;c.beginPath();c.moveTo(-58,3);c.quadraticCurveTo(26,30,123,0);c.stroke();
    c.fillStyle='#66152a';c.beginPath();c.moveTo(-116,-15);c.lineTo(-94,1);c.lineTo(-55,0);c.lineTo(-43,-12);c.quadraticCurveTo(-37,20,-62,16);c.lineTo(-101,16);c.closePath();c.fill();c.stroke();
    c.beginPath();c.moveTo(-111,23);c.lineTo(-54,23);c.quadraticCurveTo(-36,23,-36,13);c.moveTo(-94,14);c.lineTo(-91,23);c.moveTo(-65,14);c.lineTo(-62,23);c.stroke();
    function oval(x,y,a,b,r,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,r,0,tau);c.fill()}
    oval(-95,-9,14,16,-.4,'#882337');oval(-73,-9,11,14,.2,'#d62229');oval(-69,-22,8,9,.3,'#f7ddbb');oval(-65,-16,7,9,.3,'#fff8e5');
    c.fillStyle='#e61924';c.beginPath();c.moveTo(-79,-24);c.lineTo(-85,-39);c.lineTo(-61,-25);c.fill();oval(-85,-38,3,3,0,'#fff');
    for(let k=0;k<3;k++){
      c.save();c.translate(-11+61*k,-3+sin(time*5+k)*3);
      const fur='#4c2317';
      oval(0,0,17,7,0,fur);oval(12,-7,5,10,.48,fur);oval(20,-13,7,4,.13,fur);
      c.strokeStyle=fur;c.lineWidth=2.7;c.lineCap='round';
      for(let n=0;n<4;n++){
        const q=sin(time*7.5+k+(n%2)*PI);
        const d=n<2?-1:1;
        c.beginPath();c.moveTo(d*10,2);c.lineTo(d*13+q*6,10);c.lineTo(d*19+q*7,16-5*q*d);c.stroke()
      }
      c.lineWidth=1.5;c.beginPath();c.moveTo(17,-15);c.lineTo(10,-23);c.lineTo(9,-30);c.moveTo(10,-23);c.lineTo(4,-28);c.moveTo(15,-18);c.lineTo(16,-26);c.stroke();
      light(13,-5,13);if(k===2){oval(27,-13,2.4,2.4,0,'#ff5240');light(27,-13,17)}
      c.restore()
    }
    c.restore();
  }
  function tree(t,chosen){
    const gallery=motion.gallery,small=min(1,W/550);
    const finish=ease(20.03,22.24,t);
    // One half turn per portrait. The rotation slows near the front and
    // accelerates at the sides, with both frames visible during the handoff.
    const period=3.44, phase=(t-5.12)/period;
    const sweep=phase*PI+.45*sin(tau*phase);
    const show=gallery?0:ease(4.12,5.32,t)*(1-ease(18.68,19.88,t));
    const spin=gallery?0:(t<5.12?-.12+.12*ease(2.32,4.12,t):t>18.88?2*tau:sweep);
    const turn=(motion.turn||0)+spin+ease(19.88,21.45,t)*2.65+(1-ease(1.1,3.06,t))*3;
    const groupAngle=turn+(t<12?1:-1)*show*3.6;
    const manual=chosen==null?0:(motion.focus??1);
    T=wide?mix(W*.704,X,show):X;
    const frames=[];
    let focus=manual;
    for(let i=0;i<4;i++){
      // All four hang on the branches at the beginning and end.
      if(show<1){
        const bottom=i>=2,side=i%2?-1:1;
        const theta=groupAngle+side*(bottom?.91:1.02)+(bottom?.08:-.035);
        const radius=(bottom?187:124)*small,depth=cos(theta),pr=1440/(1440-radius*depth);
        const v=ease(2.46+i*.15,3.04+i*.15,t)*(1-ease(19.99,20.69,t));
        const z=chosen===i?manual:0;
        const w=(bottom?146:137)*small*pr*(v+.11*sin(v*PI));
        const x=T+sin(theta)*radius*pr;
        const y=456+((bottom?595:359)-456)*pr+sin(time*1.8+i)*3.2-(1-v)*54;
        const r=side*.061+.053*sin(time*1.58+i*2.3)+.035*sin(theta);
        // Suppress the far side of the hanging orbit once its portrait takes over.
        const passed=show>0&&abs(theta-(t<12?0:2*tau))>2.18;
        const alpha=passed?0:ease(-.56,.27,depth)*v;
        if(alpha>.005||z>0)frames.push({i,x:mix(x,wide?W*.272:X,z),y:mix(y,457,z),
          w:mix(w,min(W*.847,478)*1.026,z),r:r*(1-z),alpha:mix(alpha,1,z),
          face:1-.39*(1-ease(-.52,.42,depth))*(1-z),depth:depth+z*2,z});
      }
      if(gallery)continue;
      // Use an unwrapped angle so each portrait only comes forward once.
      const theta=sweep-(i+.5)*PI;
      if(abs(theta)>2.35)continue;
      const depth=cos(theta),side=sin(theta);
      const alpha=ease(-.68,.48,depth);
      if(alpha<.005)continue;
      const radius=min(W*.326,278),pr=1440/(1440-radius*depth);
      const z=1-ease(.15,.84,abs(theta));
      const lean=side*(1-z);
      const centerTime=(phase-i-.5)*period;
      const full=min(W*.826,558)*(1+.024*centerTime);
      const w=mix(158*small*pr,full,z);
      const x=T+radius*pr*side*(1-.945*z);
      const y=mix(458+66*(1-depth)+18*side,503+centerTime*8,z);
      const face=1-(1-z)*(.58*(1-ease(-.5,1,depth)));
      const r=.095*lean+.015*centerTime*z;
      frames.push({i,x,y,w,r,alpha,face,depth,z,centerTime});
      focus=max(focus,z);
    }
    frames.sort((a,b)=>a.depth-b.depth);
    function paintFrame(f){
      const {i,x,y,w,r,alpha,z,face,centerTime}=f;
      if(z>0)light(x,y,w*1.55,.41*z);
      card(i,x,y,w,r,alpha,z,face);
      if(centerTime!=null&&centerTime>-.7&&centerTime<.78){
        c.save();c.globalAlpha=.59*z;
        burst(x,y-w*.59,(centerTime+.7)*1.28,w*.6);c.restore();
      }
    }
    const fade=1-ease(1.68,3,t);
    stamp(assets.village,X,500,max(1777,W),1000);
    c.fillStyle='rgba(1,11,40,'+(.4+.14*fade+.31*finish)+')';c.fillRect(0,0,W,1000);
    const moonX=wide?W*.2:W*.19,moonY=104;
    c.save();c.globalAlpha=.83*(1-finish);stamp(ice,moonX,moonY,209,209,.39);
    const disc=c.createRadialGradient(moonX-10,moonY-13,7,moonX,moonY,45);
    disc.addColorStop(0,'#fffced');disc.addColorStop(.92,'#d9e7ff');disc.addColorStop(1,'#87c6ff');
    c.fillStyle=disc;c.beginPath();c.arc(moonX,moonY,min(44,.075*W),0,tau);c.fill();c.restore();
    flight(gallery?(time%23)/5.8:(t-1.51)/4.6);
    if(wide){
      const a=ease(1.43,2.58,t)*(1-show)*(1-focus)*(1-finish);
      title(W*.251,423,min(W*.387,499),a);
      type('GỬI VỢ TÈO',W*.251,638,19,'bold','#ffe3a5',a,4.8)
    }
    if(!wide&&t<20.6){
      const a=ease(2.54,3.61,t)*(1-show)*(1-focus)*(1-ease(19.7,20.51,t))*(gallery?0:1);
      type('GỬI VỢ TÈO',X,900,21*small,'bold','#ffe5a8',a,4.5);
    }
    if(t<1.8)burst(X,560,t-.34,277*small);
    // Draw far-side frames under the needles and near-side frames on top.
    // Blend across the tangent to avoid a one-frame pop where branches overlap.
    for(const f of frames){
      if(f.z||f.depth>=.2)continue;
      const near=ease(-.2,.2,f.depth);
      const front=f.alpha*near;
      paintFrame({...f,alpha:(f.alpha-front)/(1-front)});
      f.alpha=front;
    }
    fir(t,turn,small,finish);
    for(const f of frames)if(!f.z&&f.alpha>.005)paintFrame(f);
    if(focus>0){
      c.fillStyle='rgba(0,7,27,'+focus*(wide&&gallery?.33:.7)+')';c.fillRect(0,0,W,1000);
      for(const [i,j,s,r,d] of motes){
        const x=i*W+sin(time+d*9)*30,y=(j*1120+1160-13*t)%1120-55;
        stamp(s>.36?amber:ice,x,y,6+75*r,6+75*r,focus*(.14+.22*s))
      }
    }
    for(const f of frames)if(f.z)paintFrame(f);
    if(t>20){
      let a=ease(21.33,22.06,t),k=min(1.13,W/510);
      const cycle=t<26?t:22+(4+(motion.ending||0))%5;
      firework(X-min(W*.36,435),149,22.4,cycle,min(W*.24,159),37);
      firework(X+min(W*.365,442),210,23.25,cycle,min(W*.265,185),350);
      firework(X-min(W*.38,530),323,24.45,cycle,min(W*.23,177),209);
      firework(X+min(W*.31,381),111,25.19,cycle,min(W*.21,148),48);
      const heartW=min(W*.36,248);
      stamp(shade,X,280,heartW*1.5,heartW*1.2,a*.94);
      title(X,280,min(295,W*.445),a);
      type('Chúc vợ Tèo',X,566,38*k,'italic','#ffe4ae',a);
      type('giáng sinh vui vẻ, hạnh phúc',X,626,26*k,'normal','#fffcf5',ease(21.62,22.29,t));
      type('và ngày càng xinh đẹp hehehe',X,674,26*k,'normal','#fffcf5',ease(21.74,22.41,t));
      type('Chồng Tèo',X,760,31*k,'italic','#ffda8a',ease(22.08,22.96,t));
    }
    return max(focus*.99,finish*.85,.38);
  }
  function render(t,clock,chosen=null,input={}){
    motion=input;S=canvas.height/1000;W=canvas.width/S;X=W/2;wide=W>=1140;time=clock;cardRects=[];
    c.setTransform(S,0,0,S,0,0);c.globalAlpha=1;
    const protect=t<1.22?.39:tree(t,chosen);
    if(t<1.22){
      cover(t);
      if(t>0)burst(X,531,t-.18,min(W*.85,547));
    }
    if(t>.61&&t<1.86){
      const a=ease(.64,1.21,t)*(1-ease(1.22,1.84,t));
      c.fillStyle='rgba(255,233,181,'+a+')';c.fillRect(0,0,W,1000);light(X,505,1500*a,a)
    }
    snow(time,false,protect);snow(time,true,protect);
    for(const p of motion.trail||[]){
      const a=clamp(1-p.age/p.life);
      if(p.snow)crystal(p.snow,p.x*W,p.y*1000,p.s*a,a,p.age*3+p.s);
      else light(p.x*W,p.y*1000,p.s*a,a)
    }
    return cardRects.map(d=>({x:d.x/W,y:d.y/1000,w:d.w/W,h:d.h/1000}));
  }
  return render;
}
if(typeof module!=='undefined')module.exports=snowShow;
