const CELL = 32;
const STRIDE = 5;

type WarpField = {
  canvas: HTMLCanvasElement;
  resize: (w: number, h: number) => void;
  begin: () => void;
  draw: (
    w: number,
    h: number,
    stars: { x: number; y: number; size: number; alpha: number; gold: boolean }[],
    logos: { x: number; y: number; size: number; alpha: number; gold: boolean; sprite: number }[],
  ) => void;
  end: () => void;
  destroy: () => void;
};

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function createWarpField(
  paperSprites: HTMLCanvasElement[],
  goldSprites: HTMLCanvasElement[],
): WarpField | null {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: false,
    premultipliedAlpha: false,
    preserveDrawingBuffer: false,
  });
  if (!gl) return null;

  const vertex = compile(
    gl,
    gl.VERTEX_SHADER,
    `
      attribute vec2 a_pos;
      attribute vec2 a_uv;
      attribute float a_alpha;
      uniform vec2 u_res;
      varying vec2 v_uv;
      varying float v_alpha;
      void main() {
        vec2 clip = (a_pos / u_res) * 2.0 - 1.0;
        gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
        v_uv = a_uv;
        v_alpha = a_alpha;
      }
    `,
  );
  const fragment = compile(
    gl,
    gl.FRAGMENT_SHADER,
    `
      precision mediump float;
      uniform sampler2D u_tex;
      varying vec2 v_uv;
      varying float v_alpha;
      void main() {
        vec4 color = texture2D(u_tex, v_uv);
        gl_FragColor = vec4(color.rgb, color.a * v_alpha);
      }
    `,
  );
  if (!vertex || !fragment) return null;

  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;

  const count = paperSprites.length;
  const cols = 8;
  const rows = Math.ceil((count * 2 + 2) / cols);
  const atlas = document.createElement('canvas');
  atlas.width = cols * CELL;
  atlas.height = rows * CELL;
  const atlasCtx = atlas.getContext('2d');
  if (!atlasCtx) return null;
  const place = (sprite: HTMLCanvasElement, index: number) => {
    const x = (index % cols) * CELL;
    const y = Math.floor(index / cols) * CELL;
    atlasCtx.drawImage(sprite, x, y, CELL, CELL);
  };
  paperSprites.forEach((sprite, index) => place(sprite, index));
  goldSprites.forEach((sprite, index) => place(sprite, count + index));
  const paintStar = (index: number, color: string) => {
    const x = (index % cols) * CELL;
    const y = Math.floor(index / cols) * CELL;
    atlasCtx.fillStyle = color;
    atlasCtx.beginPath();
    atlasCtx.arc(x + CELL / 2, y + CELL / 2, 10, 0, Math.PI * 2);
    atlasCtx.fill();
  };
  const paperStar = count * 2;
  const goldStar = count * 2 + 1;
  paintStar(paperStar, '#F0EDE8');
  paintStar(goldStar, '#C4A574');

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);

  const buffer = gl.createBuffer();
  const data = new Float32Array(2400 * 6 * STRIDE);
  const aPos = gl.getAttribLocation(program, 'a_pos');
  const aUv = gl.getAttribLocation(program, 'a_uv');
  const aAlpha = gl.getAttribLocation(program, 'a_alpha');
  const uRes = gl.getUniformLocation(program, 'u_res');

  const uvFor = (index: number) => {
    const x = (index % cols) * CELL;
    const y = Math.floor(index / cols) * CELL;
    return {
      u0: x / atlas.width,
      v0: y / atlas.height,
      u1: (x + CELL) / atlas.width,
      v1: (y + CELL) / atlas.height,
    };
  };

  let cursor = 0;
  const pushQuad = (
    x: number,
    y: number,
    size: number,
    alpha: number,
    index: number,
  ) => {
    if (cursor + 6 * STRIDE > data.length) return;
    const half = size / 2;
    const uv = uvFor(index);
    const corners = [
      [x - half, y - half, uv.u0, uv.v0],
      [x + half, y - half, uv.u1, uv.v0],
      [x - half, y + half, uv.u0, uv.v1],
      [x - half, y + half, uv.u0, uv.v1],
      [x + half, y - half, uv.u1, uv.v0],
      [x + half, y + half, uv.u1, uv.v1],
    ];
    for (const corner of corners) {
      data[cursor++] = corner[0];
      data[cursor++] = corner[1];
      data[cursor++] = corner[2];
      data[cursor++] = corner[3];
      data[cursor++] = alpha;
    }
  };

  return {
    canvas,
    resize(w, h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    },
    begin() {
      canvas.style.display = 'block';
    },
    draw(w, h, stars, logos) {
      cursor = 0;
      for (const star of stars) {
        pushQuad(star.x, star.y, star.size, star.alpha, star.gold ? goldStar : paperStar);
      }
      for (const logo of logos) {
        const index = logo.gold ? count + logo.sprite : logo.sprite;
        pushQuad(logo.x, logo.y, logo.size, logo.alpha, index);
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, cursor), gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(aPos);
      gl.enableVertexAttribArray(aUv);
      gl.enableVertexAttribArray(aAlpha);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, STRIDE * 4, 0);
      gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, STRIDE * 4, 8);
      gl.vertexAttribPointer(aAlpha, 1, gl.FLOAT, false, STRIDE * 4, 16);
      gl.uniform2f(uRes, w, h);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.drawArrays(gl.TRIANGLES, 0, cursor / STRIDE);
    },
    end() {
      canvas.style.display = 'none';
    },
    destroy() {
      canvas.remove();
      gl.deleteBuffer(buffer);
      gl.deleteTexture(texture);
      gl.deleteProgram(program);
    },
  };
}
