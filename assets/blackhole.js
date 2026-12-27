/*
 * 可轉動的黑洞（星航者介紹頁）。純 WebGL2，不需要其他函式庫。
 * 用法：<div data-blackhole><img src="備用圖"></div>，按鈕加 data-view="side|top|near"。
 * 不支援 WebGL2 或出錯時，畫面就留著備用圖。
 *
 * 光線彎曲與吸積盤的算法改寫自 Threejs-Awesome-Graphics-Agent-Skills，授權如下：
 *
 * MIT License
 *
 * Copyright (c) 2026 Scott Sun
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
(function () {
  var VERT = "#version 300 es\nvoid main(){ vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }";
  /* 長度單位：事件視界半徑 = 1 */
  var FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform vec3 uPos, uRt, uUp, uFw; uniform vec2 uTan; uniform float uT;
out vec4 frag;
const float RI = 3.0, RO = 12.0, BOUND = 16.0;

float hash13(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
float vnoise(vec3 p){
  vec3 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash13(i), hash13(i + vec3(1,0,0)), u.x), mix(hash13(i + vec3(0,1,0)), hash13(i + vec3(1,1,0)), u.x), u.y),
    mix(mix(hash13(i + vec3(0,0,1)), hash13(i + vec3(1,0,1)), u.x), mix(hash13(i + vec3(0,1,1)), hash13(i + vec3(1,1,1)), u.x), u.y), u.z);
}
float fbm(vec3 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.02 + vec3(11.7, 7.3, 5.1); a *= 0.5; } return s; }
vec3 blackbody(float t){
  t = clamp(t, 1000.0, 40000.0) * 0.01; float r, g, b;
  if (t <= 66.0) { r = 255.0; g = 99.4708 * log(t) - 161.1196; }
  else { r = 329.6987 * pow(t - 60.0, -0.13320); g = 288.1222 * pow(t - 60.0, -0.07551); }
  b = t >= 66.0 ? 255.0 : t <= 19.0 ? 0.0 : 138.5177 * log(t - 10.0) - 305.0448;
  vec3 c = clamp(vec3(r, g, b) / 255.0, 0.0, 1.0); return c * c;
}
vec3 sky(vec3 d){
  vec3 col = vec3(0.0);
  for (int l = 0; l < 2; l++) {
    vec3 p = d * (70.0 + float(l) * 90.0), id = floor(p), f = fract(p);
    float h = hash13(id); vec3 sp = 0.2 + 0.6 * vec3(hash13(id + 7.1), hash13(id + 13.7), hash13(id + 27.3));
    vec3 q = f - sp;
    col += pow(h, 34.0) * 5.0 * exp(-dot(q, q) * 90.0) * mix(vec3(1.0, 0.86, 0.72), vec3(0.8, 0.88, 1.0), hash13(id + 3.3));
  }
  float band = exp(-pow(dot(d, normalize(vec3(0.35, 1.0, 0.2))) * 3.5, 2.0));
  return col + band * vec3(0.060, 0.048, 0.036) * fbm(d * 5.0);
}
/* 內圈轉得比外圈快，紋理會越捲越細，所以用兩層輪流重置、交叉淡化 */
float gas(float r, float ang, float om, float tau, float seed){
  float a = ang - om * tau; vec3 q = vec3(cos(a) * r, sin(a) * r, 0.35 * r + seed);
  return (0.30 + 0.70 * smoothstep(0.32, 0.85, fbm(q * 1.15))) * (0.78 + 0.34 * vnoise(q * 4.2));
}
vec4 disk(vec3 p, vec3 rd){
  float r = length(p.xz), fade = smoothstep(RI, RI + 0.35, r) * (1.0 - smoothstep(RO * 0.55, RO, r));
  if (fade < 0.002) return vec4(0.0);
  float ang = atan(p.z, p.x), om = 0.7071 * pow(r, -1.5), f1 = fract(uT / 80.0), f2 = fract(uT / 80.0 + 0.5);
  float dens = mix(gas(r, ang, om, 15.0 + f2 * 80.0, 9.0), gas(r, ang, om, 15.0 + f1 * 80.0, 0.0), 1.0 - abs(f1 * 2.0 - 1.0));
  float em = pow(max(1.0 - sqrt(RI * 0.95 / r), 0.0), 0.6) * pow(RI / r, 2.0);
  float v = clamp(sqrt(0.5 / max(r - 1.0, 0.4)), 0.0, 0.92), mu = dot(normalize(vec3(-p.z, 0.0, p.x)), -rd);
  float s = sqrt(1.0 - v * v) / (1.0 - v * mu) * sqrt(max(1.0 - 1.0 / r, 0.03));
  return vec4(blackbody(5800.0 * pow(RI / r, 0.75) * s) * em * dens * s * s * s * 10.0 * fade, clamp(dens * 1.25, 0.0, 1.0) * fade);
}
void main(){
  vec2 ndc = gl_FragCoord.xy / uRes * 2.0 - 1.0;
  vec3 rd = normalize(uFw + ndc.x * uTan.x * uRt + ndc.y * uTan.y * uUp), p = uPos, v = rd, col = vec3(0.0);
  float tc = -dot(p, rd), b2 = dot(p, p) - tc * tc, T = 1.0, hits = 0.0; bool esc = true;
  if (b2 < BOUND * BOUND) {
    if (dot(p, p) > BOUND * BOUND) p += rd * (tc - sqrt(BOUND * BOUND - b2));
    vec3 h = cross(p, v); float h2 = dot(h, h); esc = false;
    for (int i = 0; i < 110; i++) {
      float r2 = dot(p, p), r = sqrt(r2);
      if (r < 1.02) break;
      if (r > BOUND + 0.01 && dot(p, v) > 0.0) { esc = true; break; }
      float dt = clamp((r - 1.0) * 0.22, 0.03, 1.8);
      vec3 pm = p + v * (dt * 0.5), vm = v - 1.5 * h2 * p / max(r2 * r2 * r, 0.05) * (dt * 0.5);
      float m2 = dot(pm, pm);
      vec3 pn = p + vm * dt, vn = v - 1.5 * h2 * pm / max(m2 * m2 * sqrt(m2), 0.05) * dt;
      if (dot(pn, pn) < 1.0) break;
      if (p.y * pn.y < 0.0) {
        float f = p.y / (p.y - pn.y); vec3 hp = mix(p, pn, f); float hr = length(hp.xz);
        if (hr > RI && hr < RO) {
          vec4 d = disk(hp, normalize(mix(v, vn, f))); hits += 1.0;
          col += T * d.rgb * (hits > 2.5 ? 0.06 : 1.0); T *= 1.0 - d.a; if (T < 0.02) break;
        }
      }
      p = pn; v = vn;
    }
    /* 計算範圍邊緣的彎曲量淡出，避免星空出現接縫 */
    v = mix(rd, normalize(v), 1.0 - smoothstep(BOUND * 0.6, BOUND * 0.98, sqrt(max(b2, 0.0))));
  }
  if (esc) col += T * sky(normalize(v));
  col = clamp(col * (2.51 * col + 0.03) / (col * (2.43 * col + 0.59) + 0.14), 0.0, 1.0);
  frag = vec4(pow(col, vec3(1.0 / 2.2)), 1.0);
}`;
  var VIEWS = { side: { p: 0.13, d: 25 }, top: { p: 1.05, d: 27 }, near: { p: 0.2, d: 14 } };
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("[data-blackhole]").forEach(function (box) {
    var cv = document.createElement("canvas"), gl = cv.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
    if (!gl) return;
    function shader(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
    var pr = gl.createProgram();
    gl.attachShader(pr, shader(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, shader(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn("blackhole", gl.getProgramInfoLog(pr)); return; }
    gl.useProgram(pr);
    var U = {}; ["uRes", "uPos", "uRt", "uUp", "uFw", "uTan", "uT"].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });

    var yaw = 0.5, pitch = VIEWS.side.p, dist = VIEWS.side.d, to = { p: pitch, d: dist }, t = 0, last = 0, drawn = 0;
    var budget = 700000, slow = 0, fast = 0, lowered = false, drag = null, spin = 0, visible = false, raf = 0;

    /* 依裝置速度調整解析度：慢就降，一直很順才升 */
    function resize() {
      var w = box.clientWidth, h = box.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2), k = Math.min(dpr, Math.sqrt(budget / Math.max(1, w * h)));
      cv.width = Math.max(2, Math.round(w * k)); cv.height = Math.max(2, Math.round(h * k));
    }
    function draw() {
      var a = cv.width / cv.height, tx = Math.max(0.54, 0.4 * a), cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform2f(U.uRes, cv.width, cv.height); gl.uniform2f(U.uTan, tx, tx / a); gl.uniform1f(U.uT, t);
      gl.uniform3f(U.uPos, dist * cp * sy, dist * sp, dist * cp * cy);
      gl.uniform3f(U.uFw, -cp * sy, -sp, -cp * cy); gl.uniform3f(U.uRt, cy, 0, -sy); gl.uniform3f(U.uUp, -sp * sy, cp, -sp * cy);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function moving() { return drag || Math.abs(spin) > 0.0005 || Math.abs(to.p - pitch) > 0.002 || Math.abs(to.d - dist) > 0.02; }
    function loop(now) {
      raf = 0; if (!visible || document.hidden) { last = 0; return; }
      var gap = last ? now - last : 16; last = now;
      if (gap < 200) {
        if (gap > 26) { slow++; fast = 0; } else { fast++; if (slow > 0) slow -= 0.25; }
        if (slow > 14 && budget > 90000) { budget *= 0.65; lowered = true; slow = 0; resize(); }
        else if (!lowered && fast > 150 && budget < 1600000) { budget *= 1.5; fast = 0; resize(); }
      }
      /* 沒有在轉的時候每秒畫約 30 次就好，省電 */
      if (moving() || now - drawn > 30) {
        var dt = Math.min(0.1, drawn ? (now - drawn) / 1000 : 0.016); drawn = now;
        if (!still) { t += dt; if (!drag) yaw += dt * 0.035; }
        if (!drag) { yaw += spin; spin *= Math.pow(0.04, dt); }
        var e = still ? 1 : 1 - Math.pow(0.02, dt); pitch += (to.p - pitch) * e; dist += (to.d - dist) * e;
        draw();
      }
      if (!still || moving()) kick();
    }
    function kick() { if (!raf && visible) raf = requestAnimationFrame(loop); }
    function clampP(v) { return Math.max(-1.35, Math.min(1.35, v)); }

    box.addEventListener("pointerdown", function (e) { if (e.button) return; drag = { x: e.clientX, y: e.clientY }; spin = 0; try { box.setPointerCapture(e.pointerId); } catch (x) {} box.classList.add("held", "touched"); kick(); });
    box.addEventListener("pointermove", function (e) {
      if (!drag) return; var k = 4 / box.clientWidth, dx = (e.clientX - drag.x) * k;
      yaw -= dx; spin = -dx * 0.5; to.p = pitch = clampP(pitch + (e.clientY - drag.y) * k); drag.x = e.clientX; drag.y = e.clientY; mark(); kick();
    });
    function end() { drag = null; box.classList.remove("held"); if (still) spin = 0; kick(); }
    box.addEventListener("pointerup", end); box.addEventListener("pointercancel", end);
    box.addEventListener("keydown", function (e) {
      var d = { ArrowLeft: [0.15, 0], ArrowRight: [-0.15, 0], ArrowUp: [0, 0.12], ArrowDown: [0, -0.12] }[e.key]; if (!d) return;
      e.preventDefault(); yaw += d[0]; to.p = clampP(to.p + d[1]); if (still) { pitch = to.p; draw(); } mark(); kick();
    });
    var btns = document.querySelectorAll("[data-view]");
    function mark(name) { btns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-view") === name); }); }
    btns.forEach(function (b) { b.addEventListener("click", function () { var n = b.getAttribute("data-view"), v = VIEWS[n]; to = { p: v.p, d: v.d }; mark(n); kick(); }); });

    cv.addEventListener("webglcontextlost", function () { visible = false; box.classList.remove("live"); cv.remove(); });
    box.appendChild(cv); resize(); draw(); box.classList.add("live"); box.tabIndex = 0;
    btns.forEach(function (b) { b.parentNode.hidden = false; });
    new ResizeObserver(function () { resize(); draw(); }).observe(box);
    new IntersectionObserver(function (es) { visible = es[es.length - 1].isIntersecting; last = 0; kick(); }).observe(box);
    document.addEventListener("visibilitychange", function () { last = 0; kick(); });
  });
})();
