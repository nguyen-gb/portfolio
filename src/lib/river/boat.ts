import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const { sin, cos, PI } = Math;
type Point = [number, number, number];

// Build the curved planks, fabric and rigging in local coordinates, then batch
// the pieces into one vertex-painted mesh. The bow points down the local -X axis.
export function buildJunk() {
  const pieces: T.BufferGeometry[] = [];
  const pennants: T.Mesh<T.PlaneGeometry>[] = [];
  const timber = "#392323", rope = "#291d1a", brass = "#c18b51";

  function paint(geometry: T.BufferGeometry, color: string, fabric=false) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    const attr = g.getAttribute("position");
    const c = new T.Color(color);
    const colors = new Float32Array(attr.count * 3);
    for (let i = 0; i < attr.count; i++) {
      const x=attr.getX(i), y=attr.getY(i), z=attr.getZ(i);
      const grain = sin(x*178.7+y*54.11+z*31.7)*237.561;
      let shade=.88+(grain-Math.floor(grain))*.24;
      if(fabric) {
        const u=g.getAttribute("uv").getX(i), v=g.getAttribute("uv").getY(i);
        const seam=.65+.35*Math.pow(sin(PI*v),.35);
        const crease=.95+.045*sin(u*117+v)+.07*sin(u*61-v*3);
        shade*=seam*crease*(.69+.58*sin(PI*u))*(.79+.096*y);
      }
      colors.set([c.r*shade,c.g*shade,c.b*shade],i*3);
    }
    g.setAttribute("color", new T.BufferAttribute(colors, 3));
    g.deleteAttribute("uv");
    pieces.push(g);
  }

  function stick(from: Point, to: Point, r: number, color = rope) {
    const a = new T.Vector3(...from), b = new T.Vector3(...to);
    const dir = b.clone().sub(a);
    const g = new T.CylinderGeometry(r, r, dir.length(), r > .025 ? 8 : 4);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0), dir.normalize()));
    const m = a.lerp(b,.5);
    paint(g.translate(m.x,m.y,m.z), color);
  }

  function grid(nx: number, ny: number, point: (x: number,y: number) => Point, color: string, fabric=false) {
    const g = new T.PlaneGeometry(1, 1, nx, ny);
    const pos = g.getAttribute("position");
    for (let y = 0; y <= ny; y++) {
      for (let x = 0; x <= nx; x++) pos.setXYZ(y * (nx+1) + x, ...point(x/nx, 1-y/ny));
    }
    g.computeVertexNormals();
    paint(g, color, fabric);
  }
  const beam = (u: number) => .065 + .69 * Math.pow(Math.max(0, sin(PI*u)), .58);
  const edge = (u: number) => .39 + .48 * Math.pow(2*u-1,4) + .12*u;
  for (const side of [-1,1]) {
    const hull = (u: number,v: number): Point => [
      (u-.5)*(5.55+v*.88), -.09+(edge(u)+.09)*v, beam(u)*side*(.66+.34*v)
    ];
    for(let i=0; i<9; i++) grid(32,1,(u,v)=>hull(u,(v+i)/9),
      ["#251915","#271917","#36201c","#42241c","#543327","#3e2119","#a66939","#291917","#4c2d22"][i]);
    for(let i=0;i<24;i++){
      const a=hull(i/24,1), b=hull((i+1)/24,1);
      stick(a,b,.03);
      a[1]+=.15; b[1]+=.15;
      stick(a,b,.014,brass);
      stick(a,hull(i/24,1),.016);
    }
    for(const x of [-1.55, .18]){
      for(const offset of [-.5,.5]) stick([x,2.7,0],[x+offset,.48,side*.6],.009);
    }
  }
  grid(30,1,(u,v)=>[(u-.5)*6.43,edge(u),beam(u)*(v*2-1)], timber);
  stick([-3.65,.98,0],[-2.15,.47,0],.04);
  stick([-3.6,.98,0],[-1.55,3.68,0],.011);
  stick([.18,5.7,0],[3.02,.94,0],.009);

  // Curved cabin, slatted walls, window lights and stern lanterns.
  paint(new T.BoxGeometry(1.53,.55,1.01).translate(1.54,.72,0), timber);
  for (let i=0;i<12;i++) {
    paint(new T.BoxGeometry(.09,.23,1.03).translate(.86+.12*i,.79,0), i%3?"#feac51":"#b75d26");
  }
  for(const y of [.69,.85,.96]) paint(new T.BoxGeometry(1.57,.025,1.06).translate(1.54,y,0),rope);
  grid(8,12,(u,v)=>[.55+u*1.94,.97+.25*sin(v*PI)+.14*(2*u-1)**4,(v-.5)*1.35], "#251d1a");
  for(const s of [-1,1]){
    stick([.55,1.1,s*.68],[1.45,.97,s*.68],.02,brass);
    stick([1.45,.97,s*.68],[2.49,1.1,s*.68],.02,brass);
    stick([2.52,.65,s*.44],[2.52,1.5,s*.44],.02);
    paint(new T.SphereGeometry(.1,10,8).scale(1,1.35,1).translate(2.52,1.32,s*.44),"#ff7835");
  }

  function sail(x: number, y: number, scale: number, angle: number) {
    const ribs = 10;
    const cloth = (u: number, v: number): Point => {
      const width = 2.07+.46*sin(PI*v)-.92*v*v;
      const dx = -.48+.29*v+width*u;
      const dz = .42*sin(PI*u)*(.86+.14*sin(PI*v))+.021*sin(PI*v*ribs*2-PI/2);
      return [x+scale*(dx*cos(angle)-dz*sin(angle)),
        y+scale*(3.38*v+u*(1.04*v+.18)-.08*sin(PI*u)), scale*(dz*cos(angle)+dx*sin(angle))];
    };
    stick([x,.42,0],[x,y+4.16*scale,0],.042*scale);
    for (let r=0;r<=ribs;r++) {
      const v=r/ribs;
      if(r<ribs) {
        grid(48,7,(u,t)=>cloth(u,v+t/ribs), ["#c52f0c","#de4516","#e34010","#eb4917","#d9340c"][r%5],true);
        for(const side of [0,1]) stick(cloth(side,v),cloth(side,v+1/ribs),.016*scale,"#722516");
      }
      for(let i=0;i<12;i++) stick(cloth(i/12,v),cloth((i+1)/12,v),.017*scale,"#572013");
      if(r%2===0) stick(cloth(1,v),[x+.12,.65,-.22],.007);
    }
    const top:Point=[x,y+4.16*scale,0];
    stick(top,cloth(1,1),.01); stick(top,cloth(0,1),.01);
    stick(top,[x,top[1]+.3,0],.02);
    const pennant=new T.Mesh(new T.PlaneGeometry(1,1,16,1),
      new T.MeshBasicMaterial({color:"#b72b0c",side:T.DoubleSide}));
    pennant.scale.setScalar(scale);
    pennant.position.set(x,top[1]+.27,0);
    pennants.push(pennant);
  }
  // Each battened sail can trim about its own mast as the junk changes tack.
  const fabric=new T.MeshStandardMaterial({
    side:T.DoubleSide, vertexColors:true, roughness:.9
  });
  function rig(x:number,y:number,scale:number,angle:number) {
    const first=pieces.length;
    sail(x,y,scale,angle);
    const panels=pieces.splice(first);
    const mesh=new T.Mesh(mergeGeometries(panels).translate(-x,0,0),fabric);
    panels.forEach(part=>part.dispose());
    mesh.position.x=x;
    return mesh;
  }
  const main=rig(.18,1.42,1,-.19);
  const fore=rig(-1.55,1.04,.66,.18);

  const g = mergeGeometries(pieces);
  pieces.forEach(part => part.dispose());
  const boat=new T.Mesh(g, new T.MeshStandardMaterial({
    side: T.DoubleSide, vertexColors: true, roughness: .9
  }));
  boat.add(...pennants,main,fore);
  function wind(time:number,heading:number) {
    const running=Math.sin(heading)**4;
    main.rotation.y=.68*running+.033*sin(time*1.34);
    fore.rotation.y=-.58*running+.044*sin(time*1.34+.48);
    pennants.forEach(({geometry},index)=>{
      const attr=geometry.getAttribute("position");
      const uv=geometry.getAttribute("uv");
      for(let i=0;i<attr.count;i++){
        const u=uv.getX(i), v=uv.getY(i);
        const phase=u*7-time*4.8+index;
        attr.setXYZ(i,-u*.92,-.17*(1-v)*(1-u)+.08*u*sin(phase),
          .15*u*sin(phase+.7)+.04*u*sin(phase*2.3));
      }
      attr.needsUpdate=true;
    });
  }
  return {boat,wind};
}

export function buildFlock() {
  const flock = new T.Group();
  const wing = new T.BufferGeometry();
  wing.setAttribute("position", new T.Float32BufferAttribute([
    0,0,-.08, .38,.1,.03, 1,-.09,.2, .4,.24,-.14, 0,-.1,.12
  ],3));
  wing.setIndex([0,1,3,1,2,3,0,4,1]);
  const material = new T.MeshBasicMaterial({color:"#2c2b23",side:T.DoubleSide});
  for(let i=0;i<9;i++){
    const bird = new T.Group();
    const left = new T.Mesh(wing,material), right = left.clone();
    left.scale.x = -1;
    bird.add(left,right);
    bird.position.set((i-4)*1.8, Math.sin(i*3.9)*1.2+Math.abs(i-4)*.35, (i%3)*1.1);
    bird.scale.setScalar(.36+.37*(i%4)/3);
    flock.add(bird);
  }
  return flock;
}
