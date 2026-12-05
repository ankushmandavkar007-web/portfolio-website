import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { buildRobotRig, renderRobotFace, RobotFaceMode } from './robotGeometry';

interface RobotCanvasProps {
  reducedMotion?: boolean;
}

interface CameraPose {
  z: number;
  y: number;
  lookAtY: number;
  bodyYaw: number;
  headYaw: number;
  headPitch: number;
  headRoll: number;
}

const INTRO_POSE: CameraPose = {
  z: 11.6,
  y: 1.1,
  lookAtY: 0.55,
  bodyYaw: -0.22,
  headYaw: -0.28,
  headPitch: 0.14,
  headRoll: 0.18,
};

const MID_POSE: CameraPose = {
  z: 8.6,
  y: 1.55,
  lookAtY: 1.24,
  bodyYaw: -0.14,
  headYaw: -0.12,
  headPitch: 0.08,
  headRoll: 0.06,
};

const CLOSEUP_POSE: CameraPose = {
  z: 6.9,
  y: 1.95,
  lookAtY: 1.72,
  bodyYaw: -0.08,
  headYaw: -0.04,
  headPitch: 0.04,
  headRoll: 0.0,
};

// Module-scope reusable helper to avoid per-frame GC allocations
const _lookAt = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerpPose(a: CameraPose, b: CameraPose, t: number): CameraPose {
  return {
    z: THREE.MathUtils.lerp(a.z, b.z, t),
    y: THREE.MathUtils.lerp(a.y, b.y, t),
    lookAtY: THREE.MathUtils.lerp(a.lookAtY, b.lookAtY, t),
    bodyYaw: THREE.MathUtils.lerp(a.bodyYaw, b.bodyYaw, t),
    headYaw: THREE.MathUtils.lerp(a.headYaw, b.headYaw, t),
    headPitch: THREE.MathUtils.lerp(a.headPitch, b.headPitch, t),
    headRoll: THREE.MathUtils.lerp(a.headRoll, b.headRoll, t),
  };
}

export const RobotCanvas: React.FC<RobotCanvasProps> = ({ reducedMotion = false }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const reducedMotionRef = useRef<boolean>(reducedMotion);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    // Scene & Studio Environment
    const scene = new THREE.Scene();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    if ('environmentIntensity' in scene) {
      (scene as THREE.Scene & { environmentIntensity: number }).environmentIntensity = 0.9;
    }
    pmremGenerator.dispose();

    // Camera (30 deg FOV)
    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 100);
    camera.position.set(0, INTRO_POSE.y, INTRO_POSE.z);

    // Lights harmonized with the Warm Sand & Sunset palette
    const hemiLight = new THREE.HemisphereLight(0xfffdf9, 0xf1d694, 0.78);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff8ed, 1.85);
    keyLight.position.set(-3, 5, 4);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 18;
      keyLight.shadow.camera.left = -4;
      keyLight.shadow.camera.right = 4;
      keyLight.shadow.camera.top = 4;
      keyLight.shadow.camera.bottom = -4;
      keyLight.shadow.radius = 6;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xfba17e, 1.35);
    rimLight.position.set(4, 2.2, -4);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xf69100, 2.2, 7);
    fillLight.position.set(-3.2, 1.2, 0.8);
    scene.add(fillLight);

    // Build Robot Rig
    const maxAnisotropy = isSoftwareGl ? 1 : renderer.capabilities.getMaxAnisotropy();
    const rig = buildRobotRig(maxAnisotropy, !isSoftwareGl);
    scene.add(rig.root);

    // Pre-compile shaders on hardware GPUs
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Cursor & Scroll State
    let targetPointerX = 0;
    let targetPointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;
    let smoothScroll = 0;
    let lastClientX = -1;
    let lastClientY = -1;
    // Start ready to animate immediately on page load before cursor moves
    let lastPointerMoveMs = performance.now() - 1200;

    // Curious Idle Head Tilt & Gaze State (active when cursor rests)
    let idleBlend = 1;
    let idleRetargetTimer = 0.6;
    let idleTargetYaw = 0.22;
    let idleTargetPitch = -0.08;
    let idleTargetRoll = 0.24;
    let idleTargetGazeX = 0.35;
    let idleTargetGazeY = -0.12;
    let idleHeadYaw = 0;
    let idleHeadPitch = 0;
    let idleHeadRoll = 0;
    let idleGazeX = 0;
    let idleGazeY = 0;

    // Blink state (frequent natural blinks + occasional double-blink)
    let blinkScale = 1;
    let blinkTimer = 0;
    let nextBlinkDelay = 0.7;
    let isBlinking = false;
    let pendingDoubleBlink = false;

    // Face crossfade state
    let activeFaceMode: RobotFaceMode = 'eyes';
    let prevFaceMode: RobotFaceMode = 'eyes';
    let faceTransitionAlpha = 1;

    rig.headGroup.rotation.order = 'YXZ';

    const handlePointerMove = (e: PointerEvent) => {
      const movedEnough =
        lastClientX < 0 ||
        Math.abs(e.clientX - lastClientX) > 3 ||
        Math.abs(e.clientY - lastClientY) > 3;

      const nx = ((e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1) * 1.18;
      const ny = ((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1) * 1.18;
      targetPointerX = THREE.MathUtils.clamp(nx, -1, 1);
      targetPointerY = THREE.MathUtils.clamp(ny, -1, 1);

      if (movedEnough) {
        lastClientX = e.clientX;
        lastClientY = e.clientY;
        lastPointerMoveMs = performance.now();
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    // Animation Loop with Software-WebGL Pacing
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const isReduced = reducedMotionRef.current;

      // 1. Snappy, high-sensitivity pointer tracking
      const pointerLambda = isReduced ? 4.5 : 16.0;
      smoothPointerX = THREE.MathUtils.damp(smoothPointerX, targetPointerX, pointerLambda, delta);
      smoothPointerY = THREE.MathUtils.damp(smoothPointerY, targetPointerY, pointerLambda, delta);

      // 2. Global document scroll progress (0 = top, 1 = bottom)
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const targetScroll = THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
      smoothScroll = THREE.MathUtils.damp(smoothScroll, targetScroll, 4.5, delta);

      // Blend across 3 camera states (Intro -> Mid -> Close-Up)
      let pose: CameraPose;
      if (smoothScroll < 0.45) {
        const t = easeInOutCubic(THREE.MathUtils.clamp(smoothScroll / 0.45, 0, 1));
        pose = lerpPose(INTRO_POSE, MID_POSE, t);
      } else {
        const t = easeInOutCubic(THREE.MathUtils.clamp((smoothScroll - 0.45) / 0.45, 0, 1));
        pose = lerpPose(MID_POSE, CLOSEUP_POSE, t);
      }

      // 3. Apply camera position & cursor parallax
      const isCompact = window.innerWidth < 1024;
      const zMultiplier = isCompact ? 1.25 : 1.0;

      camera.position.set(
        smoothPointerX * 0.34,
        pose.y - smoothPointerY * 0.14,
        pose.z * zMultiplier
      );
      _lookAt.set(0, pose.lookAtY, 0);
      camera.lookAt(_lookAt);

      // 4. Body & Head Cursor Tracking + Curious Idle Tilts When Stationary
      const idleScale = isReduced ? 0.6 : 1;
      const isCursorStill = performance.now() - lastPointerMoveMs > 900;
      idleBlend = THREE.MathUtils.damp(
        idleBlend,
        isCursorStill ? 1 : 0,
        isCursorStill ? 4.2 : 12.0,
        delta
      );

      if (isCursorStill) {
        idleRetargetTimer -= delta;
        if (idleRetargetTimer <= 0) {
          idleRetargetTimer = 1.15 + Math.random() * 1.15;
          // Pick an expressive curious tilt side & angle each interval
          const rollSign = idleTargetRoll >= 0 ? -1 : 1;
          idleTargetRoll = rollSign * (0.14 + Math.random() * 0.2) * idleScale;
          idleTargetYaw = (Math.random() - 0.5) * 0.64 * idleScale;
          idleTargetPitch = (Math.random() - 0.5) * 0.3 * idleScale;
          idleTargetGazeX = THREE.MathUtils.clamp(idleTargetYaw * 1.4, -0.65, 0.65);
          idleTargetGazeY = THREE.MathUtils.clamp(idleTargetPitch * 1.3, -0.4, 0.4);
        }
      }

      idleHeadYaw = THREE.MathUtils.damp(idleHeadYaw, idleTargetYaw, 4.2, delta);
      idleHeadPitch = THREE.MathUtils.damp(idleHeadPitch, idleTargetPitch, 4.2, delta);
      idleHeadRoll = THREE.MathUtils.damp(idleHeadRoll, idleTargetRoll, 4.0, delta);
      idleGazeX = THREE.MathUtils.damp(idleGazeX, idleTargetGazeX, 5.2, delta);
      idleGazeY = THREE.MathUtils.damp(idleGazeY, idleTargetGazeY, 5.2, delta);

      const bodyBob = Math.sin(elapsed * 1.5) * 0.025 * idleScale;
      const headSwayPitch = Math.sin(elapsed * 1.0) * 0.03 * idleScale;
      const headSwayRoll = Math.sin(elapsed * 0.85) * 0.035 * idleScale;

      rig.bodyGroup.position.y = bodyBob;
      rig.bodyGroup.rotation.y =
        pose.bodyYaw + smoothPointerX * 0.24 + idleHeadYaw * 0.28 * idleBlend;

      rig.headGroup.rotation.y =
        pose.headYaw + smoothPointerX * 0.68 + idleHeadYaw * idleBlend;
      rig.headGroup.rotation.x =
        pose.headPitch + smoothPointerY * 0.3 + headSwayPitch + idleHeadPitch * idleBlend;
      rig.headGroup.rotation.z =
        pose.headRoll + headSwayRoll + idleHeadRoll * idleBlend;

      rig.leftArmGroup.rotation.x = Math.sin(elapsed * 1.4 - 1) * 0.05 * idleScale;
      rig.leftForearmGroup.rotation.x = -0.35 + Math.sin(elapsed * 1.4 - 1) * 0.06 * idleScale;

      rig.rightArmGroup.rotation.x = Math.sin(elapsed * 1.4 + 1) * 0.05 * idleScale;
      rig.rightForearmGroup.rotation.x = -0.35 + Math.sin(elapsed * 1.4 + 1) * 0.06 * idleScale;

      // 5. Face screen switches smoothly to quote mode near bottom section
      const desiredFace: RobotFaceMode = smoothScroll > 0.82 ? 'quote' : 'eyes';
      if (desiredFace !== activeFaceMode) {
        prevFaceMode = activeFaceMode;
        activeFaceMode = desiredFace;
        faceTransitionAlpha = 0;
      }

      if (faceTransitionAlpha < 1) {
        faceTransitionAlpha = Math.min(1, faceTransitionAlpha + delta * 3.0);
      }

      blinkTimer += delta;
      if (!isBlinking && blinkTimer >= nextBlinkDelay) {
        isBlinking = true;
        blinkTimer = 0;
      }

      if (isBlinking) {
        const blinkDuration = 0.15;
        const progress = blinkTimer / blinkDuration;
        if (progress >= 1) {
          isBlinking = false;
          blinkScale = 1;
          blinkTimer = 0;
          if (!pendingDoubleBlink && Math.random() < 0.26) {
            pendingDoubleBlink = true;
            nextBlinkDelay = 0.11;
          } else {
            pendingDoubleBlink = false;
            nextBlinkDelay = 1.05 + Math.random() * 1.55;
          }
        } else {
          blinkScale = 1 - 0.92 * Math.sin(progress * Math.PI);
        }
      } else {
        blinkScale = 1;
      }

      renderRobotFace(rig.faceCtx, rig.faceTexture, {
        mode: activeFaceMode,
        prevMode: prevFaceMode,
        transitionAlpha: faceTransitionAlpha,
        blinkScale,
        gazeX: THREE.MathUtils.clamp(smoothPointerX + idleGazeX * idleBlend, -1, 1),
        gazeY: THREE.MathUtils.clamp(smoothPointerY + idleGazeY * idleBlend, -1, 1),
      });

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      rig.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} aria-hidden="true" className="h-full w-full select-none" />;
};
