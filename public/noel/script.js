'use strict';
const $=s=>document.querySelector(s);
const canvas=$('#scene'),stage=$('#stage'),song=$('#song'),controls=$('#controls'),message=$('#message');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const images={},photos=['IMG_0331','IMG_0409','IMG_0310','IMG_0385'];
let draw,t=-1,now=0,last=0,rects=[],origin=0,photo=null,mode='loading',hideAt=0,muted=false;
const assets=['village','foil','gift','pine','panorama',...photos];
function load(file) {
  return new Promise((resolve,reject)=>{
    const im=new Image();im.onload=()=>{images[file]=im;resolve(im)};im.onerror=reject;
    im.fetchPriority=['village','gift','foil'].includes(file)?'high':'auto';
    im.src=file+'.webp';
  })
}
function size(){
  const box=stage.getBoundingClientRect();
  const ratio=Math.min(window.devicePixelRatio||1,2.35,Math.sqrt(2150000/(box.width*box.height)));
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
  $('#browse').textContent=next==='gallery'?'Lời chúc':'Xem cây thông';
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
function start(){
  photo=null;t=0;origin=performance.now();message.textContent='';
  song.currentTime=0;state('playing');playSound();
}
function pause(){
  if(mode==='playing'){state('paused');song.pause();showControls()}
  else if(mode==='paused'){
    origin=performance.now()-t*1000;state('playing');playSound()
  }
}
function home(){
  t=-1;photo=null;state('ready');song.pause();song.currentTime=0;
}
function frame(timestamp){
  requestAnimationFrame(frame);
  if(document.hidden||timestamp-last<(mode==='playing'?14:30))return;
  if(mode!=='paused'&&(!reduced.matches||mode==='playing'))now+=Math.min(.08,(timestamp-last)/1000);
  last=timestamp;
  if(mode==='playing'){
    if(timestamp>hideAt)controls.classList.add('asleep');
    t=(timestamp-origin)/1000;
    if(t>=26){t=26;state('end')}
  }
  rects=draw(t,now+3.5,photo);
}
$('#replay').onclick=start;
$('#pause').onclick=pause;
$('#home').onclick=home;
$('#sound').onclick=()=>{setMuted(!muted);if(mode==='playing'&&!muted&&song.paused){song.currentTime=t;playSound()}showControls()};
$('#browse').onclick=()=>{
  photo=null;
  if(mode==='gallery'){state('end');t=26}
  else {state('gallery');t=4.15}
};
canvas.onclick=e=>{
  if(mode==='ready'){start();return}
  if(mode==='playing'){if(controls.classList.contains('asleep'))showControls();else pause();return}
  if(mode==='paused'){pause();return}
  if(mode==='photo'){$('#browse').click();return}
  if(mode!=='gallery')return;
  let x=e.clientX/canvas.clientWidth,y=e.clientY/canvas.clientHeight;
  let i=rects.findIndex(d=>d&&Math.abs(d.x-x)<d.w*.57&&Math.abs(d.y-y)<d.h*.56);
  if(i<0)return;
  photo=i;state('photo');
};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')home();
  if((e.key===' '||e.key==='Enter')&&(document.activeElement===document.body||document.activeElement===canvas)){e.preventDefault();if(mode==='ready'||mode==='end')start();else pause()}
  if(mode==='gallery'||mode==='photo'){
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      photo=((photo??-1)+(e.key==='ArrowLeft'?-1:1)+4)%4;state('photo');
    }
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
