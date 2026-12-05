import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export type RobotFaceMode = 'eyes' | 'quote' | 'code';

export interface RobotRig {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  headGroup: THREE.Group;
  leftArmGroup: THREE.Group;
  rightArmGroup: THREE.Group;
  leftForearmGroup: THREE.Group;
  rightForearmGroup: THREE.Group;
  pedestal: THREE.Mesh;
  hitTarget: THREE.Mesh;
  faceCanvas: HTMLCanvasElement;
  faceCtx: CanvasRenderingContext2D;
  faceTexture: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Helper to create a rounded rectangle THREE.Shape centered at (0, 0).
 */
function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);

  const shape = new THREE.Shape();
  shape.moveTo(x + r, y);
  shape.lineTo(x + width - r, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + r);
  shape.lineTo(x + width, y + height - r);
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  shape.lineTo(x + r, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

/**
 * Helper to create a rounded rectangle THREE.Path (clockwise hole) centered at (0, 0).
 */
function createRoundedRectHole(width: number, height: number, radius: number): THREE.Path {
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);

  const path = new THREE.Path();
  path.moveTo(x + r, y);
  path.quadraticCurveTo(x, y, x, y + r);
  path.lineTo(x, y + height - r);
  path.quadraticCurveTo(x, y + height, x + r, y + height);
  path.lineTo(x + width - r, y + height);
  path.quadraticCurveTo(x + width, y + height, x + width, y + height - r);
  path.lineTo(x + width, y + r);
  path.quadraticCurveTo(x + width, y, x + width - r, y);
  path.lineTo(x + r, y);
  return path;
}

/**
 * Remaps UVs on a BufferGeometry so that X/Y bounds map cleanly to [0, 1].
 */
function remapPlanarUVs(geometry: THREE.BufferGeometry): void {
  geometry.computeBoundingBox();
  const box = geometry.boundingBox;
  if (!box) return;

  const pos = geometry.attributes.position;
  const uvs = geometry.attributes.uv;
  const width = Math.max(box.max.x - box.min.x, 1e-5);
  const height = Math.max(box.max.y - box.min.y, 1e-5);

  for (let i = 0; i < pos.count; i++) {
    const u = (pos.getX(i) - box.min.x) / width;
    const v = (pos.getY(i) - box.min.y) / height;
    uvs.setXY(i, u, v);
  }
  uvs.needsUpdate = true;
}

/**
 * Creates the 512px conic-gradient texture for the signature bezel ring.
 */
function createConicRingTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const cx = size / 2;
    const cy = size / 2;
    if (typeof ctx.createConicGradient === 'function') {
      const grad = ctx.createConicGradient(-Math.PI * 0.35, cx, cy);
      grad.addColorStop(0.0, '#E35A00');
      grad.addColorStop(0.24, '#F69100');
      grad.addColorStop(0.48, '#F1D694');
      grad.addColorStop(0.72, '#FBA17E');
      grad.addColorStop(0.88, '#F69100');
      grad.addColorStop(1.0, '#E35A00');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    } else {
      const grad = ctx.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0, '#FBA17E');
      grad.addColorStop(0.35, '#F1D694');
      grad.addColorStop(0.7, '#F69100');
      grad.addColorStop(1, '#E35A00');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Creates a soft warm-espresso radial contact shadow texture placed beneath the pedestal.
 */
function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 124);
    grad.addColorStop(0, 'rgba(31, 22, 16, 0.38)');
    grad.addColorStop(0.6, 'rgba(31, 22, 16, 0.14)');
    grad.addColorStop(1, 'rgba(31, 22, 16, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Renders the robot's OLED face screen onto the 512px canvas.
 */
export function renderRobotFace(
  ctx: CanvasRenderingContext2D,
  texture: THREE.CanvasTexture,
  options: {
    mode: RobotFaceMode;
    prevMode: RobotFaceMode;
    transitionAlpha: number;
    blinkScale: number;
    gazeX: number;
    gazeY: number;
  }
): void {
  const { mode, prevMode, transitionAlpha, blinkScale, gazeX, gazeY } = options;

  ctx.clearRect(0, 0, 512, 512);
  ctx.fillStyle = '#050507';
  ctx.fillRect(0, 0, 512, 512);

  const drawLayer = (layerMode: RobotFaceMode, alpha: number) => {
    if (alpha <= 0.005) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(255, 255, 255, 0.9)';
    ctx.shadowBlur = 18;

    const offsetX = gazeX * 28;
    const offsetY = gazeY * 18;

    if (layerMode === 'eyes') {
      const leftX = 196 + offsetX;
      const leftY = 262 + offsetY;
      const rightX = 316 + offsetX;
      const rightY = 252 + offsetY;
      const radiusX = 30;
      const radiusY = Math.max(3.5, 38 * blinkScale);

      ctx.beginPath();
      ctx.ellipse(leftX, leftY, radiusX, radiusY, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(rightX, rightY, radiusX, radiusY, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (layerMode === 'quote') {
      ctx.font = '900 440px "Arial Black", Impact, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('“', 256 + offsetX * 0.45, 330 + offsetY * 0.45);
    } else if (layerMode === 'code') {
      ctx.font = '700 132px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('</>', 256 + offsetX * 0.5, 260 + offsetY * 0.5);
    }

    ctx.restore();
  };

  if (transitionAlpha < 1 && prevMode !== mode) {
    drawLayer(prevMode, 1 - transitionAlpha);
    drawLayer(mode, transitionAlpha);
  } else {
    drawLayer(mode, 1);
  }

  texture.needsUpdate = true;
}

/**
 * Builds the procedural white-ceramic 3D robot character and its pedestal.
 */
export function buildRobotRig(maxAnisotropy: number, enableShadows: boolean): RobotRig {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // Procedural textures
  const ringTexture = createConicRingTexture(maxAnisotropy);
  textures.push(ringTexture);

  const shadowTexture = createContactShadowTexture();
  textures.push(shadowTexture);

  const faceCanvas = document.createElement('canvas');
  faceCanvas.width = 512;
  faceCanvas.height = 512;
  const faceCtx = faceCanvas.getContext('2d')!;
  const faceTexture = new THREE.CanvasTexture(faceCanvas);
  faceTexture.colorSpace = THREE.SRGBColorSpace;
  faceTexture.anisotropy = maxAnisotropy;
  textures.push(faceTexture);

  renderRobotFace(faceCtx, faceTexture, {
    mode: 'eyes',
    prevMode: 'eyes',
    transitionAlpha: 1,
    blinkScale: 1,
    gazeX: 0,
    gazeY: 0,
  });

  // Materials tuned to contrast cleanly against the #F1D694 Warm Sand backdrop
  const shellMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xfdf7e7,
      roughness: 0.32,
      metalness: 0.02,
      clearcoat: 0.55,
      clearcoatRoughness: 0.24,
      envMapIntensity: 0.95,
    })
  );

  const shellLightMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xfffdf9,
      roughness: 0.28,
      metalness: 0.02,
      clearcoat: 0.6,
      clearcoatRoughness: 0.2,
      envMapIntensity: 1.0,
    })
  );

  const jointDarkMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1f1610,
      roughness: 0.5,
      metalness: 0.28,
      envMapIntensity: 0.85,
    })
  );

  const deepDarkMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x140e0a,
      roughness: 0.58,
      metalness: 0.2,
      envMapIntensity: 0.8,
    })
  );

  const pedestalMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x261b14,
      roughness: 0.78,
      metalness: 0.08,
      envMapIntensity: 0.65,
    })
  );

  const ringMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: ringTexture,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: ringTexture,
      emissiveIntensity: 0.24,
      roughness: 0.42,
      metalness: 0.06,
      clearcoat: 0.45,
      clearcoatRoughness: 0.22,
      envMapIntensity: 0.9,
    })
  );

  const screenMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x120c08,
      roughness: 0.08,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: faceTexture,
      emissiveIntensity: 1.5,
      envMapIntensity: 0.7,
    })
  );

  // Root & articulated groups
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const setShadows = (mesh: THREE.Object3D, cast = true, receive = true) => {
    mesh.castShadow = enableShadows && cast;
    mesh.receiveShadow = enableShadows && receive;
  };

  // ---------------- HEAD GROUP (pivots at y = 0.78) ----------------
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.78, 0);
  bodyGroup.add(headGroup);

  const HEAD_CENTER_Y = 0.78;

  // Skull
  const skullGeo = trackGeo(new RoundedBoxGeometry(1.5, 1.42, 1.3, 5, 0.2));
  const skull = new THREE.Mesh(skullGeo, shellMat);
  skull.position.set(0, HEAD_CENTER_Y, 0);
  setShadows(skull);
  headGroup.add(skull);

  // Dark back block
  const backBlockGeo = trackGeo(new RoundedBoxGeometry(1.28, 1.14, 0.9, 4, 0.14));
  const backBlock = new THREE.Mesh(backBlockGeo, jointDarkMat);
  backBlock.position.set(0, HEAD_CENTER_Y, -0.25);
  setShadows(backBlock);
  headGroup.add(backBlock);

  // ~26 tiny dark circuit bars scattered over back & top using InstancedMesh
  const circuitBarGeo = trackGeo(new THREE.BoxGeometry(0.14, 0.032, 0.032));
  const circuitCount = 26;
  const circuitBars = new THREE.InstancedMesh(circuitBarGeo, deepDarkMat, circuitCount);
  const dummy = new THREE.Object3D();

  for (let i = 0; i < circuitCount; i++) {
    const isTop = i >= 18;
    if (isTop) {
      const idx = i - 18;
      const row = Math.floor(idx / 4);
      const col = idx % 4;
      dummy.position.set(-0.36 + col * 0.24, HEAD_CENTER_Y + 0.715, -0.26 - row * 0.16);
      dummy.rotation.set(0, idx % 2 === 0 ? 0 : Math.PI / 2, 0);
      dummy.scale.set(0.8 + ((i * 7) % 5) * 0.12, 1, 1);
    } else {
      const row = Math.floor(i / 6);
      const col = i % 6;
      dummy.position.set(
        -0.44 + col * 0.176 + ((i % 2) * 0.03 - 0.015),
        HEAD_CENTER_Y - 0.34 + row * 0.32 + ((i % 3) - 1) * 0.05,
        -0.705
      );
      dummy.rotation.set(0, 0, i % 3 === 0 ? Math.PI / 2 : 0);
      dummy.scale.set(0.75 + ((i * 11) % 6) * 0.14, 1, 1);
    }
    dummy.updateMatrix();
    circuitBars.setMatrixAt(i, dummy.matrix);
  }
  circuitBars.instanceMatrix.needsUpdate = true;
  circuitBars.computeBoundingSphere();
  headGroup.add(circuitBars);

  // Face gradient ring (extruded rounded-rect frame with bevel)
  const ringShape = createRoundedRectShape(1.5, 1.44, 0.3);
  ringShape.holes.push(createRoundedRectHole(1.08, 1.02, 0.2));
  const ringGeo = trackGeo(
    new THREE.ExtrudeGeometry(ringShape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 4,
      curveSegments: 24,
    })
  );
  remapPlanarUVs(ringGeo);
  ringGeo.computeVertexNormals();
  const faceRing = new THREE.Mesh(ringGeo, ringMat);
  faceRing.position.set(0, HEAD_CENTER_Y, 0.56);
  setShadows(faceRing);
  headGroup.add(faceRing);

  // Inner white bezel
  const bezelShape = createRoundedRectShape(1.12, 1.06, 0.21);
  bezelShape.holes.push(createRoundedRectHole(0.91, 0.85, 0.15));
  const bezelGeo = trackGeo(
    new THREE.ExtrudeGeometry(bezelShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 3,
      curveSegments: 20,
    })
  );
  const bezel = new THREE.Mesh(bezelGeo, shellLightMat);
  bezel.position.set(0, HEAD_CENTER_Y, 0.62);
  setShadows(bezel);
  headGroup.add(bezel);

  // OLED Screen plate
  const screenShape = createRoundedRectShape(0.92, 0.86, 0.14);
  const screenGeo = trackGeo(new THREE.ShapeGeometry(screenShape, 20));
  remapPlanarUVs(screenGeo);
  const screen = new THREE.Mesh(screenGeo, screenMat);
  screen.position.set(0, HEAD_CENTER_Y, 0.665);
  headGroup.add(screen);

  // Ears + right cable loop
  const earCylGeo = trackGeo(new THREE.CylinderGeometry(0.22, 0.22, 0.14, 28));
  const earCapGeo = trackGeo(new THREE.CylinderGeometry(0.14, 0.14, 0.05, 24));
  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(earCylGeo, shellLightMat);
    ear.rotation.z = Math.PI / 2;
    ear.position.set(side * 0.79, HEAD_CENTER_Y, 0.02);
    setShadows(ear);
    headGroup.add(ear);

    const earCap = new THREE.Mesh(earCapGeo, jointDarkMat);
    earCap.rotation.z = Math.PI / 2;
    earCap.position.set(side * 0.86, HEAD_CENTER_Y, 0.02);
    setShadows(earCap);
    headGroup.add(earCap);
  });

  // Right-side half-torus dark cable loop
  const cableGeo = trackGeo(new THREE.TorusGeometry(0.18, 0.032, 12, 28, Math.PI));
  const cable = new THREE.Mesh(cableGeo, deepDarkMat);
  cable.position.set(0.86, HEAD_CENTER_Y - 0.16, 0.02);
  cable.rotation.set(0, Math.PI / 2, Math.PI);
  setShadows(cable);
  headGroup.add(cable);

  // ---------------- NECK & TORSO ----------------
  const neckGeo = trackGeo(new THREE.CylinderGeometry(0.23, 0.25, 0.34, 24));
  const neck = new THREE.Mesh(neckGeo, jointDarkMat);
  neck.position.set(0, 0.73, 0);
  setShadows(neck);
  bodyGroup.add(neck);

  const torsoGeo = trackGeo(new RoundedBoxGeometry(1.22, 1.12, 0.92, 5, 0.24));
  const torso = new THREE.Mesh(torsoGeo, shellMat);
  torso.position.set(0, 0.08, 0);
  setShadows(torso);
  bodyGroup.add(torso);

  // Shell-light chest-top slab
  const chestSlabGeo = trackGeo(new RoundedBoxGeometry(0.88, 0.22, 0.72, 4, 0.09));
  const chestSlab = new THREE.Mesh(chestSlabGeo, shellLightMat);
  chestSlab.position.set(0, 0.56, 0.04);
  setShadows(chestSlab);
  bodyGroup.add(chestSlab);

  // Three small glowing chest LEDs matching the sunset palette
  const ledGeo = trackGeo(new THREE.SphereGeometry(0.042, 16, 16));
  const ledColors = [0xf1d694, 0xf69100, 0xe35a00];
  ledColors.forEach((hex, idx) => {
    const ledMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: hex,
        emissive: hex,
        emissiveIntensity: 1.55,
        roughness: 0.22,
      })
    );
    const led = new THREE.Mesh(ledGeo, ledMat);
    led.position.set((idx - 1) * 0.13, 0.38, 0.455);
    led.scale.set(1, 1, 0.55);
    bodyGroup.add(led);
  });

  // Two dark vertical slots with half-torus lips above them
  const slotGeo = trackGeo(new RoundedBoxGeometry(0.11, 0.34, 0.08, 2, 0.03));
  const lipGeo = trackGeo(new THREE.TorusGeometry(0.068, 0.022, 10, 20, Math.PI));
  [-0.2, 0.2].forEach((xPos) => {
    const slot = new THREE.Mesh(slotGeo, deepDarkMat);
    slot.position.set(xPos, -0.04, 0.43);
    bodyGroup.add(slot);

    const lip = new THREE.Mesh(lipGeo, jointDarkMat);
    lip.position.set(xPos, 0.14, 0.435);
    bodyGroup.add(lip);
  });

  // Dark pelvis
  const pelvisGeo = trackGeo(new RoundedBoxGeometry(0.96, 0.28, 0.72, 4, 0.1));
  const pelvis = new THREE.Mesh(pelvisGeo, jointDarkMat);
  pelvis.position.set(0, -0.54, 0);
  setShadows(pelvis);
  bodyGroup.add(pelvis);

  // ---------------- ARMS ----------------
  const shoulderGeo = trackGeo(new THREE.SphereGeometry(0.17, 20, 20));
  const upperArmGeo = trackGeo(new RoundedBoxGeometry(0.24, 0.38, 0.24, 3, 0.09));
  const elbowGeo = trackGeo(new THREE.SphereGeometry(0.13, 18, 18));
  const forearmGeo = trackGeo(new RoundedBoxGeometry(0.22, 0.34, 0.22, 3, 0.08));
  const handGeo = trackGeo(new RoundedBoxGeometry(0.2, 0.22, 0.2, 3, 0.08));
  const thumbGeo = trackGeo(new RoundedBoxGeometry(0.08, 0.12, 0.08, 2, 0.03));

  const buildArm = (side: -1 | 1) => {
    const armGroup = new THREE.Group();
    armGroup.position.set(side * 0.73, 0.42, 0);
    armGroup.rotation.z = side * 0.16;
    bodyGroup.add(armGroup);

    const shoulder = new THREE.Mesh(shoulderGeo, jointDarkMat);
    setShadows(shoulder);
    armGroup.add(shoulder);

    const upperArm = new THREE.Mesh(upperArmGeo, shellMat);
    upperArm.position.set(0, -0.22, 0);
    setShadows(upperArm);
    armGroup.add(upperArm);

    const forearmPivot = new THREE.Group();
    forearmPivot.position.set(0, -0.42, 0);
    forearmPivot.rotation.x = -0.35;
    armGroup.add(forearmPivot);

    const elbow = new THREE.Mesh(elbowGeo, jointDarkMat);
    setShadows(elbow);
    forearmPivot.add(elbow);

    const forearm = new THREE.Mesh(forearmGeo, shellMat);
    forearm.position.set(0, -0.18, 0);
    setShadows(forearm);
    forearmPivot.add(forearm);

    const hand = new THREE.Mesh(handGeo, shellLightMat);
    hand.position.set(0, -0.39, 0.02);
    setShadows(hand);
    forearmPivot.add(hand);

    const thumb = new THREE.Mesh(thumbGeo, shellLightMat);
    thumb.position.set(-side * 0.11, -0.36, 0.09);
    thumb.rotation.z = side * 0.35;
    setShadows(thumb);
    forearmPivot.add(thumb);

    return { armGroup, forearmPivot };
  };

  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);

  // ---------------- LEGS ----------------
  const hipGeo = trackGeo(new THREE.SphereGeometry(0.16, 18, 18));
  const legGeo = trackGeo(new RoundedBoxGeometry(0.32, 0.46, 0.34, 3, 0.1));
  const ankleGeo = trackGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 18));
  const footGeo = trackGeo(new RoundedBoxGeometry(0.36, 0.18, 0.52, 4, 0.08));

  [-1, 1].forEach((side) => {
    const legGroup = new THREE.Group();
    legGroup.position.set(side * 0.3, -0.68, 0);
    bodyGroup.add(legGroup);

    const hip = new THREE.Mesh(hipGeo, jointDarkMat);
    setShadows(hip);
    legGroup.add(hip);

    const leg = new THREE.Mesh(legGeo, shellMat);
    leg.position.set(0, -0.27, 0);
    setShadows(leg);
    legGroup.add(leg);

    const ankle = new THREE.Mesh(ankleGeo, jointDarkMat);
    ankle.position.set(0, -0.52, 0);
    setShadows(ankle);
    legGroup.add(ankle);

    const foot = new THREE.Mesh(footGeo, shellLightMat);
    foot.position.set(0, -0.65, 0.09);
    setShadows(foot);
    legGroup.add(foot);
  });

  // ---------------- CHARCOAL PEDESTAL (y = -2.22) ----------------
  const pedestalGeo = trackGeo(new RoundedBoxGeometry(1.7, 1.6, 1.7, 3, 0.04));
  const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
  pedestal.position.set(0, -2.22, 0);
  setShadows(pedestal, false, true);
  root.add(pedestal);

  // Contact shadow plane beneath the pedestal
  const contactPlaneGeo = trackGeo(new THREE.PlaneGeometry(3.2, 3.2));
  const contactPlaneMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      depthWrite: false,
      opacity: 0.55,
    })
  );
  const contactPlane = new THREE.Mesh(contactPlaneGeo, contactPlaneMat);
  contactPlane.rotation.x = -Math.PI / 2;
  contactPlane.position.set(0, -3.025, 0);
  root.add(contactPlane);

  // Invisible simplified proxy box for fast raycasting on click/hover
  const hitGeo = trackGeo(new THREE.BoxGeometry(2.1, 3.9, 1.9));
  const hitMat = trackMat(new THREE.MeshBasicMaterial({ visible: false }));
  const hitTarget = new THREE.Mesh(hitGeo, hitMat);
  hitTarget.position.set(0, 0.4, 0);
  hitTarget.layers.set(1);
  root.add(hitTarget);

  return {
    root,
    bodyGroup,
    headGroup,
    leftArmGroup: leftArm.armGroup,
    rightArmGroup: rightArm.armGroup,
    leftForearmGroup: leftArm.forearmPivot,
    rightForearmGroup: rightArm.forearmPivot,
    pedestal,
    hitTarget,
    faceCanvas,
    faceCtx,
    faceTexture,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}
