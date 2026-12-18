import * as T from "three";

export function buildDrift() {
  const geometry = new T.OctahedronGeometry(1);
  const particles = new T.InstancedMesh(geometry,new T.MeshBasicMaterial(),90);
  particles.frustumCulled = false;
  const matrix = new T.Object3D();
  const gold=new T.Color("#ffd896"), rust=new T.Color("#e75912");
  function update(time:number,progress:number,aspect:number,cam:T.Vector3,shift:number,dark:number) {
    const autumn = Math.max(0,1-Math.abs(2-progress)*1.7);
    const evening = Math.max(dark,T.MathUtils.smoothstep(progress,2.6,3.4));
    const color = rust.clone().lerp(gold,evening);
    for(let i=0;i<particles.count;i++) {
      const d=4+((i*3.1361+cam.z)%24+24)%24;
      const x=Math.sin(i*38.49+time*.04)*d*aspect*.46;
      const y=(Math.cos(i*241.19+time*.17)+1)*3.8;
      const visible=T.MathUtils.smoothstep(d,4,8)*(1-T.MathUtils.smoothstep(d,24,28));
      const size = (.013 + .013*Math.sin(i*5.71+time))*(autumn*1.65+evening)*visible;
      matrix.position.set(cam.x+x-shift*d,y,cam.z-d);
      matrix.rotation.set(i+time*.4, i*4+time, time*.8+i);
      matrix.scale.set(size,size*(1+autumn*1.6),size*.4);
      matrix.updateMatrix();
      particles.setMatrixAt(i,matrix.matrix);
      particles.setColorAt(i,color);
    }
    particles.instanceMatrix.needsUpdate=true;
    particles.instanceColor!.needsUpdate=true;
  }
  return { particles,update };
}
