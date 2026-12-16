/** The orb of the «Выдох» app: breathes in for 4 s, holds for 7, breathes out for 8. */
const PHASES = [4, 7, 8], ROUND = 19, SMALL = 0.66;

const vertex = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }';
const fragment = `precision highp float;
uniform vec2 size; uniform float time, breath; uniform vec2 eye;
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float flow(vec2 p) { return noise(p) * .6 + noise(p * 2.1 + 7.) * .28 + noise(p * 4.3 + 19.) * .12; }
void main() {
  vec2 q = (gl_FragCoord.xy * 2. - size) / min(size.x, size.y);
  float px = 2. / min(size.x, size.y), r = .56 * breath, d = length(q);
  vec4 c = vec4(0.);
  // Circles on the water around it.
  for (int i = 0; i < 4; i++) {
    float k = float(i), edge = r + (.065 + .085 * k) * (.35 + .65 * breath) + .008 * sin(time * .8 - k * .9);
    float a = (1. - smoothstep(edge - .012, edge + .012, d)) * (.15 - .03 * k) * smoothstep(1., .82, d);
    c = mix(c, vec4(vec3(.36, .60, 1.), 1.), a);
  }
  vec4 halo = c;
  // The body.
  vec2 n = q / r; float z = sqrt(max(0., 1. - dot(n, n)));
  vec3 normal = vec3(n, z);
  vec2 bend = n * (1.05 - .3 * z);
  float a = flow(bend * 1.15 + vec2(time * .05, -time * .035)), b = flow(bend * 1.5 + a * 1.4 - vec2(time * .04, 0.));
  vec3 light = normalize(vec3(-.42 + eye.x * .45, .62 + eye.y * .45, .72));
  float lit = dot(normal, light) * .5 + .5 + (b - .5) * .34;
  vec3 col = mix(vec3(.17, .13, .82), vec3(.09, .30, 1.), smoothstep(.05, .48, lit));
  col = mix(col, vec3(.10, .56, 1.), smoothstep(.42, .72, lit));
  col = mix(col, vec3(.42, .86, 1.), smoothstep(.68, .98, lit));
  col += vec3(.75, .95, 1.) * pow(max(0., dot(normal, normalize(light + vec3(0., 0., .45)))), 26.) * .42;
  float rim = pow(1. - z, 3.2);
  col = mix(col, vec3(.55, .80, 1.), rim * .55 * smoothstep(-.9, .7, normal.y));
  col += vec3(.10, .22, .55) * pow(1. - z, 2.) * smoothstep(.2, -1., normal.y);
  float body = 1. - smoothstep(r - px * 1.2, r + px * 1.2, d);
  gl_FragColor = mix(halo, vec4(col, 1.), body);
}`;

const soft = (x: number) => x * x * x * (x * (6 * x - 15) + 10);
const size = (t: number) => t < 4 ? SMALL + (1 - SMALL) * soft(t / 4) : t < 11 ? 1 + 0.012 * Math.sin((t - 4) * 0.9) * Math.min(1, (11 - t) * 2) : 1 - (1 - SMALL) * soft((t - 11) / 8);

export function breathe(root: HTMLElement, still: MediaQueryList) {
  const canvas = root.querySelector('canvas')!, words = [...root.querySelectorAll('.orb-word span')], counts = [...root.querySelectorAll('.orb-count span')];
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) { root.classList.add('flat'); return; }
  const program = gl.createProgram()!;
  for (const [kind, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const s = gl.createShader(kind)!; gl.shaderSource(s, source); gl.compileShader(s); gl.attachShader(program, s);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { root.classList.add('flat'); return; }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(program, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0);
  const u = (name: string) => gl.getUniformLocation(program, name);
  const uSize = u('size'), uTime = u('time'), uBreath = u('breath'), uEye = u('eye');

  const fit = () => {
    const k = Math.min(devicePixelRatio || 1, 2), w = Math.round(canvas.clientWidth * k), h = Math.round(canvas.clientHeight * k);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
  };
  let phase = -1, eye = [0, 0], wish = [0, 0], visible = true, frame = 0;
  const began = performance.now() - 900;
  const draw = (t: number) => {
    fit();
    const s = t % ROUND, now = s < PHASES[0] ? 0 : s < PHASES[0] + PHASES[1] ? 1 : 2;
    if (now !== phase) { phase = now; words.forEach((w, i) => w.classList.toggle('on', i === now)); counts.forEach((w, i) => w.classList.toggle('on', i === now)); }
    eye = eye.map((v, i) => v + (wish[i] - v) * 0.05);
    gl.uniform2f(uSize, canvas.width, canvas.height); gl.uniform1f(uTime, t); gl.uniform1f(uBreath, size(s)); gl.uniform2f(uEye, eye[0], eye[1]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const loop = () => { frame = 0; draw((performance.now() - began) / 1000); if (visible && !still.matches) frame = requestAnimationFrame(loop); };
  const wake = () => { if (!frame) { if (still.matches) draw(3.9); else loop(); } };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); }).observe(canvas);
  addEventListener('resize', () => { if (still.matches) draw(3.9); });
  addEventListener('pointermove', (e) => { const b = canvas.getBoundingClientRect(); wish = [Math.max(-1, Math.min(1, (e.clientX - b.x - b.width / 2) / b.width)), -Math.max(-1, Math.min(1, (e.clientY - b.y - b.height / 2) / b.height))]; }, { passive: true });
  still.addEventListener('change', wake);
  wake();
}
