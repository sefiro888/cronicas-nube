import{a as e,n as t,t as n}from"./jsx-runtime-n5LQ9ujS.js";import{Ft as r,Gt as i,I as a,It as o,Lt as s,N as c,Qt as l,Xt as u,Yt as d,ft as f,mn as p,p as m,ut as h,vn as g,xn as _,xt as v,y,yn as b}from"./drei-4kmit6Tr.js";import{t as x}from"./usePageVisibility-BgL8W6zB.js";import{a as S}from"./scenarioMood-8coBJ-gM.js";var C=e(t(),1),w,T=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function E(){if(w)return w;let e=new Uint8Array(512*512*4);for(let t=0;t<512;t+=1)for(let n=0;n<512;n+=1){let r=n/512*5,i=t/512*5,a=Math.floor(r),o=Math.floor(i),s=1/0,c=1/0;for(let e=o-1;e<=o+1;e+=1)for(let t=a-1;t<=a+1;t+=1){let n=(t+5)%5,a=(e+5)%5,o=t+.2+T(n,a)*.6,l=e+.2+T(n+31,a+17)*.6,u=Math.hypot(r-o,i-l);u<s?(c=s,s=u):u<c&&(c=u)}let l=c-s,u=Math.min(1,Math.max(0,Math.sin(r*7+i*3)*1.8+.6)),d=Math.max(0,1-l/.009)*u,f=Math.max(0,1-l/.045)*.035+(.5+.5*Math.sin(r*Math.PI*2/5+Math.cos(i*Math.PI*2/5)))*.085,p=T(n,t),m=(t*512+n)*4;e[m]=d*255,e[m+1]=Math.min(1,f+p*.07)*255,e[m+2]=p>.992?(p-.992)/.008*255:0,e[m+3]=255}let t=new a(e,512,512,i);return t.colorSpace=``,t.wrapS=t.wrapT=d,t.magFilter=h,t.minFilter=f,t.generateMipmaps=!0,t.anisotropy=8,t.needsUpdate=!0,w=t,t}var D,O;function k(){if(D)return D;let e=new Uint8Array(256*256*4);for(let t=0;t<256;t+=1)for(let n=0;n<256;n+=1){let r=n/256*Math.PI*2,i=t/256*Math.PI*2,a=Math.sin(i*35+Math.sin(r*3)*.65),o=(Math.sin(r*3+Math.cos(i*2))*.5+.5)*22+a*1.5+T(n,t)*14,s=(t*256+n)*4;e[s]=141+o,e[s+1]=166+o,e[s+2]=180+o,e[s+3]=255}return D=new a(e,256,256,i),D.colorSpace=u,D.wrapS=D.wrapT=d,D.magFilter=h,D.minFilter=f,D.generateMipmaps=!0,D.anisotropy=8,D.needsUpdate=!0,D}function A(){if(O)return O;let e=new Uint8Array(16384*4);for(let t=0;t<128;t+=1)for(let n=0;n<128;n+=1){let r=e=>{let r=n/128*e,i=t/128*e,a=Math.floor(r),o=Math.floor(i),s=(r-a)*(r-a)*(3-2*(r-a)),c=(i-o)*(i-o)*(3-2*(i-o)),l=(t,n)=>T((a+t)%e,(o+n)%e),u=l(0,0)*(1-s)+l(1,0)*s,d=l(0,1)*(1-s)+l(1,1)*s;return u*(1-c)+d*c},i=r(3)*.5+r(7)*.32+r(19)*.18,a=Math.min(1,Math.max(0,(i-.36)/.24)),o=a*a*(3-2*a),s=(t*128+n)*4;e[s]=e[s+1]=e[s+2]=o*255,e[s+3]=255}return O=new a(e,128,128,i),O.colorSpace=``,O.wrapS=O.wrapT=d,O.magFilter=O.minFilter=h,O.needsUpdate=!0,O}var j=`
  uniform sampler2D uRipples;
  uniform sampler2D uIce;
  uniform sampler2D uReflection;
  uniform vec3 uColor;
  uniform float uHasReflection;
  uniform float uRadius;
  varying vec3 vWorld;
  varying vec4 vReflection;
  #include <fog_pars_fragment>
  void main() {
    vec3 field = texture2D(uIce, vWorld.xz * 0.071).rgb;
    vec2 slope = (texture2D(uRipples, vWorld.xz * 0.12).rg - 0.5) * 0.055;
    vec3 normal = normalize(vec3(slope.x, 1.0, slope.y));
    vec3 view = normalize(cameraPosition - vWorld);
    float fresnel = 0.12 + 0.62 * pow(1.0 - max(dot(view, normal), 0.0), 5.0);
    vec3 color = mix(uColor, vec3(0.32, 0.4, 0.45), field.g * 0.58);
    color = mix(color, uColor * 0.24, field.r * 0.68);
    color += vec3(0.07, 0.1, 0.12) * field.b * 0.4;
    if (uHasReflection > 0.5 && vReflection.w > 0.0) {
      vec2 uv = vReflection.xy / vReflection.w + slope * 0.004;
      vec3 reflected = texture2D(uReflection, clamp(uv, 0.001, 0.999)).rgb;
      color = mix(color, reflected, fresnel * (1.0 - field.g * 0.7 - field.r * 0.2));
    }
    vec3 moon = normalize(vec3(-0.35, 0.65, -0.68));
    float glint = pow(max(dot(reflect(-moon, normal), view), 0.0), 100.0);
    color += vec3(0.28, 0.37, 0.45) * glint * (1.0 - field.g) * 0.18;
    float alpha = 1.0 - smoothstep(uRadius * 0.73, uRadius, length(vWorld.xz));
    gl_FragColor = vec4(color, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`,M=`
  uniform sampler2D uRipples;
  uniform sampler2D uReflection;
  uniform vec3 uColor;
  uniform vec3 uLightColor;
  uniform vec3 uLightDirection;
  uniform float uHasReflection;
  uniform float uTime;
  uniform float uRadius;
  varying vec3 vWorld;
  varying vec4 vReflection;
  #include <fog_pars_fragment>
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  void main() {
    vec2 p = vWorld.xz;
    float warp = noise(p * 0.31 + vec2(uTime * 0.006, 0.0)) * 3.8;
    float a = dot(p, vec2(0.32, 0.54)) - uTime * 0.65 + warp * 0.42;
    float b = dot(p, vec2(0.73, -0.21)) - uTime * 0.86 + warp;
    float c = dot(p, vec2(3.7, 2.2)) + uTime * 1.4 + noise(p * 0.93) * 4.3;
    float d = dot(p, vec2(8.3, -6.7)) - uTime * 1.7 + noise(p * 2.3) * 6.1;
    vec2 slope = vec2(0.32, 0.54) * cos(a) * 0.2 + vec2(0.73, -0.21) * cos(b) * 0.12
      + vec2(3.7, 2.2) * cos(c) * 0.036 + vec2(8.3, -6.7) * cos(d) * 0.011;
    vec2 fine = texture2D(uRipples, p * 0.19 + vec2(uTime * 0.006, -uTime * 0.008)).rg - 0.5;
    slope += fine * 0.4;
    vec3 normal = normalize(vec3(-slope.x, 1.0, -slope.y));
    vec3 view = normalize(cameraPosition - vWorld);
    float fresnel = 0.18 + 0.7 * pow(1.0 - max(dot(view, normal), 0.0), 3.0);
    float trough = 0.72 + sin(a) * 0.15 + sin(b) * 0.08 + sin(c) * 0.035;
    vec3 color = uColor * trough;
    float sky = pow(max(dot(normal, normalize(vec3(-0.4, 0.8, 0.3))), 0.0), 9.0);
    color += vec3(0.016, 0.022, 0.026) * sky;
    if (uHasReflection > 0.5 && vReflection.w > 0.0) {
      vec2 uv = vReflection.xy / vReflection.w + slope * 0.018;
      vec3 reflected = texture2D(uReflection, clamp(uv, 0.001, 0.999)).rgb * 0.5;
      reflected += texture2D(uReflection, clamp(uv + vec2(0.0015, -0.001), 0.001, 0.999)).rgb * 0.25;
      reflected += texture2D(uReflection, clamp(uv + vec2(-0.0015, 0.001), 0.001, 0.999)).rgb * 0.25;
      color = mix(color, reflected, fresnel);
    }
    vec3 sun = normalize(uLightDirection);
    float glint = pow(max(dot(reflect(-sun, normal), view), 0.0), 95.0);
    color += uLightColor * glint * 0.28;
    float crest = smoothstep(0.92, 1.0, sin(a + fine.x * 0.8))
      * smoothstep(0.63, 0.85, noise(p * 4.5 + uTime * vec2(0.03, -0.05)))
      * smoothstep(0.3, 0.72, noise(p * 26.0 + vec2(uTime * 0.06, 0.0)));
    color += vec3(0.11, 0.14, 0.14) * crest;
    float alpha = 1.0 - smoothstep(uRadius * 0.75, uRadius, length(p));
    gl_FragColor = vec4(color, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`,N=`
  uniform float uTime;
  uniform mat4 uReflectionMatrix;
  varying vec3 vWorld;
  varying vec4 vReflection;
  #include <fog_pars_vertex>
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vec2 p = world.xz;
    world.y += sin(dot(p, vec2(0.32, 0.54)) - uTime * 0.65) * 0.045
      + sin(dot(p, vec2(0.73, -0.21)) - uTime * 0.86) * 0.018;
    vWorld = world.xyz;
    vReflection = uReflectionMatrix * world;
    vec4 mvPosition = viewMatrix * world;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,P=n(),F;function I(){if(F)return F;let e=new Uint8Array(16384*4);for(let t=0;t<128;t+=1)for(let n=0;n<128;n+=1){let r=n/128*Math.PI*2,i=t/128*Math.PI*2,a=Math.cos(r*5+i*2)*.21+Math.cos(r*11-i*3)*.11,o=Math.cos(r*5+i*2)*.14-Math.cos(r*11-i*3)*.09+Math.sin(i*13+r)*.08,s=(t*128+n)*4;e[s]=(.5+a*.5)*255,e[s+1]=(.5+o*.5)*255,e[s+2]=e[s+3]=255}return F=new a(e,128,128,i),F.colorSpace=``,F.wrapS=F.wrapT=d,F.magFilter=F.minFilter=h,F.needsUpdate=!0,F}var L=`
  uniform mat4 uReflectionMatrix;
  varying vec3 vWorld;
  varying vec4 vReflection;
  #include <fog_pars_vertex>
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    vReflection = uReflectionMatrix * world;
    vec4 mvPosition = viewMatrix * world;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,R=`
  uniform sampler2D uRipples;
  uniform sampler2D uReflection;
  uniform vec3 uColor;
  uniform vec3 uLightColor;
  uniform vec3 uLightDirection;
  uniform float uHasReflection;
  uniform float uTime;
  uniform float uRadius;
  varying vec3 vWorld;
  varying vec4 vReflection;
  #include <fog_pars_fragment>
  void main() {
    vec2 flow = vec2(uTime * 0.002, -uTime * 0.003);
    vec2 slope = texture2D(uRipples, vWorld.xz * 0.075 + flow).rg - 0.5;
    slope += (texture2D(uRipples, vWorld.xz * 0.14 - flow * 0.6).gr - 0.5) * 0.35;
    vec3 normal = normalize(vec3(slope.x * 0.22, 1.0, slope.y * 0.22));
    vec3 view = normalize(cameraPosition - vWorld);
    float fresnel = 0.09 + 0.65 * pow(1.0 - max(dot(view, normal), 0.0), 5.0);
    vec3 color = uColor * (0.8 + slope.y * 0.3);
    float crest = pow(1.0 - abs(sin(vWorld.z * 6.0 + sin(vWorld.x * 1.3) * 0.5 + uTime * 0.2)), 24.0);
    crest *= pow(0.5 + 0.5 * sin(vWorld.x * 2.7 - vWorld.z * 0.8), 2.0);
    color += vec3(0.006, 0.012, 0.016) * crest;
    if (uHasReflection > 0.5 && vReflection.w > 0.0) {
      vec2 uv = vReflection.xy / vReflection.w + slope * 0.007;
      vec3 reflected = texture2D(uReflection, clamp(uv, 0.001, 0.999)).rgb;
      color = mix(color, reflected, fresnel);
    }
    vec3 moon = normalize(uLightDirection);
    float glint = pow(max(dot(reflect(-moon, normal), view), 0.0), 70.0);
    color += uLightColor * glint * 0.24;
    float alpha = 1.0 - smoothstep(uRadius * 0.73, uRadius, length(vWorld.xz));
    gl_FragColor = vec4(color, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function z({quality:e,reducedMotion:t,level:n=-.72,radius:i=15,color:a=`#203849`,frozen:u=!1,ocean:d=!1,geometry:f}){let{mood:h}=S(),w=(0,C.useRef)(null),T=(0,C.useRef)(null),D=x(),O=(0,C.useRef)(-1/0),k=(0,C.useRef)(1/60),A=(0,C.useMemo)(()=>e===`low`?void 0:new _(e===`high`?512:256,e===`high`?512:256),[e]),F=(0,C.useMemo)(()=>d?new s(i*2,i*2,e===`low`?48:128,e===`low`?48:128):void 0,[d,i,e]);(0,C.useEffect)(()=>()=>F?.dispose(),[F]);let z=(0,C.useMemo)(()=>({camera:new r,plane:new o,clip:new b,q:new b,direction:new g,look:new g,matrix:new v}),[]),B=(0,C.useRef)(z),V=(0,C.useMemo)(()=>new l({uniforms:{...p.clone(y.fog),uRipples:{value:I()},uReflection:{value:A?.texture??null},uIce:{value:u?E():null},uReflectionMatrix:{value:z.matrix},uHasReflection:{value:+!!A},uLightColor:{value:new c(h===`moonlight`?`#9ebede`:h===`dusk`?`#d1a2b5`:`#d9c3a0`)},uLightDirection:{value:new g(...h===`moonlight`?[-.35,.75,-.4]:[-.7,.63,.36])},uTime:{value:0},uRadius:{value:i},uColor:{value:new c(a)}},vertexShader:d?N:L,fragmentShader:u?j:d?M:R,fog:!0,transparent:!0,depthWrite:!1}),[A,z,i,a,u,d,h]);(0,C.useEffect)(()=>()=>V.dispose(),[V]),(0,C.useEffect)(()=>()=>A?.dispose(),[A]),m(({camera:i,gl:a,scene:o,clock:s},c)=>{if(!D.current||!w.current||!T.current||(T.current.uniforms.uTime.value=t||u?0:s.elapsedTime,!A||!(i instanceof r)||i.position.y<=n)||o.getObjectByName(`battle-event-effects`))return;let l=performance.now();k.current+=(Math.min(c,.1)-k.current)*.05;let d=Math.max(e===`high`?1e3/18:1e3/10,k.current>1/30?k.current*5e3:0);if(!t&&l-O.current<d)return;O.current=l;let f=B.current,p=f.camera;i.getWorldDirection(f.direction),f.look.copy(i.position).add(f.direction),f.look.y=n*2-f.look.y,p.position.copy(i.position),p.position.y=n*2-p.position.y,p.up.copy(i.up),p.up.y*=-1,p.lookAt(f.look),p.far=i.far,p.updateMatrixWorld(),p.projectionMatrix.copy(i.projectionMatrix),f.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(p.projectionMatrix).multiply(p.matrixWorldInverse),f.plane.set(new g(0,1,0),-n).applyMatrix4(p.matrixWorldInverse);let m=f.plane,h=f.clip.set(m.normal.x,m.normal.y,m.normal.z,m.constant),_=p.projectionMatrix.elements;f.q.set((Math.sign(h.x)+_[8])/_[0],(Math.sign(h.y)+_[9])/_[5],-1,(1+_[10])/_[14]),h.multiplyScalar(2/h.dot(f.q)),_[2]=h.x,_[6]=h.y,_[10]=h.z+1,_[14]=h.w;let v=a.getRenderTarget(),y=a.shadowMap.autoUpdate,b=a.xr.enabled;w.current.visible=!1;try{a.xr.enabled=!1,a.shadowMap.autoUpdate=!1,a.setRenderTarget(A),a.clear(),a.render(o,p)}finally{a.setRenderTarget(v),a.shadowMap.autoUpdate=y,a.xr.enabled=b,w.current.visible=!0}});let H=f??F;return(0,P.jsxs)(`mesh`,{ref:w,position:[0,n,0],rotation:[-Math.PI/2,0,0],children:[H?(0,P.jsx)(`primitive`,{object:H,attach:`geometry`}):(0,P.jsx)(`circleGeometry`,{args:[i,e===`low`?48:80]}),(0,P.jsx)(`primitive`,{ref:T,object:V,attach:`material`})]})}export{A as i,k as n,E as r,z as t};