import{t as e}from"./motion.CjVWasx4.js";var t=.066,n=t*.6,r=1.21,i=.55,a=Math.floor(40*Math.PI/n),o=Math.log(r)*n/(2*Math.PI),s=i*Math.exp(o*a),c=.5,l=.45;function u(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function d(e=a,t=20261223){let n=u(t),r=Array.from({length:Math.ceil(e/7)+2},n);return Float32Array.from({length:e},(e,t)=>{let i=t/7,a=Math.floor(i),o=i-a,s=o*o*(3-2*o);return .6*(r[a]*(1-s)+r[a+1]*s)+.4*n()})}var f=e=>Math.min(1,Math.max(0,e)),p=e=>Math.exp(-f(e)*Math.log(s/c));function m(e,t){return f((e-l)/(t-l))**1.25}var h=.25,g=1.3,_=.82,v=[`tool`,`group`,`project`,`leader`],y={tool:[.553,.596,.639],group:[.914,.922,.918],project:[1,.812,.051],leader:[.337,.376,.42]},b=[`group`,`project`],x=112,S=96,C=160,w=124,T=12,E=`#version 300 es
precision highp float;
uniform vec2 view;
uniform vec2 center;
uniform float focal;
uniform float turn;
uniform float gone;
uniform vec2 lean;
uniform vec2 vanish;
uniform vec3 hole;
const float STEP = ${n.toFixed(6)};
const float RISE = ${o.toFixed(8)};
const float FIRST = ${i.toFixed(4)};
const float END = ${s.toFixed(4)};
const float NEAR = ${.1.toFixed(4)};
const float EM = ${t.toFixed(4)};

// Where a point of the wall is on screen: x and y in pixels, then its depth and how far away it looks.
vec4 wall(float slot, float deeper, out vec2 out_dir) {
  float angle = turn - slot * STEP;
  float z = FIRST * exp(slot * RISE + deeper) * gone;
  out_dir = vec2(cos(angle), sin(angle));
  vec2 at = center + ((lean + out_dir) / max(z, 0.001) + vanish) * focal;
  return vec4(at, z, clamp(log(max(z, 1.0)) / log(END), 0.0, 1.0));
}
float seen(vec4 place) {
  float near = clamp((place.z - NEAR) / 0.35, 0.0, 1.0);
  float open = step(hole.z, distance(place.xy, hole.xy));
  return near * open * pow(1.0 - place.w, 1.5);
}
vec4 screen(vec2 at) {
  vec2 clip = at / view * 2.0 - 1.0;
  return vec4(clip.x, -clip.y, 0.0, 1.0);
}`,D=`${E}
layout(location = 0) in vec2 corner;
layout(location = 1) in float slot;
layout(location = 2) in vec2 cell;
layout(location = 3) in vec3 tint;
layout(location = 4) in float grip;
uniform float wear;
uniform float burst;
uniform float typed;
uniform vec2 pointer;
uniform vec2 sheet;
out vec2 uv;
out vec4 color;
void main() {
  vec2 dir;
  vec4 place = wall(slot, 0.0, dir);
  float far = distance(place.xy, pointer) / focal;
  // Deep letters are sparse. Holding wears all of them, and letting go blows away those near the pointer.
  float lost = 0.16 + 0.34 * place.w + wear + burst * (0.4 + 0.9 * exp(-far * far / 0.1));
  float alpha = seen(place) * step(lost, grip) * step(fract(grip * 13.7), typed);
  // A letter stands on the wall with its head to the middle, and reads from left to right at the bottom.
  float size = EM * focal / max(place.z, 0.001) / ${x.toFixed(1)};
  vec2 local = vec2((corner.x - 0.5) * ${S.toFixed(1)}, ${w.toFixed(1)} - corner.y * ${C.toFixed(1)}) * size;
  vec2 at = place.xy + vec2(dir.y, -dir.x) * local.x - dir * local.y;
  gl_Position = alpha > 0.0 ? screen(at) : vec4(2.0, 2.0, 0.0, 1.0);
  uv = (cell + corner) / sheet;
  color = vec4(tint, alpha);
}`,O=`#version 300 es
precision mediump float;
uniform sampler2D letters;
in vec2 uv;
in vec4 color;
out vec4 result;
void main() {
  float ink = texture(letters, uv).a * color.a;
  result = vec4(color.rgb * ink, ink);
}`,k=`${E}
layout(location = 0) in float slot;
uniform float ratio;
out float alpha;
void main() {
  vec2 dir;
  vec4 place = wall(slot, ${(Math.log(r)/2).toFixed(4)}, dir);
  alpha = 0.75 * seen(place);
  gl_Position = alpha > 0.0 ? screen(place.xy) : vec4(2.0, 2.0, 0.0, 1.0);
  gl_PointSize = clamp(0.008 * focal / max(place.z, 0.001), 1.2 * ratio, 28.0 * ratio);
}`,A=`#version 300 es
precision mediump float;
in float alpha;
out vec4 result;
void main() {
  float round = 1.0 - smoothstep(0.35, 0.5, distance(gl_PointCoord, vec2(0.5)));
  result = vec4(vec3(0.62, 0.66, 0.7) * alpha * round, alpha * round);
}`,j=`#version 300 es
void main() {
  gl_Position = vec4(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0, 0.0, 1.0);
}`,M=`#version 300 es
precision highp float;
uniform vec2 view;
uniform vec3 hole;
uniform float ratio;
out vec4 result;
void main() {
  float far = distance(vec2(gl_FragCoord.x, view.y - gl_FragCoord.y), hole.xy);
  float solid = hole.z < 0.5 ? 1.0 : smoothstep(hole.z - 1.0, hole.z + 1.0, far);
  float rim = (1.0 - smoothstep(0.0, 1.5 * ratio, abs(far - hole.z))) * step(0.5, hole.z);
  vec3 color = mix(vec3(0.102, 0.125, 0.161), vec3(1.0, 0.812, 0.051), rim);
  float alpha = max(solid, rim);
  result = vec4(color * alpha, alpha);
}`,N=e=>Math.min(1,Math.max(0,e)),P=e=>{let t=N(e);return t*t*(3-2*t)};function F(e,t,n){let r=e.createProgram();for(let[i,a]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let t=e.createShader(i);if(e.shaderSource(t,a),e.compileShader(t),!e.getShaderParameter(t,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(t)??`shader`);e.attachShader(r,t)}if(e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(e.getProgramInfoLog(r)??`program`);let i=new Map;return{made:r,at:t=>(i.has(t)||i.set(t,e.getUniformLocation(r,t)),i.get(t))}}function I(e){let t=Math.ceil(2*e.length/T),n=new OffscreenCanvas(1152,t*C),r=n.getContext(`2d`);r.fillStyle=`#fff`,r.textAlign=`center`,r.textBaseline=`alphabetic`;let i=new Map;for(let[t,n]of[[500,!1],[700,!0]]){r.font=`${t} condensed ${x}px "Martian Mono"`;for(let t of e){let e=i.size%T,a=Math.floor(i.size/T);i.set(`${n}${t}`,[e,a]),r.fillText(t,(e+.5)*S,a*C+w)}}return{canvas:n,cells:i,rows:t}}var L=()=>e()&&!(`flat`in document.documentElement.dataset);function R(e,t,n){e.addEventListener(`webglcontextlost`,()=>document.documentElement.dataset.flat=``);let r=n.split(`	`).map(e=>({kind:v.find(t=>t[0]===e[0]),text:e.slice(1)})),i=I([...new Set(r.flatMap(({text:e})=>[...e]))].filter(e=>e!==` `)),o=d(),s=[],c=0;for(let{kind:e,text:t}of r)for(let n of t){if(n!==` `){let[t,r]=i.cells.get(`${b.includes(e)}${n}`),a=e===`project`?.55+.45*o[c]:o[c];s.push(c,t,r,...y[e],a)}c+=1}let l=s.length/7,u=Float32Array.from({length:Math.floor(a/3)},(e,t)=>t*3),f=F(t,D,O),p=F(t,k,A),m=F(t,j,M),h=t.createVertexArray();t.bindVertexArray(h),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array(s),t.STATIC_DRAW);for(let[e,n,r]of[[1,1,0],[2,2,1],[3,3,3],[4,1,6]])t.enableVertexAttribArray(e),t.vertexAttribPointer(e,n,t.FLOAT,!1,28,r*4),t.vertexAttribDivisor(e,1);let g=t.createVertexArray();t.bindVertexArray(g),t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,u,t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,1,t.FLOAT,!1,0,0);let _=t.createVertexArray();return t.bindTexture(t.TEXTURE_2D,t.createTexture()),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,i.canvas),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),function(n){let r=Math.min(devicePixelRatio,2),a=Math.round(e.clientWidth*r),o=Math.round(e.clientHeight*r);(e.width!==a||e.height!==o)&&(e.width=a,e.height=o),t.viewport(0,0,a,o),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT);let s=({made:e,at:i})=>{t.useProgram(e),t.uniform2f(i(`view`),a,o),t.uniform2f(i(`center`),n.center[0]*r,n.center[1]*r),t.uniform1f(i(`focal`),n.focal*r),t.uniform1f(i(`turn`),n.turn),t.uniform1f(i(`gone`),n.gone),t.uniform2f(i(`lean`),...n.lean),t.uniform2f(i(`vanish`),...n.vanish),t.uniform3f(i(`hole`),n.hole[0]*r,n.hole[1]*r,n.hole[2]*r),t.uniform1f(i(`ratio`),r)};s(m),t.bindVertexArray(_),t.drawArrays(t.TRIANGLES,0,3),s(p),t.bindVertexArray(g),t.drawArrays(t.POINTS,0,u.length),s(f),t.uniform1f(f.at(`wear`),n.wear),t.uniform1f(f.at(`burst`),n.burst),t.uniform1f(f.at(`typed`),n.typed),t.uniform2f(f.at(`pointer`),n.pointer[0]*r,n.pointer[1]*r),t.uniform2f(f.at(`sheet`),T,i.rows),t.bindVertexArray(h),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,l)}}function z(e,t){let n=e.closest(`[data-dive]`),r=e.parentElement,i=n.nextElementSibling,a=e.querySelector(`canvas`),o=e.querySelector(`[data-hold]`),s=matchMedia(`(min-width: 62rem)`),c={x:0,y:0,over:!1,mouse:!1},l={x:0,y:0},u=!1,d=0,f=0;addEventListener(`pointermove`,e=>{let t=a.getBoundingClientRect();c.x=e.clientX-t.left,c.y=e.clientY-t.top,c.mouse=e.pointerType===`mouse`,c.over=e.target===a}),a.addEventListener(`pointerdown`,e=>{e.pointerType===`mouse`&&e.button===0&&(u=!0,e.preventDefault())});let v=()=>{u&&(u=!1,f=Math.max(f,.25+.75*d),d=0)};addEventListener(`pointerup`,v),addEventListener(`pointercancel`,v),addEventListener(`blur`,v);function y(e,n,r,i){let o=a.clientWidth,u=a.clientHeight,h=s.matches,g=1-P(n/.6);t({turn:.045*e,gone:p(n),center:[h?o*(.75-.25*r):o/2,u/2],focal:.62*Math.min(u,h?o*.7:o),lean:[g*(.24+.08*l.x),g*(.16+.08*l.y)],vanish:[(1-n)*.09*l.x,(1-n)*.09*l.y],hole:[o/2,u/2,m(n,i)*1.03*Math.hypot(o/2,u/2)],wear:.42*d,burst:f,typed:N(e/1.8),pointer:[c.x,c.y]})}function b(e,t,n,r){if(!i)return;if(e<=.4||e>=t){i.style.transform&&(i.style.transform=i.style.transformOrigin=i.style.willChange=i.style.boxShadow=``);return}let a=m(e,t),o=_+.18000000000000005*a;i.style.willChange=`transform`,i.style.boxShadow||(i.style.boxShadow=`0 0 0 15vmax ${getComputedStyle(i).backgroundColor}`),i.style.transformOrigin=`50% ${innerHeight/2}px`,i.style.transform=`translateY(${(r*a-n).toFixed(1)}px) scale(${o.toFixed(4)})`}let x=0,S=0,C=L(),w=0,T=``;requestAnimationFrame(function e(t){requestAnimationFrame(e);let i=L(),p=n.getBoundingClientRect(),m=p.bottom+(parseFloat(getComputedStyle(n).marginBottom)||0);i!==C&&(C=i,w<innerHeight?scrollBy({top:m-w,behavior:`instant`}):i||scrollTo({top:0,behavior:`instant`}),i||b(0,1,0,0)),w=m;let _=Math.min(t-S,100)/1e3;if(S=t,!i)return;let v=p.height-r.offsetHeight,E=s.matches&&v>1?N(-p.top/v):0,D=N(E/h),O=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0,k=v>1?Math.max(.7,1-(O+1)/v):1;if(n.style.setProperty(`--open`,D.toFixed(4)),n.toggleAttribute(`data-open`,D>=1),n.toggleAttribute(`data-arrived`,E>=k),b(E,k,m,(1-k)*v),p.bottom<=0)return;x+=_;let A=Math.min(1,_*4);l.x+=(N(c.x/a.clientWidth)*2-1-l.x)*A,l.y+=(N(c.y/a.clientHeight)*2-1-l.y)*A,d=u?Math.min(1,d+_/g):0,f*=Math.exp(-_/1.5),y(x,E,D,k);let j=c.over&&c.mouse&&E<.4,M=u?d<1?o.dataset.keep:o.dataset.release:o.dataset.hold;M!==T&&(o.textContent=T=M),o.style.opacity=j?`1`:`0`,o.style.transform=`translate(${c.x+14}px, ${c.y+14}px)`})}var B=.7;function V(e,t){let n=e.querySelector(`canvas`),r=0,i=0;requestAnimationFrame(function a(o){requestAnimationFrame(a);let s=Math.min(o-i,100)/1e3;if(i=o,!L())return;let c=e.getBoundingClientRect().top,l=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0,u=Math.min(B*innerHeight,innerHeight-l-1),d=N((innerHeight-c)/u);if(e.style.visibility=d>=1?`hidden`:``,d<=0||d>=1)return;r+=s;let f=n.clientWidth,m=Math.min(n.clientHeight,innerHeight-c),h=[f/2,m/2];t({turn:.045*r,gone:p(.08+.55*d),center:h,focal:.62*Math.min(innerHeight,f),lean:[0,0],vanish:[0,0],hole:[...h,N((d-.2)/.8)**1.3*1.03*Math.hypot(f/2,m/2)],wear:0,burst:0,typed:1,pointer:[0,0]})})}var H=document.querySelector(`[data-tunnel]`),U=document.querySelector(`[data-tunnel-end]`);if(H){let e=H.dataset.tunnel,t={antialias:!0,premultipliedAlpha:!0},n=H.querySelector(`canvas`).getContext(`webgl2`,t),r=U?.querySelector(`canvas`).getContext(`webgl2`,t);if(!n)document.documentElement.dataset.flat=``;else{let t=()=>{z(H,R(H.querySelector(`canvas`),n,e)),U&&r&&V(U,R(U.querySelector(`canvas`),r,e))},i=[500,700].map(e=>document.fonts.load(`${e} condensed ${x}px "Martian Mono"`));Promise.all(i).then(t,t)}}