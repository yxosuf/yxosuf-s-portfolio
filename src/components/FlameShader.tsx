import { useEffect } from "react";

/**
 * Titan's exact Gradient Lab Rengoku flame shader, shared by every marked
 * `.ember` button, tab and box. One canvas moves to the hovered/focused
 * element, so the page never runs more than a single WebGL context.
 * Parameters from thesmallsquare.com/tools/gradient-lab embed:
 * colors #050505 #6e0b00 #c81e00 #ff5a00 #ffb300, shape 2, speed 1,
 * scale 1.61, warp 2.32, grain 0.15, intensity 1.9, vignette 0.5,
 * contrast 1.08, seed 4.1.
 */
const FRAGMENT = `
precision highp float;
uniform vec2 r; uniform float t;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
float hg(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float fb(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);
  for(int i=0;i<4;i++){v+=a*n(p);p=m*p;a*=.5;}return v;}
void main(){
  vec2 FC=gl_FragCoord.xy;
  float mn=min(r.x,r.y);
  vec2 p=(FC-.5*r)/mn;
  vec2 uv=p*mn/r+.5;
  float T=t;
  float sc=1.61, wp=2.32, sd=4.1, it=1.9;
  vec2 q=p*sc+sd;
  vec2 w=vec2(fb(q+vec2(0.,T*.07)),fb(q+vec2(5.2,1.3)-T*.05));
  vec2 z=vec2(fb(q+wp*w+vec2(1.7,9.2)+T*.09),fb(q+wp*w+vec2(8.3,2.8)-T*.06));
  float f=fb(q+wp*z);
  float m=smoothstep(.36,.78,f+.12*sin(T*.2));
  m=clamp(m*it,0.,1.5);
  vec3 c0=vec3(0.0196,0.0196,0.0196);
  vec3 c1=vec3(0.4314,0.0431,0.0);
  vec3 c2=vec3(0.7843,0.1176,0.0);
  vec3 c3=vec3(1.0,0.3529,0.0);
  vec3 c4=vec3(1.0,0.7020,0.0);
  vec3 tint=mix(c1,c2,smoothstep(.2,.8,z.x));
  tint=mix(tint,c3,smoothstep(.45,.95,z.y));
  vec3 col=mix(c0,tint,clamp(m,0.,1.));
  col=mix(col,c4,smoothstep(.55,1.,clamp(m,0.,1.)*f*1.25)*.85);
  col+=tint*max(m-1.,0.)*.5;
  col=pow(max(col,0.),vec3(1.08));
  vec2 vv=uv-.5; vv.x*=min(r.x/r.y,1.);
  col*=1.-0.5*pow(length(vv)*1.4,2.);
  vec2 gp=floor(FC)+floor(fract(T*8.)*64.)*vec2(17.,43.);
  float g=(hg(gp)+hg(gp+vec2(53.,97.))-1.)*.75;
  float lum=dot(col,vec3(.299,.587,.114));
  col+=g*0.15*(1.-.4*lum);
  gl_FragColor=vec4(clamp(col,0.,1.),1.);
}`;
const VERTEX = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

export function FlameShader() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = document.createElement("canvas");
    canvas.className = "flame-shader";
    canvas.setAttribute("aria-hidden", "true");
    const gl = canvas.getContext("webgl", { premultipliedAlpha: false });
    if (!gl) return;
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    document.documentElement.classList.add("flame-shader-active");
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(program, "r");
    const uT = gl.getUniformLocation(program, "t");

    let raf = 0;
    let active: HTMLElement | null = null;
    const t0 = performance.now();
    const frame = (now: number) => {
      if (!active) return;
      const w = canvas.clientWidth;
      const hgt = canvas.clientHeight;
      if (w && hgt) {
        if (canvas.width !== w || canvas.height !== hgt) {
          canvas.width = w;
          canvas.height = hgt;
        }
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(uR, canvas.width, canvas.height);
        gl.uniform1f(uT, 569.806 + (reduced ? 0 : (now - t0) / 1000));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      if (!reduced) raf = requestAnimationFrame(frame);
    };
    const attach = (el: HTMLElement) => {
      if (active === el) return;
      active = el;
      el.appendChild(canvas);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(frame);
    };
    const detach = (el: HTMLElement) => {
      if (active !== el) return;
      active = null;
      cancelAnimationFrame(raf);
      canvas.remove();
      document.documentElement.classList.remove("flame-shader-active");
    };
    const find = (e: Event) =>
      (e.target as HTMLElement).closest?.(".ember") as HTMLElement | null;
    const over = (e: Event) => {
      const el = find(e);
      if (el) attach(el);
    };
    const out = (e: Event) => {
      const el = find(e);
      if (el && !(e as PointerEvent).relatedTarget) detach(el);
      else if (el && !el.contains((e as PointerEvent).relatedTarget as Node)) detach(el);
    };
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);
    document.addEventListener("focusin", over);
    document.addEventListener("focusout", out);
    return () => {
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
      document.removeEventListener("focusin", over);
      document.removeEventListener("focusout", out);
      cancelAnimationFrame(raf);
      canvas.remove();
      document.documentElement.classList.remove("flame-shader-active");
    };
  }, []);
  return null;
}
