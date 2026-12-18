// A broad S-curve with extra depth at each turn. The boat always gains
// distance down the lake, even when scrolling back through the story.
export const reach=5.6;
const start=-.42;
const cruise=1.09;
const east=(phase:number)=>-reach*Math.sin(phase);
const depth=(phase:number)=>-reach*(.81*phase-.145*Math.sin(2*phase));

export function initialCourse(p: number) {
  return {
    p, phase:start, x:east(start), z:0, travel:0, speed:cruise,
    heading:Math.atan2(-.81+.29*Math.cos(2*start),Math.cos(start))
  };
}

export function advance(course: ReturnType<typeof initialCourse>, goal:number, dt:number, reduced:boolean) {
  if(reduced) {
    course.p=goal;
    return;
  }
  const change=goal-course.p;
  course.p+=change*(1-Math.exp(-dt*8));
  // Inertia limits acceleration even for Home/End jumps and fast touch flicks.
  // Sample mid-frame so the same gesture travels equally far at 30 and 120 Hz.
  const midChange=Math.abs(change)*Math.exp(-dt*4);
  const targetSpeed=cruise+3.2*(1-Math.exp(-midChange*5));
  const previousSpeed=course.speed;
  course.speed+=(targetSpeed-course.speed)*(1-Math.exp(-dt*3));
  const distance=dt*(previousSpeed+course.speed)*.5;
  if(distance<=0) return;
  course.phase+=distance/reach;
  const x=east(course.phase), z=depth(course.phase)-depth(start);
  // Three.js transforms the hull's local -X bow into (-cos(yaw), sin(yaw)).
  course.heading=Math.atan2(z-course.z,course.x-x);
  course.travel+=Math.hypot(x-course.x,z-course.z);
  course.x=x;
  course.z=z;
}
