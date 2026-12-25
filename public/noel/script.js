'use strict';
const $=s=>document.querySelector(s);
const canvas=$('#scene'),stage=$('#stage'),song=$('#song'),controls=$('#controls'),message=$('#message');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const images={},photos=['IMG_0331','IMG_0409','IMG_0310','IMG_0385'];
let draw,t=-1,now=0,last=0,rects=[],origin=0,photo=null,mode='loading',hideAt=0,muted=false;
const assets=['village','foil','gift',...photos];
const motion={turn:0,drift:0,trail:[],focus:0,ending:0,gallery:false};
const exploring=()=>mode==='gallery'||mode==='photo';
let pointer=null,speed=0,wind=0,tilt=0,rest=0,returnToShow=false,zoom=0;
function load(file) {
  return new Promise((resolve,reject)=>{
    const im=new Image();im.onload=()=>{images[file]=im;resolve(im)};im.onerror=reject;
    im.fetchPriority=['village','gift','foil'].includes(file)?'high':'auto';
    im.src=file+'.webp';
  })
}
function size(){
  const box=stage.getBoundingClientRect();
  const ratio=Math.min(window.devicePixelRatio||1,2.25,Math.sqrt(1520000/(box.width*box.height)));
  canvas.width=Math.round(box.width*ratio);canvas.height=Math.round(box.height*ratio);
}
function state(next){
  mode=next;stage.dataset.state=mode;
  canvas.setAttribute('role',next==='ready'?'button':'img');
  canvas.tabIndex=next==='ready'?0:-1;
  controls.hidden=next==='ready'||next==='loading';
  $('#pause').hidden=!['playing','paused'].includes(next);
  $('#pause').classList.toggle('paused',next==='paused');
  $('#pause').setAttribute('aria-label',next==='paused'?'Tiếp tục':'Tạm dừng');
  $('#sound').hidden=['gallery','photo','end'].includes(next);
  $('.actions').hidden=!['gallery','photo','end'].includes(next);
  $('#browse').textContent=next==='gallery'?(returnToShow?'Tiếp tục':'Lời chúc'):'Xem cây thông';
  $('#guide').hidden=next!=='gallery';
  if(next==='photo')canvas.setAttribute('aria-label','Ảnh '+(photo+1)+' của Vợ Tèo. Chạm để thu nhỏ');
  if(next==='end')canvas.setAttribute('aria-label','Trái tim ánh sáng và pháo hoa');
  controls.classList.toggle('asleep',next==='playing');
  if(next==='end')message.textContent='Vợ Tèo ơi, chúc em Giáng sinh vui vẻ nhé! Mong em luôn khỏe mạnh, cười nhiều và làm được những điều mình thích. Chồng Tèo.';
  if(next==='ready')canvas.setAttribute('aria-label','Mở hộp quà và phát nhạc');
  if(next==='playing'||next==='gallery')canvas.setAttribute('aria-label','Cây thông Noel treo bốn ảnh của Vợ Tèo');
}
function showControls(){
  controls.classList.remove('asleep');
  hideAt=performance.now()+2450;
}
function setMuted(v){
  muted=v;song.muted=v;$('#sound').classList.toggle('muted',v);
  $('#sound').setAttribute('aria-label',v?'Bật nhạc':'Tắt nhạc');
}
function playSound(){
  song.play().catch(()=>{if(mode==='playing'){setMuted(true);showControls()}});
}
function reset(){
  photo=null;pointer=null;speed=0;zoom=0;returnToShow=false;message.textContent='';
  Object.assign(motion,{turn:0,focus:0,ending:0,gallery:false});
  song.currentTime=0;
}
function start(){
  reset();t=0;origin=performance.now();state('playing');playSound();
}
function resume(){
  origin=performance.now()-t*1000;state('playing');playSound();
}
function pause(){
  if(mode==='playing'){state('paused');song.pause();showControls()}
  else if(mode==='paused')resume()
}
function home(){
  if(!draw)return;
  song.pause();reset();motion.trail=[];t=-1;state('ready');
}
function explore(){
  returnToShow=mode==='playing'||mode==='paused';
  if(returnToShow){
    song.pause();
    const u=Math.max(0,Math.min(1,(t-2.32)/2.8));
    motion.turn=t<5.12?-.12+.12*u*u*(3-2*u):2*Math.PI*Math.min(1,(t-5.12)/13.92);
  }else motion.turn=0;
  rest=now+3;speed=0;photo=null;motion.focus=zoom=0;state('gallery');
}
function viewPhoto(i){
  speed=0;photo=i;state('photo')
}
function browse(){
  if(mode==='photo'){state('gallery');rest=now+3;return}
  if(mode!=='gallery'){explore();return}
  motion.turn=0;photo=null;speed=0;motion.focus=zoom=0;
  if(returnToShow)resume();
  else {state('end');t=26}
}
const tiltBtn=$('#tilt');
let noteTimeout;
function notify(text){
  $('#note').textContent=text;$('#note').hidden=false;clearTimeout(noteTimeout);
  noteTimeout=setTimeout(()=>$('#note').hidden=true,2500)
}
function listenTilt(){
  tiltBtn.hidden=true;
  window.addEventListener('deviceorientation',event=>{
    const angle=screen.orientation?.angle??window.orientation??0;
    const v=angle%180?event.beta:event.gamma;
    if(v==null||reduced.matches)return;
    const sign=angle===180||angle===270||angle===-90?-1:1;
    tilt=sign*Math.sign(v)*Math.min(1,Math.max(0,(Math.abs(v)-3)/25));
  },{passive:true});
}
if(window.DeviceOrientationEvent&&navigator.maxTouchPoints>0){
  if(typeof window.DeviceOrientationEvent.requestPermission==='function'){
    tiltBtn.hidden=false;
    tiltBtn.onclick=async()=>{
      try{
        if(await window.DeviceOrientationEvent.requestPermission()==='granted'){
          listenTilt();notify('Nghiêng máy để đổi hướng tuyết');return
        }
      }catch{}
      tiltBtn.hidden=true;notify('Bạn vẫn có thể vuốt để chơi với tuyết')
    };
  }else listenTilt()
}
function sparkle(x,y,burst){
  if(reduced.matches)return;
  for(let i=0;i<(burst?22:3);i++){
    const a=Math.random()*6.283,v=(burst?64:9)+Math.random()*(burst?179:39);
    motion.trail.push({x,y,s:16+Math.random()*32,age:0,life:(burst?.6:.23)+Math.random()*.53,
      dx:Math.cos(a)*v,dy:Math.sin(a)*v-39,snow:burst&&i%3===0?1+i%7:0})
  }
  if(motion.trail.length>112)motion.trail.splice(0,motion.trail.length-112)
}
function move(dt){
  wind+=(tilt*141-wind)*(1-Math.exp(-dt*5));
  motion.drift+=wind*dt;
  motion.trail=motion.trail.filter(p=>{
    p.age+=dt;p.x+=p.dx*dt*canvas.height/canvas.width/1000;p.y+=p.dy*dt/1000;p.dy+=dt*175;
    return p.age<p.life
  });
  if(mode==='end')motion.ending+=dt;
  motion.gallery=exploring();
  if(motion.gallery){
    zoom=Math.max(0,Math.min(1,zoom+(mode==='photo'?1:-1)*dt*2.65));
    motion.focus=zoom*zoom*(3-2*zoom);
    if(zoom===0)photo=null;
    if(!pointer&&photo===null){
      if(now>rest&&!reduced.matches){
        // Let the four portraits settle back into view when the drag ends.
        const center=Math.round(motion.turn/(2*Math.PI))*2*Math.PI;
        const target=center+.14*Math.sin((now-rest)*.86);
        speed+=(Math.min(1.5,Math.max(-1.5,(target-motion.turn)*2))-speed)*(1-Math.exp(-dt*6))
      }
      else speed*=Math.exp(-dt*5.2);
      motion.turn+=speed*dt
    }
  }
}
function frame(timestamp){
  requestAnimationFrame(frame);
  if(document.hidden||timestamp-last<(mode==='playing'||pointer||motion.trail.length||exploring()?14:30))return;
  const dt=Math.min(.08,(timestamp-last)/1000);last=timestamp;
  if(mode!=='paused'&&(!reduced.matches||mode==='playing'))now+=dt;
  if(mode==='playing'){
    if(timestamp>hideAt)controls.classList.add('asleep');
    t=Math.max(t,(timestamp-origin)/1000);
    // Correct drift without holding up the show when media playback is unavailable.
    if(song.currentTime>0&&!song.paused&&Math.abs(song.currentTime-t)<.7){
      origin+=(t-song.currentTime)*90;
    }
    if(t>=26){t=26;song.pause();state('end')}
  }
  move(dt);
  rects=draw(motion.gallery?4.4:t,now+3.5,photo,motion);
}
$('#replay').onclick=start;
$('#pause').onclick=pause;
$('#home').onclick=home;
$('#sound').onclick=()=>{setMuted(!muted);if(mode==='playing'&&!muted&&song.paused){song.currentTime=t;playSound()}showControls()};
$('#browse').onclick=browse;
function tap(x,y){
  if(mode==='ready'){start();return}
  if(mode==='photo'){browse();return}
  const i=rects.findIndex(d=>d&&Math.abs(d.x-x)<d.w*.53&&Math.abs(d.y-y)<d.h*.53);
  if(i>=0&&(mode==='gallery'||((mode==='playing'||mode==='paused')&&((t>=3.34&&t<5.14)||(t>=19&&t<19.7))))){
    if(mode!=='gallery')explore();
    viewPhoto(i);return
  }
  if(mode==='playing'){if(controls.classList.contains('asleep'))showControls();else pause()}
  else if(mode==='paused')pause()
}
canvas.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||mode==='loading')return;
  canvas.setPointerCapture(e.pointerId);
  pointer={id:e.pointerId,x:e.clientX,y:e.clientY,last:e.clientX,stamp:e.timeStamp,moved:false};
  speed=0;
  sparkle(e.clientX/canvas.clientWidth,e.clientY/canvas.clientHeight,true)
};
canvas.onpointermove=e=>{
  const p=pointer;if(!p||p.id!==e.pointerId)return;
  const dx=e.clientX-p.last,dy=e.clientY-p.y;
  if(!p.moved&&Math.hypot(e.clientX-p.x,dy)<7)return;
  p.moved=true;
  if((mode==='playing'||mode==='paused')&&t>=3.38&&t<19.7&&Math.abs(e.clientX-p.x)>Math.max(8,Math.abs(dy)))explore();
  if(mode==='gallery'){
    const angle=dx/canvas.clientWidth*5.5;
    speed=.42*speed+.58*Math.max(-6,Math.min(6,angle*1000/Math.max(9,e.timeStamp-p.stamp)));
    motion.turn+=angle;rest=now+4
  }
  sparkle(e.clientX/canvas.clientWidth,e.clientY/canvas.clientHeight,false);
  p.last=e.clientX;p.stamp=e.timeStamp;
};
canvas.onpointerup=e=>{
  const p=pointer;if(!p||p.id!==e.pointerId)return;
  pointer=null;if(e.timeStamp-p.stamp>100||reduced.matches)speed=0;
  if(!p.moved)tap(e.clientX/canvas.clientWidth,e.clientY/canvas.clientHeight)
};
canvas.onlostpointercapture=canvas.onpointercancel=()=>{pointer=null};
canvas.onclick=e=>{if(e.detail===0&&mode==='ready')start()};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')home();
  if((e.key===' '||e.key==='Enter')&&(document.activeElement===document.body||document.activeElement===canvas)){
    e.preventDefault();if(mode==='ready'||mode==='end')start();else if(exploring())browse();else pause()
  }
  if(exploring()&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){
    const delta=e.key==='ArrowLeft'?-1:1;
    viewPhoto(((photo??(delta<0?0:-1))+delta+4)%4)
  }
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='playing')pause()});
window.addEventListener('resize',size);size();
const faces=['italic 26px Lora','normal 24px Lora','bold 19px Mont'].map(f=>document.fonts.load(f).catch(()=>[]));
Promise.all([...assets.map(load),...faces]).then(()=>{
  draw=snowShow(canvas,images,(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h}));
  draw(-1,3.5);$('#load').hidden=true;
  state('ready');requestAnimationFrame(frame);
}).catch(()=>{
  const b=document.createElement('button');b.textContent='Tải lại món quà';b.onclick=()=>location.reload();$('#load').replaceChildren(b);
});
