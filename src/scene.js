import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const pi = Math.PI;
function add(parent, obj, x = 0, y = 0, z = 0) {
  parent.add(obj);
  obj.position.set(x, y, z);
  return obj;
}
const group = (p, ...xyz) => add(p, new T.Group(), ...xyz);
const mat = (color, metalness = 0.12, roughness = 0.27) =>
  new T.MeshStandardMaterial({ color, metalness, roughness });
const flat = (color) => new T.MeshBasicMaterial({ color, toneMapped: false });
const mesh = (p, g, m, ...pos) => add(p, new T.Mesh(g, m), ...pos);
function box(p, m, x, y, z, w, h, d, r) {
  return mesh(p, new RoundedBoxGeometry(w, h, d, 6, r), m, x, y, z);
}
function ball(p, m, x, y, z, w, h = w, d = w) {
  let a = mesh(p, new T.SphereGeometry(1, 36, 24), m, x, y, z);
  a.scale.set(w, h, d);
  return a;
}
function drum(p, m, x, y, z, r, h, axis = "y", b = r) {
  let o = mesh(p, new T.CylinderGeometry(r, b, h, 56), m, x, y, z);
  if (axis === "x") o.rotation.z = pi / 2;
  if (axis === "z") o.rotation.x = pi / 2;
  return o;
}
function tube(p, m, points, r) {
  return mesh(
    p,
    new T.TubeGeometry(
      new T.CatmullRomCurve3(points.map((v) => new T.Vector3(...v))),
      24,
      r,
      8,
    ),
    m,
  );
}
function text(p, label, color, x, y, z, size) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = color;
  ctx.font = "900 164px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, 256, 135, 490);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  return mesh(
    p,
    new T.PlaneGeometry(size * 2, size),
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
    x,
    y,
    z,
  );
}
function glow(p, x, y, z, size, color) {
  let c = document.createElement("canvas");
  c.width = c.height = 128;
  let ctx = c.getContext("2d");
  let g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "white");
  g.addColorStop(0.26, "#ffffff6b");
  g.addColorStop(1, "#fff0");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const s = add(
    p,
    new T.Sprite(
      new T.SpriteMaterial({
        map: new T.CanvasTexture(c),
        color,
        transparent: true,
        opacity: 0.62,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    ),
    x,
    y,
    z,
  );
  s.scale.setScalar(size);
  return s;
}
function robot(parent, P) {
  const { white, blue, midnight, steel, cyan, black, violet } = P;
  const root = group(parent),
    bot = group(root, -0.15, -0.08, 0),
    head = group(bot, 0, 0.87, 0);
  const outer = box(head, white, 0, 0, 0, 3.44, 2.47, 2.42, 1.07);
  // Convex screen and inset gasket
  function visor(m, w, h, d, z) {
    let o = mesh(
      head,
      new RoundedBoxGeometry(w, h, d, 18, d / 2 - 0.01),
      m,
      0,
      -0.045,
      z,
    );
    let pos = o.geometry.attributes.position;
    // Project a round-edged block onto a bowed lens.
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        y = pos.getY(i);
      pos.setZ(i, pos.getZ(i) - x * x * 0.1 - y * y * 0.065);
    }
    const normals = o.geometry.attributes.normal;
    for (let i = 0; i < normals.count; i++) {
      const v = new T.Vector3().fromBufferAttribute(normals, i);
      v.x += v.z * 0.2 * pos.getX(i);
      v.y += v.z * 0.13 * pos.getY(i);
      normals.setXYZ(i, ...v.normalize().toArray());
    }
  }
  visor(steel, 3.14, 2.1, 1.54, 0.64);
  visor(black, 3.08, 2.03, 1.5, 0.7);
  const eyes = [];
  for (const s of [-1, 1]) {
    let e = group(head, s * 0.585, 0.03, 1.425);
    eyes.push(e);
    e.rotation.y = s * 0.12;
    ball(e, cyan, 0, 0, 0, 0.137, 0.3, 0.04);
    glow(e, 0, 0, 0.067, 1.06, 0x00beff);
    drum(head, midnight, s * 1.65, -0.03, -0.02, 0.66, 0.16, "x");
    drum(head, steel, s * 1.76, -0.03, -0.02, 0.615, 0.16, "x");
    ball(head, blue, s * 1.86, -0.03, -0.02, 0.26, 0.59, 0.59);
    drum(head, cyan, s * 2.085, -0.03, -0.02, 0.265, 0.035, "x");
    drum(head, blue, s * 2.11, -0.03, -0.02, 0.205, 0.04, "x");
  }
  tube(
    head,
    cyan,
    [
      [-0.21, -0.39, 1.454],
      [0, -0.485, 1.459],
      [0.21, -0.39, 1.454],
    ],
    0.03,
  );
  tube(
    head,
    midnight,
    [
      [0.9, 0.97, -0.1],
      [1.12, 1.38, -0.05],
      [1.18, 1.65, 0],
    ],
    0.038,
  );
  ball(head, steel, 1.18, 1.65, 0, 0.11);
  ball(head, blue, 1.19, 1.77, 0, 0.165);
  drum(bot, midnight, 0, -0.42, 0, 0.57, 0.44);
  drum(bot, blue, 0, -0.52, 0, 0.78, 0.18);
  const torso = box(bot, white, 0, -1.32, 0, 2.02, 1.6, 1.58, 0.68);
  const pos = torso.geometry.attributes.position;
  for (let i = 0; i < pos.count; i++)
    pos.setX(i, pos.getX(i) * (1 + pos.getY(i) * 0.21));
  torso.geometry.computeVertexNormals();
  drum(bot, steel, 0, -2, 0, 0.59, 0.21);
  drum(bot, blue, 0, -2.14, 0, 0.53, 0.14, "y", 0.42);
  drum(bot, cyan, 0, -2.225, 0, 0.38, 0.045);
  glow(bot, 0, -2.26, 0, 1.45, 0x35cbff);
  box(bot, blue, 0, -1.24, 0.765, 1.04, 0.66, 0.16, 0.08);
  text(bot, "</>", "white", 0, -1.25, 0.858, 0.46);
  for (let i = -1; i < 2; i++)
    ball(bot, i ? steel : blue, i * 0.12, -1.737, 0.719, 0.033);
  const arm = group(bot, -1.04, -0.92, 0);
  ball(arm, midnight, 0, 0, 0, 0.35);
  ball(arm, white, 0, -0.54, 0, 0.385, 0.76, 0.48);
  ball(arm, blue, 0, -1.05, 0, 0.292, 0.31, 0.37);
  arm.rotation.z = -0.48;
  const hand = group(bot, 2.12, -0.96, 0.55);
  tube(
    bot,
    midnight,
    [
      [0.87, -0.93, 0],
      [1.44, -1.36, 0.18],
      [1.93, -1.23, 0.48],
      [2.12, -0.96, 0.55],
    ],
    0.21,
  );
  tube(
    bot,
    white,
    [
      [1.03, -1, 0.08],
      [1.47, -1.37, 0.17],
      [1.85, -1.28, 0.41],
    ],
    0.31,
  );
  drum(hand, blue, 0, 0, 0, 0.318, 0.29);
  box(hand, white, 0, 0.42, 0, 0.89, 0.74, 0.5, 0.23);
  for (let i = 0; i < 4; i++) {
    let finger = group(hand, (i - 1.5) * 0.223, 0.69, 0);
    finger.rotation.z = (1.5 - i) * 0.14;
    let len = [0.48, 0.63, 0.57, 0.42][i];
    box(finger, midnight, 0, len / 2, 0, 0.17, len, 0.17, 0.075);
    for (let j = 0; j < 2; j++)
      box(
        finger,
        white,
        0,
        len * (0.28 + j * 0.51),
        0.01,
        0.206,
        len * 0.485,
        0.224,
        0.095,
      );
  }
  const thumb = box(hand, white, -0.504, 0.495, 0.04, 0.25, 0.56, 0.24, 0.12);
  thumb.rotation.z = 0.72;
  const chip = group(root, -2.29, -0.54, 1.23);
  box(chip, violet, 0, 0, 0, 1.08, 1.08, 0.38, 0.18);
  text(chip, "AI", "white", 0, 0, 0.201, 0.67);
  for (let i = 0; i < 4; i++) {
    let side = group(chip);
    side.rotation.z = (i * pi) / 2;
    for (let j = -1; j <= 1; j++)
      box(side, steel, 0.605, j * 0.23, 0, 0.18, 0.092, 0.128, 0.035);
  }
  chip.rotation.set(-0.27, 0.43, -0.22);
  return (t, u, x, y, wave) => {
    root.position.y = -0.14 + 0.085 * Math.sin(t * 1.55);
    bot.rotation.set(0.08, -0.27 + 0.12 * x, -0.055);
    head.rotation.set(
      0.022 + 0.09 * y,
      -0.05 + 0.19 * x + 0.06 * Math.sin(t),
      0.135 + 0.038 * Math.sin(t * 1.53),
    );
    hand.rotation.z =
      -0.43 + Math.sin(t * 2.8) * 0.13 + wave * 0.42 * Math.sin(t * 10);
    hand.rotation.y = -0.14;
    arm.rotation.z = -0.48 + 0.13 * Math.sin(t * 1.9);
    chip.position.y = -0.69 + 0.14 * Math.sin(t * 1.75 + 0.5) - u * 1.4;
    chip.rotation.y = 0.44 + 0.17 * Math.sin(t) + u * 5;
    eyes.forEach(
      (e, i) =>
        (e.scale.y =
          wave > 0.5 && i === 0
            ? 0.17
            : 1 - 0.95 * Math.pow(Math.max(0, Math.cos(t * 1.55 - 2)), 95)),
    );
  };
}
function keyboard(p, P) {
  let board = group(p);
  box(board, P.midnight, 0, 0, -0.41, 5.77, 3.91, 0.48, 0.23);
  box(board, P.steel, 0, 0, -0.22, 5.68, 3.84, 0.14, 0.06);
  const keys = [];
  [
    "ESC TS JS UI CSS <>",
    "GET API SQL C++ PY {}",
    "AI RAG ML GPU LLM DB",
    "⌘ GIT CI CD CPU ↵",
  ]
    .join(" ")
    .split(" ")
    .forEach((letter, i) => {
      let col = i % 6,
        row = Math.floor(i / 6),
        x = (col - 2.5) * 0.91,
        y = (1.5 - row) * 0.91;
      let k = group(board, x, y, 0);
      box(board, P.midnight, x, y, -0.145, 0.79, 0.79, 0.08, 0.03);
      box(board, P.cyan, x, y, -0.095, 0.32, 0.11, 0.025, 0.01);
      box(board, P.cyan, x, y, -0.095, 0.11, 0.32, 0.025, 0.01);
      const special = i === 0 || i === 23,
        light = (row === 0 || row === 3) && !special;
      box(
        k,
        special ? P.coral : light ? P.white : row === 1 ? P.blue : P.violet,
        0,
        0,
        0,
        0.84,
        0.84,
        0.44,
        0.112,
      );
      text(k, letter, light ? "#132146" : "white", 0, 0, 0.23, 0.355);
      keys.push(k);
    });
  return (t, u, x, y) => {
    board.rotation.set(
      -0.53 + y * 0.13,
      0.16 + x * 0.24 + Math.sin(t * 0.6) * 0.13,
      -0.2 + 0.04 * Math.sin(t),
    );
    keys.forEach((key, i) => {
      const phase = t * 2.45 - i * 0.51;
      key.position.z =
        0.21 +
        Math.pow(Math.max(0, Math.sin(phase)), 4) * 0.45 +
        u * (0.6 + ((i * 17) % 8) * 0.28);
      key.rotation.y = u * (i % 2 ? 1 : -1) * 0.68;
    });
  };
}
function net(p, P) {
  const brain = group(p),
    pts = [],
    lines = [];
  const layers = [4, 6, 7, 6, 4];
  for (const [i, n] of layers.entries()) {
    const layer = [];
    for (let j = 0; j < n; j++) {
      let v = new T.Vector3(
        (i - 2) * 1.28,
        (j - (n - 1) / 2) * 0.74,
        Math.cos(j * 1.9 + i) * 0.49,
      );
      layer.push(v);
      ball(
        brain,
        [P.blue, P.violet, P.white, P.violet, P.blue][i],
        ...v.toArray(),
        0.209,
      );
      if (i) for (const prev of pts[i - 1]) lines.push(prev.clone(), v.clone());
    }
    pts.push(layer);
  }
  const links = new T.LineSegments(
    new T.BufferGeometry().setFromPoints(lines),
    new T.LineBasicMaterial({
      color: 0x493dff,
      transparent: true,
      opacity: 0.44,
    }),
  );
  brain.add(links);
  const signals = Array.from({ length: 36 }, (_, i) =>
    ball(brain, i % 2 ? P.coral : P.blue, 0, 0, 0, 0.058),
  );
  return (t, u, x, y) => {
    brain.rotation.set(
      0.21 + y * 0.24,
      0.43 * Math.sin(t * 0.62) + x * 0.31,
      -0.09,
    );
    signals.forEach((s, i) => {
      const n = ((i * 29) % (lines.length / 2)) * 2;
      s.position.lerpVectors(lines[n], lines[n + 1], (i * 0.41 + t * 0.68) % 1);
    });
    brain.scale.x = 1 + u * 0.3;
  };
}
function storage(p, P) {
  const layers = [];
  for (let i = 0; i < 3; i++) {
    let layer = group(p);
    layers.push(layer);
    box(layer, [P.blue, P.white, P.violet][i], 0, 0, 0, 3.94, 0.88, 3.3, 0.22);
    box(layer, P.midnight, 0, 0, 1.62, 3.46, 0.5, 0.16, 0.075);
    for (let j = 0; j < 3; j++)
      ball(
        layer,
        j === 0 ? P.coral : P.cyan,
        -1.35 + j * 0.28,
        0,
        1.709,
        0.079,
      );
    for (let j = 0; j < 8; j++)
      box(layer, P.steel, 0.35 + j * 0.146, 0, 1.709, 0.064, 0.24, 0.045, 0.02);
  }
  return (t, u, x, y) => {
    p.rotation.x = 0.43 + y * 0.15;
    p.rotation.z = -0.12;
    p.rotation.y = -0.55 + x * 0.28;
    layers.forEach((l, i) => {
      l.position.y = (1 - i) * (1.4 + u) + 0.13 * Math.sin(t * 1.9 + i);
      l.rotation.y = Math.sin(t * 0.9 + i) * 0.09 + u * i;
    });
  };
}
export function mount(canvas) {
  const gl = canvas.getContext("webgl2", {
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
  });
  if (!gl) return null;
  const renderer = new T.WebGLRenderer({
    canvas,
    context: gl,
    antialias: true,
    alpha: true,
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(33, 1, 0.1, 60);
  camera.position.set(0, 0, 12.15);
  const room = new RoomEnvironment(),
    pm = new T.PMREMGenerator(renderer),
    env = pm.fromScene(room, 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.7;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.98;
  pm.dispose();
  room.dispose();
  const P = {
    white: mat(0xe8eeff, 0.18, 0.24),
    blue: mat(0x294aff, 0.38, 0.21),
    violet: mat(0x7547fa, 0.28, 0.24),
    midnight: mat(0x111b37, 0.42, 0.32),
    steel: mat(0x879bec, 0.75, 0.26),
    black: mat(0x020820, 0.58, 0.18),
    cyan: flat(0x68faff),
    coral: mat(0xff693e),
  };
  P.black.envMapIntensity = 0.32;
  add(scene, new T.DirectionalLight(0xfffbff, 1.25), 4, 7, 5);
  add(scene, new T.DirectionalLight(0x627cff, 3.3), -5, 2, -3);
  add(scene, new T.DirectionalLight(0xa094ff, 1.8), 3, -4, -3);
  const objects = [robot, keyboard, net, storage].map((create) => {
    let pivot = group(scene);
    return { pivot, move: create(group(pivot), P) };
  });
  // A spiral of binary digits carries the eye between the four scenes.
  const digits = [];
  for (let k = 0; k < 2; k++) {
    const texture = document.createElement("canvas");
    texture.width = texture.height = 64;
    const pen = texture.getContext("2d");
    pen.fillStyle = "white";
    pen.textAlign = "center";
    pen.font = "bold 52px monospace";
    pen.fillText(String(k), 32, 51);
    const geometry = new T.BufferGeometry(),
      coords = [];
    for (let i = 0; i < 140; i++) {
      const angle = i * 2.39996 + k * 1.7;
      const radius = 0.7 + ((i * 61) % 139) / 56;
      coords.push(
        Math.sin(angle) * radius,
        Math.cos(angle) * radius,
        (i % 19) * 0.31 - 3,
      );
    }
    geometry.setAttribute("position", new T.Float32BufferAttribute(coords, 3));
    const points = new T.Points(
      geometry,
      new T.PointsMaterial({
        color: k ? 0x304aff : 0x804eff,
        size: 0.29,
        map: new T.CanvasTexture(texture),
        transparent: true,
        depthWrite: false,
      }),
    );
    scene.add(points);
    digits.push(points);
  }
  function draw(t, progress, x = 0, y = 0, wave = 0) {
    let size = Math.min(
      1350,
      Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)),
    );
    if (size && size !== canvas.width) renderer.setSize(size, size, false);
    const burst = Math.sin(progress * pi) ** 4;
    digits.forEach((o, i) => {
      o.visible = burst > 0.005;
      o.material.opacity = 0.76 * burst;
      o.rotation.z = progress * (i ? 1 : -1) * 2;
      o.scale.setScalar(0.4 + burst * 0.74);
    });
    objects.forEach(({ pivot, move }, i) => {
      const delta = progress - i,
        dist = Math.abs(delta);
      pivot.visible = dist < 0.66;
      if (!pivot.visible) return;
      const blend = T.MathUtils.smoothstep(dist, 0.1, 0.66);
      pivot.position.set(0, -delta * blend * 4, -blend * 2);
      pivot.rotation.y = delta * blend * 4;
      pivot.scale.setScalar((1 - blend) * [1.03, 0.99, 1.07, 1.09][i]);
      move(t, blend, x, y, wave);
    });
    renderer.render(scene, camera);
  }
  function dispose() {
    scene.traverse((o) => {
      o.geometry?.dispose();
      o.material?.map?.dispose();
      o.material?.dispose();
    });
    env.dispose();
    renderer.dispose();
  }
  return { draw, dispose };
}
