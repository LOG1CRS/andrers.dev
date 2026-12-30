/** Minimal WebGL2 helper: one fragment shader on a full-screen triangle. */
export function createQuad(canvas: HTMLCanvasElement, fragment: string) {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "high-performance",
  });
  if (!gl) return null;

  const program = gl.createProgram()!;
  const add = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(program, s);
    return s;
  };
  add(
    gl.VERTEX_SHADER,
    `#version 300 es
void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2. - 1., 0., 1.); }`,
  );
  const fs = add(gl.FRAGMENT_SHADER, `#version 300 es\nprecision highp float;\n${fragment}`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getShaderInfoLog(fs) || gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);

  const loc = new Map<string, WebGLUniformLocation | null>();
  const at = (n: string) => {
    if (!loc.has(n)) loc.set(n, gl.getUniformLocation(program, n));
    return loc.get(n)!;
  };

  return {
    gl,
    set(name: string, ...v: number[]) {
      const l = at(name);
      if (v.length === 1) gl.uniform1f(l, v[0]);
      else if (v.length === 2) gl.uniform2f(l, v[0], v[1]);
      else if (v.length === 3) gl.uniform3f(l, v[0], v[1], v[2]);
      else gl.uniform4f(l, v[0], v[1], v[2], v[3]);
    },
    array(name: string, v: Float32Array) {
      gl.uniform1fv(at(name), v);
    },
    unit(name: string, unit: number) {
      gl.uniform1i(at(name), unit);
    },
    field(data: Float32Array, w: number, h: number) {
      const t = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, w, h, 0, gl.RED, gl.FLOAT, data);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return t;
    },
    bind(unit: number, t: WebGLTexture) {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, t);
    },
    size(w: number, h: number) {
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      this.set("uRes", w, h);
    },
    draw() {
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
export type Quad = NonNullable<ReturnType<typeof createQuad>>;
