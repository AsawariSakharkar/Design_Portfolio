(function () {
  "use strict";

  const SPEED = 0.03;
  const SCALE = 2.2;
  const WARP = 0.9;
  const GRAIN = 0.09;
  const MAX_DPR = 2;
  const FRAME_INTERVAL = 1000 / 24;

  const canvas = document.getElementById("liquid");
  if (!canvas) return;

  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power"
  });
  if (!gl) {
    console.warn("WebGL is unavailable; using the liquid background gradient.");
    return;
  }

  const vertexSource = `
    attribute vec2 p;
    void main() {
      gl_Position = vec4(p, 0.0, 1.0);
    }
  `;

  const fragmentSource = `
    precision highp float;
    uniform vec2 res;
    uniform float t;
    uniform float scale;
    uniform float warp;
    uniform float grain;
    uniform float dpr;

    float hash(vec2 p) {
      vec3 q = fract(vec3(p.xyx) * 0.1031);
      q += vec3(dot(q, q.yzx + 33.33));
      return fract((q.x + q.y) * q.z);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
        f.y
      );
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / res;
      vec2 p = gl_FragCoord.xy / min(res.x, res.y);
      float top = smoothstep(0.0, 1.0, uv.y);
      float localScale = mix(scale * 0.72, scale * 1.32, top);
      float localWarp = mix(warp * 0.7, warp * 1.2, top);
      vec2 q = vec2((p.x + p.y) * 0.45, (p.y - p.x) * 0.85) * localScale;

      vec2 w = vec2(
        noise(q + vec2(1.7, t)),
        noise(q + vec2(8.3, -t))
      );
      q += (w - 0.5) * localWarp * 2.0;
      float n = noise(q + vec2(t * 0.5)) * 0.8 + noise(q * 2.0 - vec2(t)) * 0.2;

      float softness = mix(0.16, 0.02, top);
      softness = mix(softness * 0.5, softness * 1.5, noise(p * 2.3 + vec2(4.0)));
      float m = smoothstep(0.52 - softness, 0.52 + softness, n);
      float rim = 1.0 - smoothstep(0.0, 0.025, abs(n - 0.39));
      m = max(m, rim * 0.65);

      vec3 dark = vec3(0.239, 0.027, 0.051);
      vec3 mid = vec3(0.490, 0.220, 0.220);
      vec3 cream = vec3(0.788, 0.706, 0.600);
      vec3 col = m < 0.5 ? mix(dark, mid, m * 2.0) : mix(mid, cream, m * 2.0 - 1.0);
      col += (hash(floor(gl_FragCoord.xy / dpr * 1.3)) - 0.5) * grain;
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function compileShader(type, source) {
    const shader = gl.createShader(type);
    if (!shader) {
      console.error("Could not create the liquid background shader.");
      return null;
    }
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error("Liquid background shader compilation failed:", gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  const vertexShader = compileShader(gl.VERTEX_SHADER, vertexSource);
  const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
  if (!vertexShader || !fragmentShader) return;

  const program = gl.createProgram();
  if (!program) {
    console.error("Could not create the liquid background program.");
    return;
  }
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error("Liquid background program linking failed:", gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  if (!buffer) {
    console.error("Could not create the liquid background buffer.");
    gl.deleteProgram(program);
    return;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const uniforms = {
    resolution: gl.getUniformLocation(program, "res"),
    time: gl.getUniformLocation(program, "t"),
    scale: gl.getUniformLocation(program, "scale"),
    warp: gl.getUniformLocation(program, "warp"),
    grain: gl.getUniformLocation(program, "grain"),
    dpr: gl.getUniformLocation(program, "dpr")
  };
  if (Object.keys(uniforms).some(function (key) { return uniforms[key] === null; })) {
    console.error("A liquid background shader uniform could not be found.");
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
    return;
  }

  gl.uniform1f(uniforms.scale, SCALE);
  gl.uniform1f(uniforms.warp, WARP);
  gl.uniform1f(uniforms.grain, GRAIN);

  const still = SPEED === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let time = 0;
  let timer = 0;
  let frame = 0;

  function draw() {
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    const width = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const height = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    gl.uniform2f(uniforms.resolution, width, height);
    gl.uniform1f(uniforms.dpr, dpr);
    gl.uniform1f(uniforms.time, time);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function stop() {
    if (timer) {
      window.clearTimeout(timer);
      timer = 0;
    }
    if (frame) {
      window.cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  function schedule() {
    if (still || document.hidden || timer || frame) return;
    timer = window.setTimeout(function () {
      timer = 0;
      frame = window.requestAnimationFrame(function (timestamp) {
        frame = 0;
        time = timestamp / 1000 * SPEED;
        draw();
        schedule();
      });
    }, FRAME_INTERVAL);
  }

  draw();
  schedule();
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      stop();
    } else {
      draw();
      schedule();
    }
  });
  window.addEventListener("resize", function () {
    draw();
    schedule();
  }, { passive: true });
})();
