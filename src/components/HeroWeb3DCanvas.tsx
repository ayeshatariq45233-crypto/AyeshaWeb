import { useEffect, useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface HeroWeb3DCanvasProps {
  pointerRef: MutableRefObject<{ x: number; y: number }>;
  paused: boolean;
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

const CODE_LINES = [
  { num: '01', text: '<?php // Atelier FSE Engine', color: '#8F7AA3' },
  { num: '02', text: "add_theme_support('wp-block-styles');", color: '#DFBD80' },
  { num: '03', text: "add_filter('woocommerce_hpos', '__return_true');", color: '#FAF7F2' },
  { num: '04', text: 'wp_dequeue_script("wc-cart-fragments");', color: '#F6E8CE' },
  { num: '05', text: '$lcp = measure_vital("hero", 0.88);', color: '#DFBD80' },
  { num: '06', text: 'return render_couture_grid($blocks);', color: '#6EE7B7' },
  { num: '07', text: '?>', color: '#8F7AA3' },
];

function drawLaptopScreen(
  ctx: CanvasRenderingContext2D,
  variant: 'editor' | 'browser',
  step: number
) {
  const w = 640;
  const h = 400;

  // Deep obsidian-plum OLED screen background
  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  bgGrad.addColorStop(0, '#140720');
  bgGrad.addColorStop(1, '#090310');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle top bar (macOS / IDE header)
  ctx.fillStyle = 'rgba(223, 189, 128, 0.08)';
  ctx.fillRect(0, 0, w, 36);
  ctx.strokeStyle = 'rgba(223, 189, 128, 0.25)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 36);
  ctx.lineTo(w, 36);
  ctx.stroke();

  // Window dot triplets (metallic bronze/ivory)
  ['#DFBD80', '#9F80B8', '#5D4F69'].forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(22 + i * 16, 18, 4.5, 0, Math.PI * 2);
    ctx.fill();
  });

  if (variant === 'editor') {
    // Filename tab
    ctx.font = '600 13px ui-monospace, SFMono-Regular, monospace';
    ctx.fillStyle = '#DFBD80';
    ctx.fillText('functions.php  ·  theme.json  ·  hpos-sync.php', 86, 22);

    // Left sidebar file tree
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    ctx.fillRect(0, 36, 126, h - 36);
    ctx.strokeStyle = 'rgba(223, 189, 128, 0.14)';
    ctx.beginPath();
    ctx.moveTo(126, 36);
    ctx.lineTo(126, h);
    ctx.stroke();

    const files = ['src/', '  theme.json', '  functions.php', '  blocks/', '    hero-grid.php', '    wc-drawer.js', '  styles.css'];
    ctx.font = '500 12px ui-monospace, SFMono-Regular, monospace';
    files.forEach((f, idx) => {
      ctx.fillStyle = idx === 2 ? '#DFBD80' : 'rgba(250, 247, 242, 0.55)';
      ctx.fillText(f, 14, 70 + idx * 28);
    });

    // Animated live typing lines in editor pane
    const totalChars = CODE_LINES.reduce((s, l) => s + l.text.length, 0);
    const typedBudget = (step % (totalChars + 26)) + 12;
    let remaining = typedBudget;

    ctx.font = '500 15px ui-monospace, SFMono-Regular, monospace';
    CODE_LINES.forEach((line, idx) => {
      const y = 76 + idx * 34;
      ctx.fillStyle = 'rgba(223, 189, 128, 0.4)';
      ctx.fillText(line.num, 146, y);

      if (remaining > 0) {
        const sliceLen = Math.min(line.text.length, remaining);
        const visibleText = line.text.slice(0, sliceLen);
        ctx.fillStyle = line.color;
        ctx.fillText(visibleText, 184, y);

        // Blinking gold caret on active line
        if (sliceLen < line.text.length || (idx === CODE_LINES.length - 1 && remaining >= line.text.length)) {
          if (Math.floor(step / 3) % 2 === 0) {
            const textW = ctx.measureText(visibleText).width;
            ctx.fillStyle = '#DFBD80';
            ctx.fillRect(184 + textW + 3, y - 13, 8, 17);
          }
        }
        remaining -= line.text.length;
      }
    });

    // Bottom terminal build output bar
    ctx.fillStyle = 'rgba(223, 189, 128, 0.09)';
    ctx.fillRect(126, h - 68, w - 126, 68);
    ctx.strokeStyle = 'rgba(223, 189, 128, 0.25)';
    ctx.beginPath();
    ctx.moveTo(126, h - 68);
    ctx.lineTo(w, h - 68);
    ctx.stroke();

    ctx.font = '600 12px ui-monospace, SFMono-Regular, monospace';
    ctx.fillStyle = '#6EE7B7';
    ctx.fillText('✓ Vite + WP Block Bundle compiled in 184ms', 146, h - 40);
    ctx.fillStyle = '#DFBD80';
    ctx.fillText('Lighthouse Performance: 99/100 · LCP 0.9s', 146, h - 18);
  } else {
    // Browser URL pill
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fillRect(104, 8, 360, 20);
    ctx.font = '500 11px ui-monospace, SFMono-Regular, monospace';
    ctx.fillStyle = '#FAF7F2';
    ctx.fillText('https://aurelia-flagship.co.uk  ·  99 CWV', 122, 22);

    // Animated UI Preview Layout on Screen
    const waveOffset = Math.sin(step * 0.25) * 6;

    // Hero preview container inside laptop browser
    ctx.strokeStyle = 'rgba(223, 189, 128, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.fillStyle = 'rgba(42, 16, 63, 0.85)';
    ctx.fillRect(28, 56, 364, 198);
    ctx.strokeRect(28, 56, 364, 198);

    ctx.font = '700 20px Georgia, serif';
    ctx.fillStyle = '#FAF7F2';
    ctx.fillText('Aurelia Couture', 48, 104);
    ctx.font = '500 13px ui-monospace, SFMono-Regular, monospace';
    ctx.fillStyle = '#DFBD80';
    ctx.fillText('Custom WooCommerce Flagship', 48, 130);

    // Animated CTA button in browser preview
    ctx.fillStyle = '#DFBD80';
    ctx.fillRect(48, 152, 138, 30);
    ctx.font = '700 11px ui-sans-serif, sans-serif';
    ctx.fillStyle = '#14061E';
    ctx.fillText('EXPLORE COLLECTION', 60, 171);

    // Animated Lighthouse & Conversion Cards on right column
    ctx.fillStyle = 'rgba(223, 189, 128, 0.1)';
    ctx.fillRect(412, 56, 200, 92);
    ctx.strokeRect(412, 56, 200, 92);
    ctx.font = '600 12px ui-monospace, SFMono-Regular, monospace';
    ctx.fillStyle = '#DFBD80';
    ctx.fillText('LIGHTHOUSE', 428, 82);
    ctx.font = '700 30px ui-monospace, SFMono-Regular, monospace';
    ctx.fillStyle = '#6EE7B7';
    ctx.fillText('99 / 100', 428, 122);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.fillRect(412, 162, 200, 92);
    ctx.strokeRect(412, 162, 200, 92);
    ctx.font = '600 12px ui-monospace, SFMono-Regular, monospace';
    ctx.fillStyle = '#FAF7F2';
    ctx.fillText('HPOS CHECKOUT', 428, 190);
    ctx.fillStyle = '#DFBD80';
    ctx.fillText('+38% Conversion', 428, 224);

    // Animated bottom responsive grid bars
    for (let c = 0; c < 3; c++) {
      const bx = 28 + c * 198;
      const by = 274 + Math.sin(step * 0.25 + c) * 4;
      ctx.fillStyle = 'rgba(223, 189, 128, 0.14)';
      ctx.fillRect(bx, by, 184, 96);
      ctx.strokeRect(bx, by, 184, 96);

      const barW = 75 + ((step * 6 + c * 35) % 85);
      ctx.fillStyle = '#DFBD80';
      ctx.fillRect(bx + 16, by + 26, Math.min(barW, 148), 8);
      ctx.fillStyle = 'rgba(250, 247, 242, 0.35)';
      ctx.fillRect(bx + 16, by + 48, 118 + waveOffset, 6);
      ctx.fillRect(bx + 16, by + 64, 92, 6);
    }
  }
}

interface LaptopBuildResult {
  group: THREE.Group;
  lidGroup: THREE.Group;
  texture: THREE.CanvasTexture;
  ctx: CanvasRenderingContext2D | null;
}

function buildComposite3DLaptop(
  variant: 'editor' | 'browser',
  maxAnisotropy: number,
  mats: {
    chassis: THREE.Material;
    goldTrim: THREE.Material;
    keyboard: THREE.Material;
    darkTrim: THREE.Material;
  },
  geometriesToDispose: THREE.BufferGeometry[],
  materialsToDispose: THREE.Material[],
  texturesToDispose: THREE.Texture[]
): LaptopBuildResult {
  const group = new THREE.Group();

  // 1. Base Unibody Deck (Primary Silhouette)
  const baseShape = createRoundedRectShape(3.0, 2.05, 0.12);
  const baseGeo = new THREE.ExtrudeGeometry(baseShape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.022,
    bevelSegments: 2,
  });
  baseGeo.rotateX(Math.PI / 2);
  geometriesToDispose.push(baseGeo);
  const baseMesh = new THREE.Mesh(baseGeo, mats.chassis);
  group.add(baseMesh);

  // 2. Champagne Gold Deck Rim Accent
  const baseRimGeo = new THREE.BoxGeometry(3.04, 0.025, 2.09);
  geometriesToDispose.push(baseRimGeo);
  const baseRim = new THREE.Mesh(baseRimGeo, mats.goldTrim);
  baseRim.position.set(0, -0.045, 0);
  group.add(baseRim);

  // 3. Recessed Keyboard Well + Keycap Grid
  const wellGeo = new THREE.BoxGeometry(2.5, 0.018, 0.94);
  geometriesToDispose.push(wellGeo);
  const well = new THREE.Mesh(wellGeo, mats.darkTrim);
  well.position.set(0, 0.026, -0.32);
  group.add(well);

  const keyGeo = new THREE.BoxGeometry(0.145, 0.02, 0.125);
  geometriesToDispose.push(keyGeo);
  const keyRows = 5;
  const keyCols = 13;
  const keysInstanced = new THREE.InstancedMesh(
    keyGeo,
    mats.keyboard,
    keyRows * keyCols
  );
  let kIdx = 0;
  for (let r = 0; r < keyRows; r++) {
    for (let c = 0; c < keyCols; c++) {
      _dummy.position.set(
        -1.08 + c * 0.18,
        0.036,
        -0.66 + r * 0.17
      );
      _dummy.rotation.set(0, 0, 0);
      _dummy.scale.set(1, 1, 1);
      _dummy.updateMatrix();
      keysInstanced.setMatrixAt(kIdx++, _dummy.matrix);
    }
  }
  keysInstanced.instanceMatrix.needsUpdate = true;
  group.add(keysInstanced);

  // 4. Sculpted Trackpad with Gold Bevel
  const trackpadGeo = new THREE.BoxGeometry(1.06, 0.014, 0.62);
  geometriesToDispose.push(trackpadGeo);
  const trackpad = new THREE.Mesh(trackpadGeo, mats.darkTrim);
  trackpad.position.set(0, 0.024, 0.56);
  group.add(trackpad);

  // 5. Cylindrical Precision Hinge Barrel
  const hingeGeo = new THREE.CylinderGeometry(0.052, 0.052, 2.42, 20);
  hingeGeo.rotateZ(Math.PI / 2);
  geometriesToDispose.push(hingeGeo);
  const hinge = new THREE.Mesh(hingeGeo, mats.goldTrim);
  hinge.position.set(0, 0.03, -0.98);
  group.add(hinge);

  // 6. Articulated Lid Group (Display Shell + Gold Bezel + Live CanvasTexture Screen)
  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, 0.03, -0.98);
  lidGroup.rotation.x = -0.34; // Open screen tilted smoothly toward camera
  group.add(lidGroup);

  const lidShape = createRoundedRectShape(3.0, 1.98, 0.12);
  const lidGeo = new THREE.ExtrudeGeometry(lidShape, {
    depth: 0.055,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.016,
    bevelSegments: 2,
  });
  geometriesToDispose.push(lidGeo);
  const lidBack = new THREE.Mesh(lidGeo, mats.chassis);
  lidBack.position.set(0, 1.0, -0.02);
  lidGroup.add(lidBack);

  const lidTrimShape = createRoundedRectShape(3.04, 2.02, 0.13);
  const lidTrimGeo = new THREE.ExtrudeGeometry(lidTrimShape, {
    depth: 0.02,
    bevelEnabled: false,
  });
  geometriesToDispose.push(lidTrimGeo);
  const lidTrim = new THREE.Mesh(lidTrimGeo, mats.goldTrim);
  lidTrim.position.set(0, 1.0, -0.03);
  lidGroup.add(lidTrim);

  // Live OLED Screen Canvas
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 400;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    drawLaptopScreen(ctx, variant, 14);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  texturesToDispose.push(texture);

  const screenMat = new THREE.MeshStandardMaterial({
    map: texture,
    roughness: 0.28,
    metalness: 0.08,
    emissive: 0xffffff,
    emissiveMap: texture,
    emissiveIntensity: 0.42,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  materialsToDispose.push(screenMat);

  const screenGeo = new THREE.PlaneGeometry(2.78, 1.74);
  geometriesToDispose.push(screenGeo);
  const screenMesh = new THREE.Mesh(screenGeo, screenMat);
  screenMesh.position.set(0, 1.0, 0.055);
  lidGroup.add(screenMesh);

  return { group, lidGroup, texture, ctx };
}

function buildAngleBracketMesh(
  isClosing: boolean,
  material: THREE.Material
): THREE.Mesh {
  const shape = new THREE.Shape();
  const dir = isClosing ? -1 : 1;
  shape.moveTo(dir * 0.28, 0.48);
  shape.lineTo(dir * -0.26, 0.0);
  shape.lineTo(dir * 0.28, -0.48);
  shape.lineTo(dir * 0.4, -0.34);
  shape.lineTo(dir * -0.02, 0.0);
  shape.lineTo(dir * 0.4, 0.34);
  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 3,
  });
  geometry.center();
  return new THREE.Mesh(geometry, material);
}

function buildSlashMesh(material: THREE.Material): THREE.Mesh {
  const shape = new THREE.Shape();
  shape.moveTo(-0.14, -0.52);
  shape.lineTo(0.02, -0.52);
  shape.lineTo(0.24, 0.52);
  shape.lineTo(0.08, 0.52);
  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.028,
    bevelSize: 0.022,
    bevelSegments: 3,
  });
  geometry.center();
  return new THREE.Mesh(geometry, material);
}

export function HeroWeb3DCanvas({ pointerRef, paused }: HeroWeb3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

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
    scene.fog = new THREE.FogExp2(0x14061e, 0.036);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80);
    const baseCameraZ = width < 768 ? 14.2 : 11.6;
    camera.position.set(0, 0.25, baseCameraZ);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x14061e, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight(0xf6e8ce, 0x260c3b, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.25);
    keyLight.position.set(5, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xb87be8, 1.45);
    rimLight.position.set(-7, 2, -4);
    scene.add(rimLight);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];
    const texturesToDispose: THREE.Texture[] = [];

    const brushedGoldMat = new THREE.MeshPhysicalMaterial({
      color: 0xdfbd80,
      metalness: 0.92,
      roughness: 0.2,
      anisotropy: 0.8,
      clearcoat: 0.5,
      clearcoatRoughness: 0.2,
    });
    const antiqueBronzeMat = new THREE.MeshStandardMaterial({
      color: 0x8a6220,
      metalness: 0.82,
      roughness: 0.46,
    });
    const plumChassisMat = new THREE.MeshStandardMaterial({
      color: 0x230d36,
      metalness: 0.55,
      roughness: 0.36,
    });
    const darkTrimMat = new THREE.MeshStandardMaterial({
      color: 0x100519,
      metalness: 0.25,
      roughness: 0.68,
    });
    const keycapMat = new THREE.MeshStandardMaterial({
      color: 0x160922,
      metalness: 0.18,
      roughness: 0.72,
    });

    materialsToDispose.push(
      brushedGoldMat,
      antiqueBronzeMat,
      plumChassisMat,
      darkTrimMat,
      keycapMat
    );

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // 1. Undulating Web Architecture Grid Floor
    const gridGeo = new THREE.PlaneGeometry(24, 14, 34, 20);
    const gridPosAttr = gridGeo.attributes.position;
    const baseGridZ = new Float32Array(gridPosAttr.count);
    for (let i = 0; i < gridPosAttr.count; i++) {
      baseGridZ[i] = gridPosAttr.getZ(i);
    }
    const gridMat = new THREE.MeshBasicMaterial({
      color: 0xdfbd80,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    const gridMesh = new THREE.Mesh(gridGeo, gridMat);
    gridMesh.rotation.x = -Math.PI / 2.25;
    gridMesh.position.set(0, -3.55, -2.5);
    worldGroup.add(gridMesh);
    geometriesToDispose.push(gridGeo);
    materialsToDispose.push(gridMat);

    // 2. Two Composite 3D Developer Laptops with Live-Animated Coding & Browser Screens
    const laptopMats = {
      chassis: plumChassisMat,
      goldTrim: brushedGoldMat,
      keyboard: keycapMat,
      darkTrim: darkTrimMat,
    };

    const editorLaptop = buildComposite3DLaptop(
      'editor',
      maxAnisotropy,
      laptopMats,
      geometriesToDispose,
      materialsToDispose,
      texturesToDispose
    );
    editorLaptop.group.position.set(width < 768 ? -2.2 : -4.85, -1.65, -1.8);
    editorLaptop.group.rotation.set(0.28, 0.54, -0.06);
    editorLaptop.group.scale.setScalar(width < 768 ? 0.65 : 0.88);
    worldGroup.add(editorLaptop.group);

    const browserLaptop = buildComposite3DLaptop(
      'browser',
      maxAnisotropy,
      laptopMats,
      geometriesToDispose,
      materialsToDispose,
      texturesToDispose
    );
    browserLaptop.group.position.set(width < 768 ? 2.1 : 5.05, 1.35, -1.55);
    browserLaptop.group.rotation.set(0.26, -0.56, 0.06);
    browserLaptop.group.scale.setScalar(width < 768 ? 0.65 : 0.9);
    worldGroup.add(browserLaptop.group);

    // 3. Orbital Astrolabe Ring behind portrait right zone
    const astrolabeGroup = new THREE.Group();
    astrolabeGroup.position.set(width < 768 ? 0.5 : 2.35, 0.05, -2.9);
    worldGroup.add(astrolabeGroup);

    const ringSpecs = [
      { radius: 2.3, tube: 0.022, mat: brushedGoldMat, tiltX: 0.48, tiltY: 0.2 },
      { radius: 2.85, tube: 0.016, mat: antiqueBronzeMat, tiltX: -0.55, tiltY: 0.6 },
    ];
    const orbitalRings: THREE.Mesh[] = [];
    ringSpecs.forEach((spec) => {
      const rGeo = new THREE.TorusGeometry(spec.radius, spec.tube, 16, 84);
      const rMesh = new THREE.Mesh(rGeo, spec.mat);
      rMesh.rotation.set(spec.tiltX, spec.tiltY, 0);
      astrolabeGroup.add(rMesh);
      orbitalRings.push(rMesh);
      geometriesToDispose.push(rGeo);
    });

    // 4. Sculptural 3D </> Code Emblem Groups
    const codeGlyphLeft = new THREE.Group();
    const openB = buildAngleBracketMesh(false, brushedGoldMat);
    openB.position.x = -0.44;
    const slashM = buildSlashMesh(antiqueBronzeMat);
    const closeB = buildAngleBracketMesh(true, brushedGoldMat);
    closeB.position.x = 0.44;
    codeGlyphLeft.add(openB, slashM, closeB);
    codeGlyphLeft.position.set(width < 768 ? -1.8 : -4.5, 2.25, -2.5);
    codeGlyphLeft.scale.setScalar(0.72);
    worldGroup.add(codeGlyphLeft);
    geometriesToDispose.push(openB.geometry, slashM.geometry, closeB.geometry);

    const codeGlyphBottom = new THREE.Group();
    const openBot = buildAngleBracketMesh(false, brushedGoldMat);
    openBot.position.x = -0.34;
    const closeBot = buildAngleBracketMesh(true, brushedGoldMat);
    closeBot.position.x = 0.34;
    codeGlyphBottom.add(openBot, closeBot);
    codeGlyphBottom.position.set(width < 768 ? 1.8 : 4.85, -2.1, -2.0);
    codeGlyphBottom.scale.setScalar(0.68);
    worldGroup.add(codeGlyphBottom);
    geometriesToDispose.push(openBot.geometry, closeBot.geometry);

    // 5. Champagne Dust Constellation Points
    const particleCount = 110;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 16;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      particlePositions[i * 3 + 2] = -0.8 - Math.random() * 6.5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0xdfbd80,
      size: 0.045,
      transparent: true,
      opacity: 0.72,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    worldGroup.add(particles);
    geometriesToDispose.push(particleGeo);
    materialsToDispose.push(particleMat);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    let elapsedSim = 0;
    let smoothScroll = 0;
    let lastScreenStep = -1;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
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

    const updateScene = (delta: number) => {
      if (!pausedRef.current && !prefersReducedMotion) {
        elapsedSim += delta;
      }

      // Pointer parallax damping
      const targetRotY = pointerRef.current.x * 0.14;
      const targetRotX = -pointerRef.current.y * 0.09;
      worldGroup.rotation.y = THREE.MathUtils.damp(
        worldGroup.rotation.y,
        targetRotY,
        4.5,
        delta
      );
      worldGroup.rotation.x = THREE.MathUtils.damp(
        worldGroup.rotation.x,
        targetRotX,
        4.5,
        delta
      );

      const scrollNorm = Math.min(window.scrollY / 650, 1);
      smoothScroll = THREE.MathUtils.damp(smoothScroll, scrollNorm, 5, delta);
      worldGroup.position.y = smoothScroll * 0.7;

      // Throttle live-typing laptop screen canvas redraws (~9 steps/sec)
      const currentScreenStep = Math.floor(elapsedSim * 9);
      if (currentScreenStep !== lastScreenStep && !pausedRef.current && !prefersReducedMotion) {
        lastScreenStep = currentScreenStep;
        if (editorLaptop.ctx) {
          drawLaptopScreen(editorLaptop.ctx, 'editor', currentScreenStep);
          editorLaptop.texture.needsUpdate = true;
        }
        if (browserLaptop.ctx) {
          drawLaptopScreen(browserLaptop.ctx, 'browser', currentScreenStep);
          browserLaptop.texture.needsUpdate = true;
        }
      }

      // Gently float & articulate 3D Laptops + gentle lid breathing angle
      const edBaseY = -1.65;
      editorLaptop.group.position.y = edBaseY + Math.sin(elapsedSim * 0.95) * 0.14;
      editorLaptop.group.rotation.y = 0.54 + Math.sin(elapsedSim * 0.6) * 0.08 + pointerRef.current.x * 0.14;
      editorLaptop.group.rotation.x = 0.28 + Math.cos(elapsedSim * 0.5) * 0.05 - pointerRef.current.y * 0.08;
      editorLaptop.lidGroup.rotation.x = -0.34 + Math.sin(elapsedSim * 0.7) * 0.04;

      const brBaseY = 1.35;
      browserLaptop.group.position.y = brBaseY + Math.cos(elapsedSim * 0.88) * 0.15;
      browserLaptop.group.rotation.y = -0.56 + Math.cos(elapsedSim * 0.55) * 0.08 + pointerRef.current.x * 0.14;
      browserLaptop.group.rotation.x = 0.26 + Math.sin(elapsedSim * 0.48) * 0.05 - pointerRef.current.y * 0.08;
      browserLaptop.lidGroup.rotation.x = -0.34 + Math.cos(elapsedSim * 0.7) * 0.04;

      orbitalRings[0].rotation.z = elapsedSim * 0.22;
      orbitalRings[1].rotation.z = -elapsedSim * 0.16;

      // Spin procedural </> code brackets
      codeGlyphLeft.rotation.y = elapsedSim * 0.52;
      codeGlyphLeft.position.y = 2.25 + Math.sin(elapsedSim * 1.1) * 0.16;

      codeGlyphBottom.rotation.y = -elapsedSim * 0.45;
      codeGlyphBottom.rotation.z = Math.sin(elapsedSim * 0.75) * 0.16;
      codeGlyphBottom.position.y = -2.1 + Math.cos(elapsedSim * 0.95) * 0.14;

      // Undulating Web Grid Wave
      for (let i = 0; i < gridPosAttr.count; i++) {
        const gx = gridPosAttr.getX(i);
        const gy = gridPosAttr.getY(i);
        const wave =
          Math.sin(gx * 0.45 + elapsedSim * 1.15) * 0.18 +
          Math.cos(gy * 0.55 + elapsedSim * 0.9) * 0.14;
        gridPosAttr.setZ(i, baseGridZ[i] + wave);
      }
      gridPosAttr.needsUpdate = true;

      particles.rotation.y = elapsedSim * 0.025;
    };

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      updateScene(delta);
      renderer.render(scene, camera);

      if (prefersReducedMotion) return;

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);

    const handleResize = () => {
      if (!container || disposed) return;
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 320);
      camera.aspect = w / h;
      camera.position.z = w < 768 ? 14.2 : 11.6;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();

      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      texturesToDispose.forEach((t) => t.dispose());
      envTexture.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [pointerRef]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    />
  );
}
