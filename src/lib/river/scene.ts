import * as T from "three";
import { CHAPTERS } from "@/data/portfolio";
import { buildJunk, buildFlock } from "./boat";
import { buildDrift } from "./shore";
import { makeLake } from "./water";
import { advance, initialCourse, reach } from "./course";

const { lerp, smoothstep } = T.MathUtils;
const shorelines = [.721,.733,.685,.669,.724];
const at = (values: number[], progress:number) => {
  const i=Math.floor(progress);
  return lerp(values[i], values[i+1] ?? values[i], smoothstep(progress-i,0,1));
};

export function createRiver(canvas: HTMLCanvasElement, progress: {current:number}, onReady:()=>void) {
  const context = canvas.getContext("webgl2", {alpha:false, antialias:true, powerPreference:"low-power"});
  if (!context) {
    onReady();
    return;
  }
  const renderer=new T.WebGLRenderer({canvas,context,alpha:false,antialias:true});
  renderer.autoClear=false;
  const scene=new T.Scene();
  const camera=new T.PerspectiveCamera(44,1,.1,120);
  const target=new T.WebGLRenderTarget(1,1);
  const loader=new T.TextureLoader();
  const maps: T.Texture[]=[];
  let stopped=false, frame=0, last=0, time=0;
  const course=initialCourse(progress.current);
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer=new T.Vector2(), aim=new T.Vector2();
  const {boat,wind}=buildJunk();
  const flock=buildFlock();
  const drift=buildDrift();
  const sunlight=new T.DirectionalLight(0xffe0bc,2.15);
  const cabinLight=new T.PointLight(0xff8b28,0,3,2);
  cabinLight.position.set(1.9,1.53,.84);
  const portLight=cabinLight.clone();
  portLight.position.z=-.84;
  boat.add(cabinLight,portLight);
  const gold=new T.Color(0xff9863), moon=new T.Color(0x91bfff);
  const skyBlue=new T.Color(0x89afff), blueHour=new T.Color(0xaca1ed);
  sunlight.position.set(-6,8,3);
  const fill=new T.HemisphereLight(0xffedd4,0xa6d9dc,1.77);
  scene.add(boat,flock,drift.particles,sunlight,fill);

  function request() {
    if(!stopped && !canvas.hidden && !document.hidden && !frame && !context?.isContextLost()) frame=requestAnimationFrame(render);
  }
  const ready=new Set<number>();
  const first=Math.round(progress.current);
  const order=CHAPTERS.map((_,i)=>i).sort((a,b)=>Math.abs(a-first)-Math.abs(b-first));
  for(const i of order){
    const tex=loader.load("/river/"+CHAPTERS[i].scene+".webp",()=>{
      if(stopped) return;
      ready.add(i);
      request();
    },undefined,()=>{
      if(stopped) return;
      canvas.hidden=true;
      lost();
      onReady();
    });
    tex.minFilter=T.LinearFilter;
    tex.generateMipmaps=false;
    maps[i]=tex;
  }
  const background=new T.Scene();
  const {screen,uniforms:u}=makeLake(target.texture,maps[0],maps[maps.length-1]);
  background.add(screen);
  let resolution=1, slowFrames=0;
  function resize(){
    const w=canvas.clientWidth, h=canvas.clientHeight;
    if(!w||!h) return;
    camera.aspect=w/h;
    const dpr=resolution*Math.min(devicePixelRatio, 1.5,Math.sqrt(1850000/(w*h)));
    renderer.setSize(Math.round(w*dpr),Math.round(h*dpr),false);
    target.setSize(Math.ceil(w*dpr*.55),Math.ceil(h*dpr*.55));
    request();
  }
  function move(e:PointerEvent){
    if(e.pointerType==="mouse") aim.set(e.clientX/innerWidth-.5,e.clientY/innerHeight-.5);
  }
  const observer=new ResizeObserver(resize);
  observer.observe(canvas);
  let covered=false;
  let pauseTimer:number|undefined;
  const themeObserver=new MutationObserver(()=>{
    window.clearTimeout(pauseTimer);
    if(canvas.dataset.covered==="true"){
      // Finish the CV entrance before parking the renderer. The canvas
      // and course stay alive for an immediate return to the same frame.
      pauseTimer=window.setTimeout(()=>{ covered=true; },reduced.matches?0:480);
    } else if(covered) {
      covered=false;
      last=0;
    }
    request();
  });
  themeObserver.observe(canvas,{attributes:true,attributeFilter:["data-theme","data-covered"]});
  let dark=0;
  function resume(){
    last=0;
    request();
  }
  document.addEventListener("visibilitychange",resume);
  window.addEventListener("pointermove",move);
  window.addEventListener("scroll",request,{passive:true});
  reduced.addEventListener("change",request);
  const clipping=[new T.Plane(new T.Vector3(0,1,0),.01)];
  const noPlanes:T.Plane[]=[];

  function render(now:number) {
    frame=0;
    if(stopped||covered||!canvas.isConnected||document.hidden||!ready.size) return;
    if(!last){
      if(!ready.has(Math.round(progress.current))) return;
      if(canvas.dataset.theme==="dark" && progress.current<.64 && !ready.has(maps.length-1)) return;
      course.p=progress.current;
    }
    const elapsed=last ? (now-last)/1000 : 0;
    const dt=Math.min(elapsed,.08);
    last=now;
    if(!reduced.matches && elapsed>0){
      slowFrames=Math.max(0,slowFrames+(elapsed>.029 ? 1 : -1));
      if(slowFrames>=24 && resolution>.69){
        resolution*=.82;
        slowFrames=0;
        resize();
      }
    }
    const goal=Number.isFinite(progress.current) ? progress.current : course.p;
    advance(course,goal,dt,reduced.matches);
    const {p,x,z,travel,heading}=course;
    const chapter=Math.floor(p), next=Math.min(chapter+1,maps.length-1);
    const near=ready.has(chapter) ? chapter : ready.values().next().value!;
    const far=ready.has(next) ? next : near;
    const t=p-chapter;
    const preference=canvas.dataset.theme==="dark"?1:0;
    // Keep one reversible clock for the shader, lanterns and directional lights.
    const step=reduced.matches||!dt ? 1 : Math.min(.16,elapsed)/2.45;
    dark+=T.MathUtils.clamp(preference-dark,-step,step);
    if(canvas.hasAttribute("data-night")!==(dark>=.39)) {
      canvas.toggleAttribute("data-night",dark>=.39);
    }
    const daylight=1-smoothstep(p,2.3,3);
    const dusk=smoothstep(dark,.02,.38)*(1-smoothstep(dark,.38,.72));
    const sunset=Math.max(dusk*daylight,smoothstep(p,2,2.51)*(1-smoothstep(p,2.51,3.26))*(1-dark));
    const evening=lerp(smoothstep(p,2.28,3.05),1,smoothstep(dark,.3,.78));
    const night=lerp(smoothstep(p,3.03,4),1,smoothstep(dark,.56,.98));
    if(!reduced.matches){
      time+=Math.min(dt,.075);
      pointer.lerp(aim,1-Math.exp(-dt*2.3));
    } else pointer.set(0,0);

    const a=camera.aspect;
    const mobile=a<=1?1:0;
    const horizon=lerp(.643,.727,mobile)-.025*Math.sin(p*Math.PI*.5)+pointer.y*.005;
    // Keep the title clear with an asymmetric view. Let the boat cross
    // the frame along its course instead of pinning the hull to the lens.
    const distance=mobile ? Math.max(34,14/a) : Math.max(22.8,30/a);
    const center=mobile ? .5 : lerp(.765,.726,smoothstep(a,1,1.65));
    const swing=mobile ? .182 : lerp(.066,.1,smoothstep(a,1,1.65));
    const cameraX=x-(x/reach)*swing*.80805*distance*a;
    const shift=(center-.5)*.80805*a;
    const cameraY=at([2.82,3.21,2.58,2.94,2.51],p)+pointer.y*.15;
    camera.position.set(cameraX,cameraY,z+distance);
    // An off-axis frustum keeps verticals upright as the camera rises.
    camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[8]=1-2*center;
    camera.projectionMatrix.elements[9]=2*horizon-1;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();

    const swell=time*1.43+travel*.27;
    wind(time,heading);
    boat.position.set(x,.052*Math.sin(swell)+.015*Math.sin(swell*1.63),z);
    boat.rotation.set(.034*Math.sin(swell-.55)-.045*x/reach,heading,.018*Math.cos(swell*.86),"YXZ");
    flock.position.set(cameraX-shift*43+(3.2+Math.sin(time*.11+p*5)*2+evening*22)*a,
      lerp(12,8,mobile)+1.4*Math.cos(time*.22+p*5),camera.position.z-43);
    flock.rotation.y=Math.sin(time*.18+p*3)*.75;
    flock.children.forEach((bird,i)=>{
      bird.children[0].rotation.z=-(bird.children[1].rotation.z=.44*Math.sin(time*3.7+i*7)+.08);
      bird.rotation.z=.28*Math.sin(time*.8+i);
    });
    drift.update(time,p,a,camera.position,shift,night);
    sunlight.color.set(0xffedd0).lerp(gold,sunset).lerp(moon,evening);
    sunlight.position.set(-6,8-6*sunset,3).add(boat.position);
    sunlight.target=boat;
    sunlight.intensity=2.32-.45*sunset-1.31*evening-.25*night;
    fill.intensity=1.76-.6*evening-.24*night;
    fill.color.set(0xfff3e2).lerp(blueHour,evening).lerp(skyBlue,night);
    cabinLight.intensity=.12+3.25*lerp(smoothstep(p,2.36,2.96),1,smoothstep(dark,.47,.71))+.55*night;
    portLight.intensity=cabinLight.intensity;

    u.landscape.value=maps[near]; u.destination.value=maps[far];
    u.coast.value.set(shorelines[near],shorelines[far]);
    u.blend.value=smoothstep(t,.04,.96);
    u.horizon.value=horizon;
    u.center.value=center;
    u.dark.value=dark;
    u.daylight.value=daylight;
    u.bay.value=1-smoothstep(p,.29,.64);
    u.speed.value=course.speed;
    u.aspect.value=a;
    const sy=lerp(1.044,1.83,mobile);
    u.scale.value.set(Math.min(.945,sy*a/1.777),sy);
    u.offset.value.set(.011-.026*(1-Math.exp(-travel/53))+.003*cameraX-.005*pointer.x,0);
    u.time.value=time;
    u.mobile.value=mobile;
    u.night.value=night;
    u.sunset.value=sunset;
    u.travel.value=travel;
    u.twilight.value=evening;
    u.eye.value.copy(camera.position);
    u.boat.value.copy(boat.position);
    u.heading.value=boat.rotation.y;

    camera.position.y=-cameraY;
    renderer.clippingPlanes=clipping;
    renderer.setRenderTarget(target);
    renderer.setClearColor(0x000000,0);
    renderer.clear();
    renderer.render(scene,camera);
    camera.position.y=cameraY;
    renderer.setRenderTarget(null);
    renderer.clippingPlanes=noPlanes;
    renderer.clear();
    renderer.render(background,camera);
    renderer.clippingPlanes=clipping;
    renderer.render(scene,camera);
    if(canvas.style.opacity!=="1"){
      canvas.style.opacity="1";
      canvas.dataset.ready="";
      onReady();
    }
    if(!reduced.matches) request();
  }
  const lost=()=>{
    delete canvas.dataset.ready;
    delete canvas.dataset.night;
    canvas.style.opacity="0";
    cancelAnimationFrame(frame);
    frame=0;
  };
  canvas.addEventListener("webglcontextlost",lost);
  canvas.addEventListener("webglcontextrestored",request);
  resize();
  return ()=>{
    stopped=true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.clearTimeout(pauseTimer);
    themeObserver.disconnect();
    reduced.removeEventListener("change",request);
    window.removeEventListener("scroll",request);
    window.removeEventListener("pointermove",move);
    document.removeEventListener("visibilitychange",resume);
    canvas.removeEventListener("webglcontextlost",lost);
    canvas.removeEventListener("webglcontextrestored",request);
    target.dispose();
    maps.forEach(m=>m.dispose());
    for(const root of [scene,background]) root.traverse(node=>{
      if(node instanceof T.Mesh || node instanceof T.Points){
        node.geometry.dispose();
        node.material.dispose();
        if(node instanceof T.InstancedMesh) node.dispose();
      }
    });
    renderer.dispose();
  };
}
