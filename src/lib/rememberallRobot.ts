import * as THREE from "three";

export const robotStates = [
  "Idle",
  "Greeting",
  "Talking",
  "Thinking",
  "Excited",
  "Goodbye",
] as const;

export type RobotState = (typeof robotStates)[number];
export type RobotFinish = "white" | "black";

export interface RememberallInstance {
  root: THREE.Group;
  setFinish: (value: RobotFinish) => void;
  setState: (next: RobotState) => void;
  update: (dt: number, gaze?: { x: number; y: number }) => void;
  lookAtPointer: (gaze: { x: number; y: number }, dt: number) => void;
  dispose: () => void;
}

function studioMap(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget {
  const width = 512;
  const height = 256;
  const data = new Float32Array(width * height * 4);
  // Studio area lights tinted with Electric Violet (#7048FF) & subtle Butter (#FFD84D)
  const boxes: [number, number, number, number, [number, number, number]][] = [
    [-1.02, 0.78, 0.65, 0.28, [6.2, 5.2, 9.2]],
    [0.94, 0.72, 0.52, 0.62, [3.6, 2.4, 7.2]],
    [-1.95, -0.18, 0.21, 0.85, [3.4, 2.9, 1.4]],
    [1.92, -0.83, 1.35, 0.25, [2.2, 1.6, 4.2]],
  ];

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const lon = (x / width - 0.5) * Math.PI * 2 - Math.PI / 2;
      const lat = (y / height - 0.5) * Math.PI;
      const rgb: [number, number, number] = [0.12, 0.09, 0.2];
      for (const [az, el, w, h, color] of boxes) {
        const dx = Math.atan2(Math.sin(lon - az), Math.cos(lon - az)) / w;
        const dy = (lat - el) / h;
        const strength = Math.exp(-(dx ** 4 + dy ** 4));
        rgb[0] += color[0] * strength;
        rgb[1] += color[1] * strength;
        rgb[2] += color[2] * strength;
      }
      data.set([rgb[0], rgb[1], rgb[2], 1], 4 * (x + width * y));
    }
  }

  const texture = new THREE.DataTexture(
    data,
    width,
    height,
    THREE.RGBAFormat,
    THREE.FloatType,
  );
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.needsUpdate = true;

  const generator = new THREE.PMREMGenerator(renderer);
  const target = generator.fromEquirectangular(texture);
  texture.dispose();
  generator.dispose();
  return target;
}

export function createRememberallRobot(
  renderer: THREE.WebGLRenderer,
  finish: RobotFinish = "white",
): RememberallInstance {
  const root = new THREE.Group();
  root.name = "Rememberall";

  const env = studioMap(renderer);
  const sphereGeo = new THREE.SphereGeometry(1, 64, 48);

  const bodyMat = new THREE.MeshPhysicalMaterial({
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    metalness: 0.16,
    roughness: 0.14,
    clearcoat: 1,
    clearcoatRoughness: 0.095,
    envMap: env.texture,
    envMapIntensity: 1.2,
  });
  const body = new THREE.Mesh(sphereGeo, bodyMat);
  body.name = "Polished outer shell";

  const liningMat = new THREE.MeshStandardMaterial({
    side: THREE.BackSide,
    roughness: 0.48,
    envMap: env.texture,
  });
  const lining = new THREE.Mesh(sphereGeo, liningMat);
  lining.name = "Interior lining";

  root.add(lining);
  root.add(body);

  const eyes = new THREE.Group();
  eyes.name = "Face";

  const lensGeo = new THREE.CapsuleGeometry(0.062, 0.3, 12, 24);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffd84d, toneMapped: false });
  const bezelMat = new THREE.MeshBasicMaterial({ color: 0x17102b });

  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(lensGeo, eyeMat);
    eye.name = side < 0 ? "Left eye" : "Right eye";
    eye.position.set(side * 0.245, -0.15, 0.948);
    eye.scale.z = 0.7;
    eye.rotation.x = 0.15;
    eye.rotation.y = side * 0.24;

    const bezel = new THREE.Mesh(lensGeo, bezelMat);
    bezel.name = "Eye rim";
    bezel.scale.set(1.13, 1.045, 0.85);
    bezel.position.z = -0.017;
    eye.add(bezel);
    eyes.add(eye);
  }
  root.add(eyes);

  const setFinish = (value: RobotFinish) => {
    const lightMode = value === "white";
    // Light mode: lilac-pearl glass + lavender lining + electric-violet eyes
    // Dark mode: violet-black glass + deep #0F0B1C lining + butter-yellow eyes
    bodyMat.color.setHex(lightMode ? 0xf3effc : 0x261c45);
    liningMat.color.setHex(lightMode ? 0xd6cfe8 : 0x0f0b1c);
    eyeMat.color.setHex(lightMode ? 0x7048ff : 0xffd84d);
    bezelMat.color.setHex(lightMode ? 0x17102b : 0x2c2346);
  };
  setFinish(finish);

  let state: RobotState = "Idle";
  let elapsed = 0;
  let clock = 0;
  const duration: Record<RobotState, number> = {
    Idle: 4,
    Greeting: 2.2,
    Talking: 2,
    Thinking: 4.6,
    Excited: 2,
    Goodbye: 3.3,
  };

  const setState = (next: RobotState) => {
    if (state === next) return;
    state = next;
    elapsed = 0;
  };

  const lookAtPointer = (gaze: { x: number; y: number }, dt: number) => {
    const blend = 1 - Math.exp(-24 * dt);
    eyes.rotation.order = "YXZ";
    eyes.rotation.y = THREE.MathUtils.lerp(eyes.rotation.y, gaze.x * 0.92, blend);
    eyes.rotation.x = THREE.MathUtils.lerp(eyes.rotation.x, -gaze.y * 0.75, blend);
  };

  const update = (dt: number, gaze?: { x: number; y: number }) => {
    if (gaze) lookAtPointer(gaze, dt);
    elapsed += dt;
    clock += dt;

    const phase = (2 * Math.PI * elapsed) / duration[state];
    const beat = (1 - Math.cos(phase)) / 2;

    let y = 0;
    let roll = 0;
    let pitch = 0;
    let yaw = 0;

    if (state === "Greeting") {
      y += 0.17 * beat ** 3;
      roll = 0.11 * beat;
    } else if (state === "Talking") {
      y += 0.055 * Math.sin(phase * 3);
      yaw = 0.09 * Math.sin(phase);
    } else if (state === "Thinking") {
      yaw = 0.32 * Math.min(1, 1.8 * beat);
      roll = -0.14 * beat;
    } else if (state === "Excited") {
      y += 0.23 * Math.abs(Math.sin(phase)) ** 2;
      roll = 0.14 * Math.sin(phase);
    } else if (state === "Goodbye") {
      roll = 0.18 * Math.sin(phase * 2) * beat;
      pitch = 0.17 * beat;
    }

    const blend = 1 - Math.exp(-10 * dt);
    root.position.y = THREE.MathUtils.lerp(root.position.y, y, blend);
    root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, pitch, blend);
    root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, yaw, blend);
    root.rotation.z = THREE.MathUtils.lerp(root.rotation.z, roll, blend);

    const blink = Math.max(0, 1 - Math.abs((clock % 5.6) - 5.32) / 0.1);
    for (const eye of eyes.children) {
      eye.scale.y = 1 - blink * 0.88;
    }
  };

  const dispose = () => {
    env.dispose();
    sphereGeo.dispose();
    bodyMat.dispose();
    liningMat.dispose();
    lensGeo.dispose();
    eyeMat.dispose();
    bezelMat.dispose();
  };

  return { root, setFinish, setState, update, lookAtPointer, dispose };
}
