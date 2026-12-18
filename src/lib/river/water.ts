import * as T from "three";

// The lake is ray-projected onto y = 0. Its far-field radiance comes from
// the landscape and its near field from a mirrored render of the 3D scene.
export function makeLake(reflection:T.Texture, initial:T.Texture, moon:T.Texture) {
  const uniforms = {
    landscape: {value:initial},
    moonSky: {value:moon},
    destination: {value:initial},
    coast: {value:new T.Vector2()},
    blend: {value:0},
    horizon: {value:.65},
    center: {value:.5},
    dark: {value:0},
    daylight: {value:1},
    bay: {value:1},
    speed: {value:1},
    scale: {value:new T.Vector2()},
    offset: {value:new T.Vector2()},
    aspect: {value:1},
    eye: {value:new T.Vector3()},
    boat: {value:new T.Vector3()},
    heading: {value:0},
    time: {value:0},
    mirror: {value:reflection},
    sunset: {value:0},
    travel: {value:0},
    night: {value:0},
    twilight: {value:0},
    mobile: {value:0}
  };
  const material=new T.ShaderMaterial({
    uniforms,
    depthTest:false, depthWrite:false,
    vertexShader:`
      varying vec2 st;
      void main(){
        st=uv;
        gl_Position=vec4(position.xy,0.,1.);
      }`,
    fragmentShader:`
      varying vec2 st;
      uniform sampler2D landscape, destination, mirror, moonSky;
      uniform vec2 coast, scale, offset;
      uniform float aspect, horizon, blend, time, heading, sunset, travel, night, twilight, mobile;
      uniform float center, dark, daylight, bay, speed;
      uniform vec3 eye, boat;

      float hash(vec2 p){
        vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float noise(vec2 p){
        vec2 f=fract(p), i=floor(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
                   mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
      }
      vec3 sky(vec2 uv, float mixAmount){
        vec2 a=vec2(uv.x,1.-coast.x+uv.y);
        vec2 b=vec2(uv.x,1.-coast.y+uv.y);
        vec3 from=texture2D(landscape,a).rgb;
        vec3 to=texture2D(destination,b).rgb;
        // Blend radiance before returning to display space. Keep the last
        // warm highlights of the sky longer than the rock silhouettes.
        float exposure=dot(from,vec3(.21,.72,.07));
        float weight=clamp(mixAmount-.13*sin(mixAmount*3.14159)*(exposure-.5),0.,1.);
        vec3 light=sqrt(max(vec3(0.),mix(from*from,to*to,weight)));
        if(dark<.001) return light;
        // Reconstruct the patch of cloud behind the sun from the adjacent
        // clear sky before letting the sun sink behind the mountains.
        if(bay>0. && uv.y>.24){
          vec2 solar=(uv-vec2(.693,.377))*vec2(1.777,1.);
          float cover=1.-smoothstep(.059,.083,length(solar));
          vec3 cloudColor=texture2D(landscape,vec2(a.x-.083,max(a.y,.622))).rgb;
          light=mix(light,cloudColor,cover*bay*smoothstep(0.,.13,dark));
          solar.y+=.144*smoothstep(.1,.56,dark);
          float disk=1.-smoothstep(.056,.059,length(solar));
          float exposed=smoothstep(.274,.323,uv.y)*smoothstep(.12,.31,light.r-light.b);
          float setting=smoothstep(0.,.13,dark)*(1.-smoothstep(.37,.59,dark));
          vec3 sun=mix(vec3(1.,.29,.17),vec3(1.,.85,.44),smoothstep(.08,.37,dark));
          float veil=1.-smoothstep(-.045,.085,-solar.y)*.58;
          light=mix(light,sun,disk*bay*exposed*setting*veil);
        }
        // Grade distant rock, mist and open sky separately from the warm
        // cabin and the reflections of the actual meshes.
        float luma=dot(light,vec3(.25,.65,.1));
        float elevation=smoothstep(.04,.61,abs(uv.y));
        vec3 silver=mix(vec3(.54,.78,.95),vec3(.075,.16,.34),elevation);
        vec3 nocturne=pow(luma,1.78)*silver+light*vec3(.034,.075,.11);
        nocturne+=vec3(.35,.09,.035)*max(0.,light.r-light.g)*(1.-bay);
        // The upper sky cools first. Scattered amber light lingers near
        // the waterline and in valleys after the hills fall into shadow.
        float delay=(1.-elevation)*.15+.09*luma+.045*(uv.x-.5);
        float fade=smoothstep(.1+delay,.72+delay,dark);
        float afterglow=4.*fade*(1.-fade);
        vec3 midnight=light*vec3(.53,.66,.83)+pow(luma,4.)*.3;
        vec3 result=mix(light,mix(midnight,nocturne,daylight),fade);
        result+=afterglow*light*vec3(.23,.068,.08)*(1.-elevation);
        if(bay>0. && uv.y>.24){
          // The moon rises behind the same ridgeline, using the lunar
          // surface from the last chapter. Only open sky admits its light.
          float rise=smoothstep(.46,1.,dark);
          vec2 lunar=uv-vec2(.693,.285+.107*rise);
          float radius=length(lunar*vec2(1.777,1.));
          float openSky=smoothstep(.25,.345,uv.y)*smoothstep(.1,.24,light.r-light.b);
          float disc=1.-smoothstep(.051,.054,radius);
          vec3 moon=texture2D(moonSky,vec2(.691,.69)+lunar).rgb;
          float visible=openSky*bay*smoothstep(.5,.85,dark);
          result+=visible*exp(-radius*13.)*vec3(.34,.52,.73);
          result=mix(result,moon*vec3(.99,1.,1.08),disc*visible);
        }
        return result;
      }
      void main(){
        float height=st.y-(1.-horizon);
        vec2 uv=vec2(.69+(st.x-.69)*scale.x, height*scale.y)+offset;
        float crossing=4.*blend*(1.-blend);
        float cloud=noise(vec2(uv.x*3.+.019*time,abs(height)*9.));
        // Distant peaks emerge through a rolling bank of mist. Change the
        // skyline ahead of the shoreline and its matching reflection.
        float advance=.32*(cloud-.5)+.3*(.57-st.x)+.38*(abs(height)-.23);
        float front=smoothstep(.20,.80,blend+crossing*advance);
        float mist=4.*front*(1.-front);
        float haze=exp(-abs(height)*6.)*(.45+.55*cloud);
        float sunTrack=(.693-offset.x-.69)/scale.x+.69;
        float solarX=mix(.565+.09*twilight,sunTrack,bay);
        float solarY=mix(.31-.28*twilight,(.377-.144*smoothstep(.1,.56,dark))/scale.y,bay);
        float shine=0.;
        vec3 color;
        if(height>=0.){
          color=sky(uv,front);
          if(dark>.32){
            vec2 stars=uv*vec2(320.,180.);
            float seed=hash(floor(stars));
            float point=1.-smoothstep(.02,.19,length(fract(stars)-.5));
            float sparkle=point*step(.963,seed)*smoothstep(.32,.65,uv.y)
                          *smoothstep(.32,.94,dark)*(.42+.23*sin(time*.9+seed*1700.));
            color+=sparkle;
            // One brief trail crossing the open sky at blue hour.
            float flight=smoothstep(.52,.94,dark);
            vec2 path=vec2((st.x-.98)*aspect,height-mix(.57,.30,mobile))
                      +vec2(.56,.215)*flight*mix(1.,.54,mobile);
            vec2 streak=mat2(.933,-.358,.358,.933)*path;
            float tail=exp(-abs(streak.y)*580.-abs(streak.x)*mix(480.,17.,step(0.,streak.x)));
            color+=vec3(.76,.9,1.)*tail*sin(3.14159*flight)*1.35;
          }
          vec2 ray=vec2((st.x-solarX)*aspect,height-solarY);
          float occlusion=smoothstep(.24,.85,dot(color,vec3(.22,.7,.08)));
          shine=(.56*exp(-length(ray)*7.)+.85*(1.-bay)*(1.-smoothstep(.018,.042,length(ray))))*occlusion;
          if(mobile>0.) {
            vec3 air=sky(vec2(.1,.55),blend);
            color=mix(color,air,mobile*smoothstep(.45,.64,st.y));
          }
        } else {
          float depth=-height;
          float dist=eye.y/max(.0001,depth*.80805);
          vec2 pos=eye.xz+vec2((st.x-center)*aspect*.80805,-1.)*dist;
          vec2 samplePos=pos*.63;
          float swell=noise(samplePos*vec2(.81,3.2)+time*vec2(.28,.41))-.5;
          float chop=noise(samplePos*vec2(2.6,8.75)+time*vec2(-.35,.76)+swell)-.5;
          float ripple=noise(samplePos*vec2(6.,22.)+time*vec2(.46,-.6)+chop)-.5;
          float wave=(swell+.52*chop+.25*ripple)*smoothstep(.008,.092,depth);
          float amp=(.02+.11*depth);
          vec2 delta=amp*vec2(.28*chop/aspect,wave);
          vec2 waterUV=vec2(uv.x,-depth*.275/(1.-horizon));
          color=sky(waterUV+delta*min(.14,depth*4.),front);
          color*=1.+wave*.19;
          float flash=smoothstep(.38,.65,wave);
          color+=mix(vec3(1.,.89,.66),vec3(.38,.65,.9),night)*flash*.12;
          float glitter=exp(-abs(st.x-sunTrack+delta.x*2.)*aspect*24.);
          color+=bay*night*glitter*(.1+flash*.84+.18*wave)*vec3(.68,.86,1.);
          shine=exp(-abs(st.x-solarX+delta.x)*aspect*14.)*(.11+flash*.8+wave*.2);
          vec2 refUV=vec2(st.x,1.-horizon+depth);
          vec2 relative=pos-boat.xz;
          vec2 local=mat2(cos(heading),sin(heading),-sin(heading),cos(heading))*relative;
          float shadow=1.-smoothstep(.42,1.55,length(local*vec2(.32,1.)));
          vec4 mirrored=texture2D(mirror,refUV+delta*(1.-.78*shadow));
          vec3 object=pow(max(vec3(0.),mirrored.rgb),vec3(.4545));
          color=mix(color,object,mirrored.a*clamp(.9-depth*.82-wave*.27,.3,1.));
          color*=1.-shadow*.48;

          float aft=local.x+3.1;
          float wake=abs(local.y)-(.25*max(0.,aft)+.22*sin(clamp(aft*.6,0.,3.14)));
          float phase=local.x-travel-time*.31;
          float edge=wake+wave*.45+.08*sin(phase*3.);
          float foam=exp(-abs(edge)*7.)+.29*exp(-abs(edge-.36)*6.);
          foam*=smoothstep(-.25,.45,aft)*(1.-smoothstep(2.,10.+speed,aft));
          float wash=exp(-abs(local.y)*1.3)*smoothstep(2.5,3.4,local.x)
                     *(1.-smoothstep(3.4,8.,local.x))*smoothstep(-.32,.45,wave);
          color+=(foam+.85*wash)*mix(vec3(.94,.92,.81),vec3(.41,.63,.78),twilight)
                 *(.29+.042*speed+wave*.35);
          shine*=1.-mirrored.a;
        }
        vec3 air=mix(vec3(1.,.924,.81),vec3(.19,.31,.49),twilight);
        color=mix(color,air,haze*(.04+.2*crossing)+mist*(.19+.24*cloud));
        vec3 amber=color*vec3(1.14,.73,.56)+vec3(.065,.009,.025);
        color=mix(color,amber,sunset*.87);
        color+=sunset*vec3(1.,.57,.19)*shine;
        color=mix(color,color*vec3(.91,.94,1.06),night);
        gl_FragColor=vec4(color,1.);
      }`
  });
  const screen = new T.Mesh(new T.PlaneGeometry(2,2),material);
  screen.frustumCulled=false;
  return {screen,uniforms};
}
