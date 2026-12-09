import { useEffect, useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface SectionWeb3DAccentProps {
  variant: 'studio' | 'monograph';
  pointerRef: MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: MutableRefObject<number>;
}

const _dummy = new THREE.Object3D();

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function drawAccentCodeCanvas(
  ctx: CanvasRenderingContext2D,
  variant: 'studio' | 'monograph',
  step: number
) {
  ctx.fillStyle = '#14061E';
  ctx.fillRect(0, 0, 512, 320);

  ctx.fillStyle = 'rgba(223, 189, 128, 0.1)';
  ctx.fillRect(0, 0, 512, 34);

  ['#DFBD80', '#9F80B8', '#5D4F69'].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(18 + i * 14, 17, 4, 0, Math.PI * 2);
    ctx.fill();
  });

  const lines =
    variant === 'studio'
      ? [
          'const wpConfig = {',
          '  cache: "redis-object",',
          '  wooHpos: true,',
          '  lcpTarget: "0.9s",',
          '  score: 99',
          '};',
        ]
      : [
          '<section data-box="atelier">',
          '  <?php get_template_part(',
          '    "template-parts/hero-grid"',
          '  ); ?>',
          '  <WooCheckoutDrawer />',
          '</section>',
        ];

  ctx.font = '600 13px ui-monospace, SFMono-Regular, monospace';
  ctx.fillStyle = '#DFBD80';
  ctx.fillText(
    variant === 'studio' ? 'speed-lab.ts · Live' : 'atelier-box.php · WP',
    76,
    22
  );

  const activeLine = Math.floor(step / 5) % lines.length;
  ctx.font = '500 16px ui-monospace, SFMono-Regular, monospace';
  lines.forEach((line, i) => {
    const y = 78 + i * 36;
    ctx.fillStyle = i === activeLine ? '#6EE7B7' : i % 2 === 0 ? '#FAF7F2' : '#DFBD80';
    ctx.fillText(line, 28, y);
    if (i === activeLine && step % 2 === 0) {
      const tw = ctx.measureText(line).width;
      ctx.fillStyle = '#DFBD80';
      ctx.fillRect(28 + tw + 4, y - 14, 8, 17);
    }
  });
}

function buildMini3DLaptop(
  variant: 'studio' | 'monograph',
  maxAnisotropy: number,
  mats: {
    chassis: THREE.Material;
    gold: THREE.Material;
    dark: THREE.Material;
  },
  geometries: THREE.BufferGeometry[],
  materials: THREE.Material[],
  textures: THREE.Texture[]
) {
  const group = new THREE.Group();

  const baseShape = createRoundedRectShape(2.4, 1.65, 0.1);
  const baseGeo = new THREE.ExtrudeGeometry(baseShape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.015,
    bevelSegments: 2,
  });
  baseGeo.rotateX(Math.PI / 2);
  geometries.push(baseGeo);
  group.add(new THREE.Mesh(baseGeo, mats.chassis));

  const kbGeo = new THREE.BoxGeometry(1.98, 0.02, 0.78);
  geometries.push(kbGeo);
  const kb = new THREE.Mesh(kbGeo, mats.dark);
  kb.position.set(0, 0.02, -0.25);
  group.add(kb);

  const tpGeo = new THREE.BoxGeometry(0.84, 0.015, 0.46);
  geometries.push(tpGeo);
  const tp = new THREE.Mesh(tpGeo, mats.dark);
  tp.position.set(0, 0.02, 0.45);
  group.add(tp);

  const hingeGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.9, 16);
  hingeGeo.rotateZ(Math.PI / 2);
  geometries.push(hingeGeo);
  const hinge = new THREE.Mesh(hingeGeo, mats.gold);
  hinge.position.set(0, 0.02, -0.78);
  group.add(hinge);

  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, 0.02, -0.78);
  lidGroup.rotation.x = -0.32;
  group.add(lidGroup);

  const lidShape = createRoundedRectShape(2.4, 1.58, 0.1);
  const lidGeo = new THREE.ExtrudeGeometry(lidShape, {
    depth: 0.045,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  geometries.push(lidGeo);
  const lid = new THREE.Mesh(lidGeo, mats.chassis);
  lid.position.set(0, 0.8, -0.02);
  lidGroup.add(lid);

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  if (ctx) drawAccentCodeCanvas(ctx, variant, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  textures.push(tex);

  const scrMat = new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.3,
    metalness: 0.1,
    emissive: 0xffffff,
    emissiveMap: tex,
    emissiveIntensity: 0.35,
  });
  materials.push(scrMat);

  const scrGeo = new THREE.PlaneGeometry(2.22, 1.38);
  geometries.push(scrGeo);
  const scr = new THREE.Mesh(scrGeo, scrMat);
  scr.position.set(0, 0.8, 0.045);
  lidGroup.add(scr);

  return { group, lidGroup, ctx, tex };
}

function buildCodeBracket(isClosing: boolean, mat: THREE.Material): THREE.Mesh {
  const shape = new THREE.Shape();
  const d = isClosing ? -1 : 1;
  shape.moveTo(d * 0.24, 0.42);
  shape.lineTo(d * -0.22, 0);
  shape.lineTo(d * 0.24, -0.42);
  shape.lineTo(d * 0.34, -0.3);
  shape.lineTo(d * -0.02, 0);
  shape.lineTo(d * 0.34, 0.3);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.12,
    bevelEnabled: true,
    bevelThickness: 0.022,
    bevelSize: 0.018,
    bevelSegments: 2,
  });
  geo.center();
  return new THREE.Mesh(geo, mat);
}

export function SectionWeb3DAccent({
  variant,
  pointerRef,
  scrollProgressRef,
}: SectionWeb3DAccentProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const isSoftwareGl = detectSoftwareGl();
    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
    camera.position.set(0, 0.2, width < 768 ? 13.5 : 10.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0xfaf7f2, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    const hemiLight = new THREE.HemisphereLight(0xfff6e5, 0x3b1b54, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.0);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const goldMat = new THREE.MeshPhysicalMaterial({
      color: 0xc89b4f,
      metalness: 0.9,
      roughness: 0.24,
      anisotropy: 0.7,
      clearcoat: 0.4,
      transparent: true,
      opacity: 0.78,
    });
    const bronzeWireMat = new THREE.MeshBasicMaterial({
      color: 0x8a6220,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const plumChassisMat = new THREE.MeshStandardMaterial({
      color: 0x240d35,
      metalness: 0.52,
      roughness: 0.36,
      transparent: true,
      opacity: 0.9,
    });
    const darkMat = new THREE.MeshStandardMaterial({
      color: 0x100519,
      metalness: 0.2,
      roughness: 0.65,
      transparent: true,
      opacity: 0.9,
    });
    materials.push(goldMat, bronzeWireMat, plumChassisMat, darkMat);

    const world = new THREE.Group();
    scene.add(world);

    // Undulating web mesh ribbon behind section
    const ribbonGeo = new THREE.PlaneGeometry(18, 8, 28, 14);
    const ribbonPos = ribbonGeo.attributes.position;
    const baseZ = new Float32Array(ribbonPos.count);
    for (let i = 0; i < ribbonPos.count; i++) {
      baseZ[i] = ribbonPos.getZ(i);
    }
    const ribbonMesh = new THREE.Mesh(ribbonGeo, bronzeWireMat);
    ribbonMesh.rotation.x = -Math.PI / 2.5;
    ribbonMesh.position.set(0, -2.5, -2.4);
    world.add(ribbonMesh);
    geometries.push(ribbonGeo);

    // Orbiting architectural nodes
    const nodeCount = 12;
    const nodeGeo = new THREE.OctahedronGeometry(0.075, 0);
    const nodeInstances = new THREE.InstancedMesh(nodeGeo, goldMat, nodeCount);
    nodeInstances.frustumCulled = false;
    world.add(nodeInstances);
    geometries.push(nodeGeo);

    // Composite 3D Sculpted Mini Laptop + </> Code Brackets flanking section
    const miniLaptop = buildMini3DLaptop(
      variant,
      maxAnisotropy,
      { chassis: plumChassisMat, gold: goldMat, dark: darkMat },
      geometries,
      materials,
      textures
    );
    miniLaptop.group.position.set(
      variant === 'studio' ? -5.1 : 5.05,
      variant === 'studio' ? 1.55 : -1.0,
      -2.0
    );
    miniLaptop.group.rotation.set(0.28, variant === 'studio' ? 0.55 : -0.58, 0);
    miniLaptop.group.scale.setScalar(0.75);
    world.add(miniLaptop.group);

    const bracketGroup = new THREE.Group();
    const leftB = buildCodeBracket(false, goldMat);
    leftB.position.x = -0.38;
    const rightB = buildCodeBracket(true, goldMat);
    rightB.position.x = 0.38;
    bracketGroup.add(leftB, rightB);
    bracketGroup.position.set(
      variant === 'studio' ? 5.15 : -5.1,
      variant === 'studio' ? -1.1 : 1.35,
      -2.2
    );
    bracketGroup.scale.setScalar(0.85);
    world.add(bracketGroup);
    geometries.push(leftB.geometry, rightB.geometry);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    let isVisible = true;
    const clock = new THREE.Clock();
    let elapsedSim = 0;
    let smoothScroll = 0;
    let lastCodeStep = -1;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed || !isVisible) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const update = (delta: number) => {
      if (!prefersReducedMotion) {
        elapsedSim += delta;
      }

      smoothScroll = THREE.MathUtils.damp(
        smoothScroll,
        scrollProgressRef.current,
        5,
        delta
      );

      const scrollWave = (smoothScroll - 0.5) * 2;
      world.rotation.y = THREE.MathUtils.damp(
        world.rotation.y,
        pointerRef.current.x * 0.14 + scrollWave * 0.14,
        4.5,
        delta
      );
      world.rotation.x = THREE.MathUtils.damp(
        world.rotation.x,
        -pointerRef.current.y * 0.08 + scrollWave * 0.07,
        4.5,
        delta
      );

      const step = Math.floor(elapsedSim * 6);
      if (step !== lastCodeStep && !prefersReducedMotion) {
        lastCodeStep = step;
        if (miniLaptop.ctx) {
          drawAccentCodeCanvas(miniLaptop.ctx, variant, step);
          miniLaptop.tex.needsUpdate = true;
        }
      }

      miniLaptop.group.position.y =
        (variant === 'studio' ? 1.55 : -1.0) -
        scrollWave * 1.05 +
        Math.sin(elapsedSim * 0.9) * 0.16;
      miniLaptop.group.rotation.y =
        (variant === 'studio' ? 0.55 : -0.58) +
        Math.sin(elapsedSim * 0.45) * 0.12 +
        scrollWave * 0.35;

      bracketGroup.position.y =
        (variant === 'studio' ? -1.1 : 1.35) +
        scrollWave * 1.15 +
        Math.cos(elapsedSim * 0.85) * 0.16;
      bracketGroup.rotation.y = elapsedSim * 0.45 + scrollWave * 0.65;

      for (let i = 0; i < nodeCount; i++) {
        const t = (i / nodeCount) * Math.PI * 2 + elapsedSim * 0.24 + scrollWave * 0.9;
        _dummy.position.set(
          Math.sin(t) * 5.6,
          Math.sin(t * 2) * 1.4 + scrollWave * 0.6,
          Math.cos(t) * 2.2 - 2.2
        );
        _dummy.rotation.set(elapsedSim + i, elapsedSim * 0.7, 0);
        _dummy.scale.setScalar(0.8 + Math.sin(elapsedSim * 1.8 + i) * 0.22);
        _dummy.updateMatrix();
        nodeInstances.setMatrixAt(i, _dummy.matrix);
      }
      nodeInstances.instanceMatrix.needsUpdate = true;

      for (let i = 0; i < ribbonPos.count; i++) {
        const rx = ribbonPos.getX(i);
        const ry = ribbonPos.getY(i);
        const wave =
          Math.sin(rx * 0.45 + elapsedSim * 1.1 + scrollWave * 2.4) * 0.2 +
          Math.cos(ry * 0.55 + elapsedSim * 0.8) * 0.14;
        ribbonPos.setZ(i, baseZ[i] + wave);
      }
      ribbonPos.needsUpdate = true;
    };

    const tick = () => {
      if (disposed || !isVisible) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      update(delta);
      renderer.render(scene, camera);

      if (prefersReducedMotion) return;

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      clock.getDelta();
      frameId = requestAnimationFrame(tick);
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const nextVisible = Boolean(entry?.isIntersecting);
        if (nextVisible && !isVisible) {
          isVisible = true;
          startLoop();
        } else if (!nextVisible) {
          isVisible = false;
          cancelAnimationFrame(frameId);
          clearTimeout(frameId);
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    startLoop();

    const handleResize = () => {
      if (!container || disposed) return;
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 320);
      camera.aspect = w / h;
      camera.position.z = w < 768 ? 13.5 : 10.5;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTexture.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant, pointerRef, scrollProgressRef]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    />
  );
}
