/* =====================================================================
   FX · fondo animado
   Humo de luz cálida sobre negro, con brasas que suben y una luz que
   sigue al ratón. WebGL sin librerías; si no hay WebGL, se queda negro.
   ===================================================================== */
var Background = (function () {
  var cv, gl, prog, u = {}, raf = 0, t0 = 0, mx = .5, my = .4, tx = .5, ty = .4, dimv = 1, scale = .5, running = false;

  var VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FS = [
    'precision mediump float;',
    'uniform vec2 r;uniform float t;uniform vec2 m;uniform float k;',
    'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);',
    ' return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}',
    'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}',
    'void main(){',
    ' vec2 uv=gl_FragCoord.xy/r;vec2 q=uv;q.x*=r.x/r.y;',
    ' float s=t*.035;',
    ' vec2 w=vec2(fbm(q*1.4+vec2(s,-s*.6)),fbm(q*1.4+vec2(-s*.8,s)+3.1));',
    ' float f=fbm(q*1.8+w*1.6+vec2(0.,-s*2.));',
    ' vec3 warm=vec3(1.,.55,.12),cool=vec3(.25,.32,.55);',
    ' float low=smoothstep(1.,-.1,uv.y);',
    ' vec3 c=mix(cool*.35,warm,low*.85)*pow(f,3.)*.42;',
    ' vec2 mm=m;mm.x*=r.x/r.y;float d=length(q-mm);',
    ' c+=warm*.10*exp(-d*d*5.);',
    /* brasas: puntos que suben despacio */
    ' vec2 g=q*vec2(9.,5.)+vec2(0.,t*.12);vec2 id=floor(g);vec2 gf=fract(g)-.5;',
    ' float e=h(id);vec2 o=vec2(h(id+3.)-.5,h(id+7.)-.5)*.6;',
    ' float spark=smoothstep(.05,0.,length(gf-o))*step(.86,e)*(.5+.5*sin(t*2.+e*40.));',
    ' c+=warm*spark*.55*low;',
    ' c*=k;',
    ' c+=(h(gl_FragCoord.xy+t)-.5)*.012;',
    ' gl_FragColor=vec4(c,1.);}'
  ].join('\n');

  function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; }
  function size() {
    var d = Math.min(1.5, window.devicePixelRatio || 1) * scale;
    cv.width = Math.round(innerWidth * d); cv.height = Math.round(innerHeight * d);
    if (gl) gl.viewport(0, 0, cv.width, cv.height);
  }
  function frame(ts) {
    raf = 0; if (!running) return;
    if (!t0) t0 = ts;
    mx += (tx - mx) * .04; my += (ty - my) * .04;
    gl.uniform2f(u.r, cv.width, cv.height); gl.uniform1f(u.t, REDUCED ? 8 : (ts - t0) / 1000);
    gl.uniform2f(u.m, mx, my); gl.uniform1f(u.k, dimv);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!REDUCED) raf = requestAnimationFrame(frame);
  }
  function init() {
    cv = $('bg');
    try { gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' }); } catch (e) { gl = null; }
    if (!gl) { document.body.classList.add('nogl'); return; }
    var v = sh(gl.VERTEX_SHADER, VS), f = sh(gl.FRAGMENT_SHADER, FS); if (!v || !f) { gl = null; document.body.classList.add('nogl'); return; }
    prog = gl.createProgram(); gl.attachShader(prog, v); gl.attachShader(prog, f); gl.linkProgram(prog); gl.useProgram(prog);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ['r', 't', 'm', 'k'].forEach(function (n) { u[n] = gl.getUniformLocation(prog, n); });
    size(); window.addEventListener('resize', size);
    window.addEventListener('pointermove', function (e) { tx = e.clientX / innerWidth; ty = 1 - e.clientY / innerHeight; }, { passive: true });
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
    start();
  }
  function start() { if (!gl || running) return; running = true; raf = requestAnimationFrame(frame); }
  function stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }
  return { init: init, dim: function (k) { dimv = k; if (REDUCED && gl) requestAnimationFrame(frame); } };
})();
