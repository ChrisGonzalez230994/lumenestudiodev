import { useEffect, useRef, useState } from "react";

/**
 * Animated brand "fog" behind the whole page (WebGL, domain-warped noise).
 * - Follows the light/dark theme (html.lumen-dark) with a smooth colour fade.
 * - Drifts slowly and leans a little towards the pointer.
 * - Renders at reduced resolution, ~30 fps, pauses when the tab is hidden.
 * - Falls back to the CSS clouds when WebGL is not available.
 */

type RGB = [number, number, number];
const hex = (h: string): RGB => [
  parseInt(h.slice(1, 3), 16) / 255,
  parseInt(h.slice(3, 5), 16) / 255,
  parseInt(h.slice(5, 7), 16) / 255,
];

// base, lowlight, midtone, highlight
const LIGHT = ["#FBF8FF", "#F4CFE6", "#DCCBFF", "#FFD9BE"].map(hex);
const DARK = ["#07060C", "#2E0A2A", "#1E0E48", "#4A1C0C"].map(hex);

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform vec3 uBase, uLow, uMid, uHigh;

float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++){ v += a * noise(p); p = r * p * 2.02 + 3.1; a *= 0.5; }
  return v;
}
void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y) * 1.35;
  p += (uMouse - 0.5) * 0.35;
  float t = uTime * 0.035;

  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3) - t * 0.7));
  vec2 r = vec2(fbm(p + 3.5 * q + vec2(1.7, 9.2) + t * 1.4),
                fbm(p + 3.5 * q + vec2(8.3, 2.8) - t * 1.1));
  float f = fbm(p + 3.5 * r);

  vec3 c = mix(uBase, uLow, smoothstep(0.15, 0.85, f * f * 2.6));
  c = mix(c, uMid, smoothstep(0.35, 1.15, length(q)));
  c = mix(c, uHigh, smoothstep(0.25, 0.9, r.x * r.x * 1.4));
  // soften towards the base at the edges so text areas stay calm
  float v = smoothstep(1.35, 0.25, length(uv - 0.5) * 1.6);
  c = mix(uBase, c, 0.55 + 0.45 * v);
  gl_FragColor = vec4(c, 1.0);
}`;

function CssClouds() {
  return (
    <div aria-hidden="true" className="v2-clouds">
      <span className="v2-cloud v2-cloud-1" />
      <span className="v2-cloud v2-cloud-2" />
      <span className="v2-cloud v2-cloud-3" />
      <span className="v2-cloud v2-cloud-4" />
      <span className="v2-cloud v2-cloud-5" />
      <span className="v2-smoke v2-smoke-1" />
      <span className="v2-smoke v2-smoke-2" />
    </div>
  );
}

export function Clouds() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, depth: false });
    if (!gl) {
      setFallback(true);
      return;
    }

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setFallback(true);
      return;
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes"), uTime = u("uTime"), uMouse = u("uMouse");
    const uCols = [u("uBase"), u("uLow"), u("uMid"), u("uHigh")];

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const SCALE = 0.4; // render at 40% resolution; the fog is soft anyway

    const resize = () => {
      const w = Math.max(1, Math.round(window.innerWidth * SCALE));
      const h = Math.max(1, Math.round(window.innerHeight * SCALE));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, w, h);
    };
    resize();

    const isDark = () => document.documentElement.classList.contains("lumen-dark");
    let target = isDark() ? DARK : LIGHT;
    const cur: RGB[] = target.map((c) => [...c] as RGB);
    const mo = new MutationObserver(() => {
      target = isDark() ? DARK : LIGHT;
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX / window.innerWidth;
      mouse.ty = 1 - e.clientY / window.innerHeight;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", resize);

    let raf = 0;
    let last = 0;
    const start = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (now - last < 33) return; // ~30 fps
      last = now;
      for (let i = 0; i < 4; i++)
        for (let k = 0; k < 3; k++) cur[i][k] += (target[i][k] - cur[i][k]) * 0.15;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      uCols.forEach((l, i) => gl.uniform3f(l, cur[i][0], cur[i][1], cur[i][2]));
      gl.uniform1f(uTime, ((now - start) / 1000) * (reduce ? 0.25 : 1));
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(frame);
    };
    document.addEventListener("visibilitychange", onVis);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  if (fallback) return <CssClouds />;
  return <canvas ref={ref} aria-hidden="true" className="v2-fog" />;
}
