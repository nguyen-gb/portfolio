'use strict';
// Positions are projected into screen space before batching, so the same choreography
// can run on software-only devices. The GPU draws all the light points in one call.
function lightBatch(makeCanvas) {
  let canvas=makeCanvas(2,2),gl;
  const data=new Float32Array(18000*7);
  let count=0,stream;
  function init(){
    try {
      gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false});
      if(!gl)return;
      const program=gl.createProgram();
      function shader(kind,source){
        const s=gl.createShader(kind);gl.shaderSource(s,source);gl.compileShader(s);
        if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
        gl.attachShader(program,s);
      }
      shader(gl.VERTEX_SHADER,`
        attribute vec3 pos;
        attribute vec4 pigment;
        varying lowp vec4 tint;
        uniform vec3 view;
        void main(){
          gl_Position=vec4(2.0*pos.x/view.x-1.0,1.0-2.0*pos.y/view.y,0.,1.);
          gl_PointSize=max(1.0,pos.z*view.z);
          tint=pigment;
        }`);
      shader(gl.FRAGMENT_SHADER,`
        precision mediump float;
        varying lowp vec4 tint;
        void main(){
          vec2 offset=2.0*gl_PointCoord-1.0;
          float r=dot(offset,offset);
          float b=1.-smoothstep(.48,1.,r);
          gl_FragColor=vec4(tint.rgb*tint.a*b,tint.a*b);
        }`);
      gl.linkProgram(program);
      if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('WebGL link');
      gl.useProgram(program);
      const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
      gl.bufferData(gl.ARRAY_BUFFER,data.byteLength,gl.DYNAMIC_DRAW);
      for(const [name,size,offset] of [['pos',3,0],['pigment',4,12]]){
        const loc=gl.getAttribLocation(program,name);
        gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,gl.FLOAT,false,28,offset)
      }
      gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
      stream=gl.getUniformLocation(program,'view');
    }catch{gl=null}
  }
  if(typeof window!=='undefined')init();
  const palette=['#105345','#227254','#42ad78','#82dcab','#ffe28a','#fff9d4','#ffa12a','#ff5760','#fafbff','#ee425d','#ff96b3','#ffca58'];
  const colors=palette.map(cl=>[1,3,5].map(j=>parseInt(cl.slice(j,j+2),16)/255));
  const fallback=new Uint8Array(data.length/7);
  function add(x,y,size,col,a){
    if(a<=.01||count>=fallback.length)return;
    const j=count*7,cc=colors[col];
    data[j]=x;data[j+1]=y;data[j+2]=size;
    data[j+3]=cc[0];data[j+4]=cc[1];data[j+5]=cc[2];data[j+6]=Math.min(1,a);
    fallback[count++]=col
  }
  function draw(p,W,S){
    if(gl&&!gl.isContextLost()){
      const w=Math.round(W*S),h=Math.round(1000*S);
      if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h}
      gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform3f(stream,W,1000,S);
      gl.bufferSubData(gl.ARRAY_BUFFER,0,data.subarray(0,count*7));gl.drawArrays(gl.POINTS,0,count);
      p.drawImage(canvas,0,0,W,1000);
    }else{
      for(let i=0,k=0;i<count;i++,k+=7){
        const s=data[k+2]*.79;
        p.globalAlpha=data[k+6];p.fillStyle=palette[fallback[i]];
        p.fillRect(data[k]-s*.5,data[k+1]-s*.5,s,s);
      }
      p.globalAlpha=1;
    }
    count=0
  }
  return {add,draw};
}
if(typeof module!=='undefined')module.exports=lightBatch;
