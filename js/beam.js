
const cv=document.getElementById('c'),gl=cv.getContext('webgl2');
const root=document.documentElement;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cards=[...document.querySelectorAll('.project-feature')];

const VS=`#version 300 es
precision highp float;
uniform vec2 R,A,B,C,O,D;uniform float T,G,K,S,F,P;uniform int M;
out float vX,vI,vH;
float h(float n){return fract(sin(n*127.1+311.7)*43758.5453);}
vec2 path(float u){return mix(mix(A,B,u),mix(B,C,u),u);}
vec2 strand(float u,float i){
  vec2 p=path(u),t=path(u+.01)-p+vec2(1e-4,0.);
  vec2 n=normalize(vec2(-t.y,t.x));
  float r=h(i),arc=step(.95,h(i+9.));
  float amp=S*(.08+r*r)*(1.+arc*2.2)*pow(max(sin(3.14159*u),0.),.35);
  float o=sin(u*(7.+10.*h(i+1.))+6.28*h(i+2.)-T*(2.+4.*h(i+3.)))
         +.45*sin(u*(19.+14.*arc)+6.28*h(i+4.)-T*6.);
  return p+n*o*amp*.7;
}
void main(){
  float i=float(gl_InstanceID),r=h(i+.5),q=h(i+7.),w=h(i+13.);
  vec2 p=vec2(0);vX=0.;vH=step(.8,q);vI=0.;gl_PointSize=1.;
  if(M==0){
    float u=float(gl_VertexID/2)/96.*G,side=float(gl_VertexID%2)*2.-1.;
    p=strand(u,i);
    vec2 t=strand(u+.006,i)-p+vec2(1e-4,0.);
    p+=normalize(vec2(-t.y,t.x))*side*(1.5+5.*r*r);
    vX=side;vI=(.05+.2*w)*K*smoothstep(0.,.15,u)*(1.+1.5*smoothstep(G-.08,G,u));
  }else if(M==1){
    float life=fract(T*(.3+r*.6)+q),u=w*G;
    p=strand(u,i)+vec2((h(i+21.)-.5)*90.*life,(h(i+22.)-.4)*60.*life+90.*life*life);
    gl_PointSize=(2.+4.*r)*P;vI=(1.-life)*K;
  }else if(M==2){
    float part=h(i+31.),t=r,c=q,side=w<.5?-1.:1.;
    vec2 b;
    if(part<.62){
      float flap=.72+.28*sin(T*3.5-t*2.);
      float finger=.14*t*abs(sin(t*28.))*c;
      b=vec2(.12-.65*t*t-c*(.5*(1.-t)+.14)-finger,side*(.05+1.05*t)*flap);
    }else if(part<.86){
      float k=floor(w*5.)-2.;
      b=vec2(-.2-1.5*t,k*.13*t+.11*t*sin(t*7.-T*3.+k)+(c-.5)*.07*(1.-t));
    }else if(part<.95){
      b=vec2(-.25+.55*t,(c-.5)*.2*sin(3.14159*t));
    }else{
      float a=c*6.283;
      b=vec2(.38,0.)+vec2(cos(a),sin(a))*.08*t;
      if(h(i+40.)<.3)b=vec2(.45+.15*t,(c-.5)*.05*(1.-t));
    }
    b+=vec2(h(i+51.)-.5,h(i+52.)-.5)*.035;
    b+=.012*vec2(sin(T*2.+i),cos(T*2.3+i));
    p=O+mat2(D.x,D.y,-D.y,D.x)*b*S;
    gl_PointSize=(3.+7.*h(i+53.)*h(i+53.))*P;
    vI=K*(.12+.2*h(i+54.))*(1.-.45*step(part,.86)*t);
  }else if(M==3){
    float a=r*6.283,d=F*(.15+q)*max(R.x,R.y)*.55;
    p=O+vec2(cos(a),sin(a))*d;
    gl_PointSize=(2.+9.*w*w)*P;vI=(1.-F)*step(.001,F)*.8;
  }else{
    p=O;gl_PointSize=S*P;vI=K;vH=1.;
  }
  gl_Position=vec4((p/R*2.-1.)*vec2(1,-1),0,1);
}`;
const FS=`#version 300 es
precision highp float;
precision highp int;
uniform int M;in float vX,vI,vH;out vec4 o;
void main(){
  float soft,hot;
  if(M==0){hot=exp(-vX*vX*14.);soft=exp(-vX*vX*2.4)*.6+hot;}
  else{vec2 d=gl_PointCoord*2.-1.;soft=max(exp(-dot(d,d)*4.)-.0183,0.);hot=soft*soft;}
  o=vec4(vI*soft,vI*hot*(.35+vH),0,1);
}`;
const QS=`#version 300 es
out vec2 uv;void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0,1);}`;
const BS=`#version 300 es
precision highp float;uniform sampler2D a;uniform vec2 d;in vec2 uv;out vec4 o;
void main(){float w[5]=float[](.227,.195,.122,.054,.016);o=texture(a,uv)*w[0];
for(int i=1;i<5;i++)o+=(texture(a,uv+d*float(i))+texture(a,uv-d*float(i)))*w[i];}`;
const CS=`#version 300 es
precision highp float;uniform sampler2D a,b;uniform vec3 core,glow;in vec2 uv;out vec4 o;
void main(){vec2 c=texture(a,uv).rg+texture(b,uv).rg*1.3;
float al=1.-exp(-c.r*1.5);
o=vec4(mix(glow,core,clamp(c.g*1.2,0.,1.))*al,al);}`;

function prog(v,f){
  const p=gl.createProgram();
  for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
    const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);
    if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));
    gl.attachShader(p,x);
  }
  gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
  const u={};return{p,u:n=>u[n]??=gl.getUniformLocation(p,n)};
}

const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const lerp=(a,b,k)=>a+(b-a)*k;
const mix2=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k)];
let draw=()=>{};
let dive=null;

if(gl){
  window.lumirDive=(x,y)=>{dive=x===null?null:{x,y,t:performance.now()};cv.style.zIndex=dive?60:''};
  const hdr=!!gl.getExtension('EXT_color_buffer_float');
  const main=prog(VS,FS),blur=prog(QS,BS),comp=prog(QS,CS);
  let W,H,dpr,fb=[],start,mid,end,sm=scrollY,last=0;
  function target(w,h){
    const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
    gl.texImage2D(gl.TEXTURE_2D,0,hdr?gl.RGBA16F:gl.RGBA8,w,h,0,gl.RGBA,hdr?gl.HALF_FLOAT:gl.UNSIGNED_BYTE,null);
    for(const k of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);
    for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
    const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);
    return{t,f,w,h};
  }
  function resize(){
    W=innerWidth;H=innerHeight;dpr=Math.min(devicePixelRatio,1.6);
    cv.width=W*dpr;cv.height=H*dpr;
    fb.forEach(x=>{gl.deleteTexture(x.t);gl.deleteFramebuffer(x.f)});
    fb=[target(cv.width,cv.height),target(cv.width>>2,cv.height>>2),target(cv.width>>2,cv.height>>2)];
    const y=el=>el.getBoundingClientRect().top+scrollY;
    start=y(document.getElementById('projects'))-H*.85;
    mid=(y(cards[0])+cards[0].offsetHeight+y(cards[1]))/2-H/2;
    end=document.body.scrollHeight-H;
    if(still)draw(2000);
  }
  const bind=x=>{gl.bindFramebuffer(gl.FRAMEBUFFER,x&&x.f);gl.viewport(0,0,x?x.w:cv.width,x?x.h:cv.height)};
  const tex=(i,x)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x.t)};

  draw=ms=>{
    const dt=Math.min(ms-last,100);last=ms;
    sm=still?0:scrollY+(sm-scrollY)*Math.exp(-dt/150);
    const T=ms/1000,p=clamp((sm-start)/(mid-start)),b=clamp((sm-mid)/(H*.5));
    const t=clamp((sm-mid-H*.5)/Math.max(1,end-mid-H*.5));
    if(!still)cards[1].classList.toggle('hide',b<.05);
    cv.style.opacity=dive?1:1-.6*ease(t*3);

    const before=[lerp(-.2,.5,ease(p))*W,H*(.28+.22*ease(p)+.06*Math.sin(p*6.283))];
    const after=[W*(.5+.36*Math.sin(t*7.85)),H*(.5+.22*t)];
    let bird=b<.5?before:mix2(before,after,ease(t*8));
    const d=dive?ease((performance.now()-dive.t)/600):0;
    if(dive)bird=mix2([dive.x-W*.45,dive.y-H*.35],[dive.x,dive.y],d);
    let seen=b<.5?ease(p/.3)*(1-ease(b/.3)):ease((b-.5)/.4);
    if(dive)seen=1;
    const vx=dive||b<.5?1:Math.cos(t*7.85),vy=dive?.78:b<.5?.25:.6,len=Math.hypot(vx,vy);

    const k=dive?1:ease(p/.35),hy=H*.72-sm*.6;
    const A=mix2([-30,hy],b<.5?[-60,H*.08]:[W*.5,-60],k);
    const size=Math.min(W,H)*.28;
    const C=mix2([W*.96,hy],[bird[0]-vx/len*size*.9,bird[1]-vy/len*size*.9],k);
    const Bp=mix2([W*.5,hy],[C[0]-(vx/len)*W*.3,lerp(A[1],C[1],.55)],k);
    const grow=still?1:ease(T/1.1);

    const u=main.u,set=(n,v)=>gl.uniform2f(u(n),v[0],v[1]),f=(n,v)=>gl.uniform1f(u(n),v);
    bind(fb[0]);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
    gl.useProgram(main.p);
    set('R',[W,H]);set('A',A);set('B',Bp);set('C',C);set('D',[vx/len,vy/len]);
    f('T',T);f('G',grow);f('P',dpr);f('F',b<1?b:0);
    const beam=lerp(1,.6,k)*(1-.7*Math.sin(Math.PI*b));
    const pass=(mode,verts,n,K,S,O=bird)=>{gl.uniform1i(u('M'),mode);f('K',K);f('S',S);set('O',O);
      gl.drawArraysInstanced(verts>1?gl.TRIANGLE_STRIP:gl.POINTS,0,verts,n)};
    pass(0,194,260,beam,Math.min(H,W*.9)*lerp(.07,.028,k));
    pass(1,1,240,beam,H*.05);
    pass(2,1,4200,seen,size);
    pass(3,1,900,1,0,[W*.5,H*.5]);
    pass(4,1,1,beam,90,C.map((v,i)=>k<1?lerp(A[i],lerp(lerp(A[i],Bp[i],grow),lerp(Bp[i],C[i],grow),grow),1):v));
    pass(4,1,1,(1-k),140,[0,hy]);
    pass(4,1,1,Math.sin(Math.PI*clamp(b*1.6))*2,Math.min(W,H)*.6,[W*.5,H*.5]);
    gl.disable(gl.BLEND);

    gl.useProgram(blur.p);gl.uniform1i(blur.u('a'),0);
    bind(fb[1]);tex(0,fb[0]);gl.uniform2f(blur.u('d'),3/cv.width*2,0);gl.drawArrays(gl.TRIANGLES,0,3);
    bind(fb[2]);tex(0,fb[1]);gl.uniform2f(blur.u('d'),0,3/cv.height*2);gl.drawArrays(gl.TRIANGLES,0,3);

    bind(null);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(comp.p);
    tex(0,fb[0]);tex(1,fb[2]);gl.uniform1i(comp.u('a'),0);gl.uniform1i(comp.u('b'),1);
    const light=root.dataset.theme==='light';
    gl.uniform3fv(comp.u('core'),light?[.55,.36,.04]:[.96,.98,1]);
    gl.uniform3fv(comp.u('glow'),light?[.88,.67,.23]:[.36,.62,1]);
    gl.drawArrays(gl.TRIANGLES,0,3);
    gl.activeTexture(gl.TEXTURE0);
    if(!still)requestAnimationFrame(draw);
  };
  addEventListener('resize',resize);addEventListener('load',resize);resize();
  new ResizeObserver(resize).observe(document.body);
  new MutationObserver(()=>{if(still)draw(2000)}).observe(root,{attributeFilter:['data-theme']});
  if(!still)requestAnimationFrame(draw);
}

