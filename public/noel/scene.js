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
  let W,X,S,wide,T,Z,time,cardRects=[];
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
      let y=(((v*1140+t*(foreground?33+z*46:14+z*40))%1140)+1140)%1140-70;
      let a=(.5+.5*h)*(.78+.22*sin(t*1.6+d*9));
      const edge=ease(W*.29,W*.465,Math.abs(x-X));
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
    const b=753+210*exit-bounce(t)*10;
    const width=299*k*zoom,unit=width/960;
    const pulse=.5+.5*sin(time*2.15);
    stamp(shade,X,756,width*1.6,74,.87);
    stamp(amber,X,748,width*2,127,.8);
    stamp(amber,X,570,width*2.55,width*2.2,.41+pulse*.19);
    c.save();c.translate(X,b);c.scale(unit,unit);
    c.drawImage(assets.gift,0,546,1254,708,-626,-695,1254,708);
    light(0,-645,300+lift*2000,lift*1.4);
    c.translate(0,-622-lift*1050);c.rotate(-.41*lift+.011*sin(time*2.15)*(1-lift)+.038*sin(t*38)*ease(0,.15,t)*(1-lift));
    c.translate(0,-512-3*pulse);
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
        p.fillStyle=col;p.beginPath();p.roundRect(n,n,900-2*n,1168-2*n,max(1,28-n*.62));p.fill()
      }
      rect(0,'#62300e');rect(4,'#ffeb9a');rect(9,g);rect(24,'#65350d');rect(29,'#fff6c3');rect(34,g);rect(42,'#fff7e6');rect(52,'#b67932');
      p.drawImage(assets[imageKeys[i]],55,57,790,1054);
    })
  }
  function card(i,x,y,w,r,alpha,focus){
    if(alpha<.005)return;
    let h=w*1168/900;
    cardRects[i]={x,y,w,h};
    c.save();c.translate(x,y);c.rotate(r);c.globalAlpha=clamp(alpha);
    if(focus<.95){
      let k=1-focus,wire=47*k;
      c.lineWidth=2;c.strokeStyle='#ffde88';
      c.beginPath();c.moveTo(0,-h/2);c.lineTo(0,-h/2-wire);c.stroke();
      light(0,-h/2-wire,28);
      c.fillStyle='#ffeeba';c.beginPath();c.arc(0,-h/2-wire,3.5,0,tau);c.fill();
    }
    stamp(shade,0,12,w*1.5,h*1.44,.9);
    stamp(framed(i),0,0,w,h);
    const ribbon=w*(.36-.13*focus);
    c.drawImage(assets.foil,320,920,615,334,-ribbon/2,-h/2-ribbon*.225,ribbon,ribbon*.543);
    light(w*.46,-h*.48,32+18*focus,.58+.39*sin(time*3+i));
    c.restore()
  }
  function tree(t,chosen){
    const begin=4.6,period=3.87;
    const index=chosen==null?Math.floor((t-begin)/period):chosen;
    let valid=index>=0&&index<4;
    let u=chosen==null?(t-begin)/period-index:.52;
    let focus=valid?ease(0,.22,u)*(1-ease(.76,1,u)):0;
    const end=ease(21,22.24,t);
    const tiny=min(W/530,1);
    T=wide?W*.711:X;Z=wide?1.13:1;
    const scale=(wide?1.09:1)*min(1,W/518);
    const star=wide?76:82;
    const width=wide?max(1777,W*1.25):max(563,W);
    const center=wide?T-width*.261:X;
    const offset=wide?137:105;
    const anchor=[[-offset,359,-.092],[offset,382,.107],[-offset*1.34,620,.083],[offset*1.34,638,-.079]];
    const ww=(wide?180:159)*tiny;
    let f=valid?anchor[index]:[0,0,0];
    const camera=1.01+focus*.077+.12*(1-ease(1.29,3.9,t))+.009*sin(t*.85);
    const cx=focus*f[0]*scale,cy=focus*(f[1]-500);
    c.save();c.translate(T,500);c.scale(camera,camera);c.translate(-T-cx*.12,-500-cy*.13);
    stamp(wide?assets.panorama:assets.pine,center,500,width,1000);
    c.save();c.globalCompositeOperation='lighter';
    light(T,star,211+63*sin(time*2.88),.81);
    for(const [i,j,s,r,k] of points){
      const y=164+i*617;const x=T+(j-.5)*(y-64)*.746*Z;
      const a=.18+.74*pow(.5+.5*sin(time*(2+r*3.8)+k*37),3);
      light(x,y,16+41*s,a)
    }
    c.restore();
    if(wide) {
      const a=(1-focus)*(1-end);
      title(W*.267,426,min(W*.39,552),a);
      type('GỬI VỢ TÈO',W*.267,675,21,'bold','#ffe4a4',a,6);
    }
    const position=i=>{
      const [xx,y,angle]=anchor[i];return [T+xx*scale,y,angle+.035*sin(i*1.4+time*1.52)];
    };
    for(let i=0;i<4;i++){
      if(valid&&i===index)continue;
      const v=ease(1.77+i*.29,2.48+i*.29,t);
      if(v<=0)continue;
      const [x,y,r]=position(i);
      card(i,x,y-(1-v)*61,ww*(v+.17*sin(v*PI)),r+(1-v)*.19,v,0);
    }
    c.restore();
    if(focus>0){
      c.fillStyle='rgba(2,9,29,'+(focus*(wide?.36:.68))+')';c.fillRect(0,0,W,1000);
      for(const [i,j,s,r,d] of motes){
        let x=i*W+sin(t+d*9)*30,y=(j*1120+1160-13*t)%1120-55;
        stamp(s>.36?amber:ice,x,y,6+75*r,6+75*r,focus*(.14+.22*s))
      }
    }
    if(valid){
      const x0=T+(f[0]*scale-cx*.12)*camera,y0=500+(f[1]-500-cy*.13)*camera;
      const dest=wide?W*.286:X;
      const full=min(W*(wide?.461:.845),552)*(1+.062*u);
      const x=mix(x0,dest,focus);
      const y=mix(y0,504+(u-.5)*23,focus);
      const angle=mix(f[2]+.035*sin(index*1.4+time*1.52),.038*(u-.5),focus);
      const w=mix(ww*camera,full,focus);
      if(focus>0)light(x,y,w*1.7,.46*focus);
      card(index,x,y,w,angle,1,focus);
      if(u>.04&&u<.45)burst(x,y,(u-.04)*4,w*.67);
    }
    if((t>1.35&&t<4.44)||(t>=19.68&&t<22.62)){
      let progress=t<5?(t-1.35)/2.44:(t-19.68)/2.28;
      c.save();c.globalCompositeOperation='lighter';
      for(let i=0;i<106;i++){
        let d=progress-i/380;
        if(d<0||d>1)continue;
        const q=t<5?d:1-d;
        const angle=q*8.7*PI,swirl=(.028+q*.47)*min(595,W)*Z;
        const x=T+swirl*sin(angle),y=star+q*718-14*cos(angle);
        const [a,b,s]=sparks[i];
        light(x+(a-.5)*i*.32,y+(b-.5)*i*.33,i?5+22*s:78,1-i/106);
      }
      c.restore()
    }
    if(end>0){
      c.fillStyle='rgba(0,13,37,'+end*.83+')';c.fillRect(0,0,W,1000);
      let k=min(1.13,W/510),a=ease(21.34,22.56,t);
      title(X,285+30*(1-a),min(425,W*.715),a);
      type('Vợ Tèo ơi,',X,475,41*k,'italic','#ffe3a2',a);
      const lines=['Chúc em Giáng sinh vui vẻ nhé!','Mong em luôn khỏe mạnh, cười nhiều','và làm được những điều mình thích.'];
      lines.forEach((line,i)=>type(line,X,548+i*44,k*23,'normal','#fffcf5',ease(21.81+i*.12,22.55+i*.12,t)));
      type('Chồng Tèo',X,728,34*k,'italic','#ffda8a',ease(22.23,23.15,t));
      burst(X,325,t-21.22,min(W*.69,490));
    }
    return max(focus*.99,end*.84);
  }
  function render(t,clock,chosen=null){
    S=canvas.height/1000;W=canvas.width/S;X=W/2;wide=W>=875;time=clock;cardRects=[];
    c.setTransform(S,0,0,S,0,0);c.globalAlpha=1;
    let protect=.38;
    if(t<1.38)cover(t);
    else protect=tree(t,chosen);
    snow(time,false,protect);
    if(t>0&&t<2.7){
      burst(X,530,t-.24,min(W*.85,626));
      const a=ease(.57,1.37,t)*(1-ease(1.38,2.15,t));
      c.fillStyle='rgba(255,238,195,'+a+')';c.fillRect(0,0,W,1000);
      light(X,505,1680*a,a)
    }
    snow(time,true,protect);
    return cardRects.map(d=>({x:d.x/W,y:d.y/1000,w:d.w/W,h:d.h/1000}));
  }
  return render;
}
if(typeof module!=='undefined')module.exports=snowShow;
