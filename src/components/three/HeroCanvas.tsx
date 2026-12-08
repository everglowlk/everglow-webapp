"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { EG_MARK_PATHS, EG_MARK_VIEWBOX } from "@/content/brand-mark";

/* -------------------------------------------------------------------------- */
/* Shaders                                                                    */
/* -------------------------------------------------------------------------- */

const fullscreenVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

/** The signature EverGlow gradient — radial, organic, never forced — brought to life. */
const auroraFragment = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform vec2 uRes;
  uniform vec2 uMouse;
  uniform float uScroll;
  uniform float uCompact;
  varying vec2 vUv;

  const vec3 VOID   = vec3(0.016, 0.059, 0.047);
  const vec3 ABYSS  = vec3(0.012, 0.102, 0.078);
  const vec3 FOREST = vec3(0.020, 0.180, 0.133);
  const vec3 TEAL   = vec3(0.000, 0.769, 0.604);
  const vec3 GLOW   = vec3(0.000, 0.898, 0.690);

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = m * p;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uRes.x / uRes.y;
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    float t = uTime * 0.045;

    // Domain-warped flow field.
    vec2 q = vec2(fbm(p * 1.3 + vec2(0.0, t)), fbm(p * 1.3 + vec2(5.2, -t)));
    vec2 r = vec2(
      fbm(p * 1.7 + 3.0 * q + vec2(1.7, 9.2) + t * 1.3),
      fbm(p * 1.7 + 3.0 * q + vec2(8.3, 2.8) - t)
    );
    float f = fbm(p * 1.1 + 2.4 * r);

    // Signature radial glow ("ellipse at 75% 60%"), drifting toward the cursor.
    vec2 center = mix(vec2(0.76, 0.42), vec2(0.62, 0.72), uCompact) + uMouse * 0.035;
    vec2 d = (uv - center) * vec2(aspect, 1.0);
    float radial = 1.0 - smoothstep(0.0, 1.1, length(d * vec2(0.78, 1.1)) - (f - 0.5) * 0.35);

    // Soft aurora ribbons.
    float ribbon = 0.0;
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      float y = 0.5
        + 0.16 * sin(p.x * 1.25 + t * 3.5 + fi * 2.1)
        + 0.28 * (f - 0.5)
        + (fi - 1.0) * 0.08;
      float w = 0.05 + 0.06 * fi;
      ribbon += smoothstep(w, 0.0, abs(uv.y - y + 0.14 * (r.x - 0.5))) * (0.6 - fi * 0.15);
    }

    vec3 col = mix(VOID, ABYSS, smoothstep(0.0, 1.0, uv.y * 0.5 + f * 0.7));
    col = mix(col, FOREST, smoothstep(0.35, 0.95, f) * 0.65);
    col += TEAL * pow(max(radial, 0.0), 2.4) * (0.5 + 0.5 * f);
    col += GLOW * pow(max(radial, 0.0), 6.0) * 0.32;
    col += mix(TEAL, GLOW, r.y) * ribbon * (0.18 + 0.6 * radial) * 0.5;

    // Keep the headline side calm and legible.
    float calm = mix(smoothstep(-0.05, 0.62, uv.x), smoothstep(0.0, 0.75, uv.y), uCompact);
    col *= mix(0.5, 1.0, calm);

    float vignette = smoothstep(1.3, 0.3, length((uv - 0.5) * vec2(aspect * 0.65, 1.0)));
    col *= mix(0.55, 1.0, vignette);

    col = mix(col, VOID, clamp(uScroll * 0.75, 0.0, 1.0));
    col += (hash(uv * uRes + fract(uTime * 0.1) * 100.0) - 0.5) * 0.022;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const haloFragment = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uIntensity;
  varying vec2 vUv;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float pulse = 0.85 + 0.15 * sin(uTime * 0.9);
    float a = pow(smoothstep(1.0, 0.0, d), 2.6) * uIntensity * pulse;
    gl_FragColor = vec4(vec3(0.0, 0.898, 0.69) * a, a);
  }
`;

const haloVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const particleVertex = /* glsl */ `
  attribute float aSeed;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uHeight;
  varying float vAlpha;
  varying float vMix;
  void main() {
    vec3 pos = position;
    float speed = 0.08 + aSeed * 0.18;
    pos.y = mod(pos.y + uTime * speed + uHeight * 0.5, uHeight) - uHeight * 0.5;
    pos.x += sin(uTime * 0.3 + aSeed * 12.0) * 0.12;
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    float twinkle = 0.55 + 0.45 * sin(uTime * (1.0 + aSeed * 2.0) + aSeed * 40.0);
    vAlpha = twinkle * smoothstep(uHeight * 0.5, uHeight * 0.3, abs(pos.y));
    vMix = aSeed;
    gl_PointSize = (2.0 + aSeed * 5.0) * uPixelRatio * (8.0 / -mv.z);
  }
`;

const particleFragment = /* glsl */ `
  precision highp float;
  varying float vAlpha;
  varying float vMix;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    vec3 col = mix(vec3(0.0, 0.769, 0.604), vec3(0.75, 1.0, 0.93), vMix * vMix);
    gl_FragColor = vec4(col * a * vAlpha, a * vAlpha * 0.9);
  }
`;

/* -------------------------------------------------------------------------- */
/* Geometry                                                                   */
/* -------------------------------------------------------------------------- */

function buildMarkShapes() {
  const { width, height } = EG_MARK_VIEWBOX;
  return EG_MARK_PATHS.map((d) => {
    const nums = d.match(/-?\d*\.?\d+/g)?.map(Number) ?? [];
    const points: THREE.Vector2[] = [];
    for (let i = 0; i + 1 < nums.length; i += 2) {
      points.push(new THREE.Vector2(nums[i] - width / 2, -(nums[i + 1] - height / 2)));
    }
    return new THREE.Shape(points);
  });
}

const easeOutExpo = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */

export default function HeroCanvas({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    } catch {
      return; // No WebGL: the CSS gradient behind the canvas stays as the fallback.
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.autoClear = false;
    renderer.setClearColor(0x040f0c, 1);
    host.appendChild(renderer.domElement);

    /* Background ------------------------------------------------------------ */
    const bgScene = new THREE.Scene();
    const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const auroraUniforms = {
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uCompact: { value: 0 },
    };
    const bgMaterial = new THREE.ShaderMaterial({
      vertexShader: fullscreenVertex,
      fragmentShader: auroraFragment,
      uniforms: auroraUniforms,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
    const bgGeometry = new THREE.PlaneGeometry(2, 2);
    bgScene.add(new THREE.Mesh(bgGeometry, bgMaterial));

    /* Main scene ------------------------------------------------------------ */
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 10);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const envTexture = pmrem.fromScene(room, 0.04).texture;
    scene.environment = envTexture;
    scene.environmentIntensity = 0.55;

    scene.add(new THREE.AmbientLight(0x9fffe6, 0.25));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(-4, 5, 6);
    scene.add(key);
    const rim = new THREE.PointLight(0x00e5b0, 60, 30, 1.6);
    rim.position.set(4, -1, -3);
    scene.add(rim);
    const fill = new THREE.PointLight(0x00c49a, 25, 25, 1.8);
    fill.position.set(-5, -3, 4);
    scene.add(fill);

    // The EG monogram, extruded: pearl-white faces, glowing teal walls.
    const markGeometry = new THREE.ExtrudeGeometry(buildMarkShapes(), {
      depth: 14,
      bevelEnabled: true,
      bevelThickness: 1.6,
      bevelSize: 0.9,
      bevelOffset: -0.45,
      bevelSegments: 5,
      curveSegments: 1,
    });
    markGeometry.center();
    markGeometry.computeVertexNormals();

    const faceMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xf2fffa,
      roughness: 0.22,
      metalness: 0.05,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      sheen: 0.6,
      sheenColor: new THREE.Color(0x00e5b0),
      sheenRoughness: 0.4,
    });
    const wallMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x00c49a,
      emissive: 0x00e5b0,
      emissiveIntensity: 0.38,
      roughness: 0.28,
      metalness: 0.35,
      clearcoat: 0.6,
    });
    const mark = new THREE.Mesh(markGeometry, [faceMaterial, wallMaterial]);

    const markRig = new THREE.Group(); // positioned per layout
    const markSpin = new THREE.Group(); // animated
    markSpin.add(mark);
    markRig.add(markSpin);
    scene.add(markRig);

    const haloUniforms = { uTime: { value: 0 }, uIntensity: { value: 0.55 } };
    const haloGeometry = new THREE.PlaneGeometry(1, 1);
    const halo = new THREE.Mesh(
      haloGeometry,
      new THREE.ShaderMaterial({
        vertexShader: haloVertex,
        fragmentShader: haloFragment,
        uniforms: haloUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        toneMapped: false,
      }),
    );
    halo.position.z = -1.2;
    markRig.add(halo);

    // Drifting light motes.
    const PARTICLES = window.innerWidth < 768 ? 260 : 520;
    const FIELD = { w: 16, h: 10, d: 8 };
    const positions = new Float32Array(PARTICLES * 3);
    const seeds = new Float32Array(PARTICLES);
    for (let i = 0; i < PARTICLES; i++) {
      positions[i * 3] = (Math.random() - 0.5) * FIELD.w;
      positions[i * 3 + 1] = (Math.random() - 0.5) * FIELD.h;
      positions[i * 3 + 2] = (Math.random() - 0.5) * FIELD.d - 1;
      seeds[i] = Math.random();
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    const particleUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uHeight: { value: FIELD.h },
    };
    const particleMaterial = new THREE.ShaderMaterial({
      vertexShader: particleVertex,
      fragmentShader: particleFragment,
      uniforms: particleUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    /* Layout ---------------------------------------------------------------- */
    let width = 1;
    let height = 1;
    let compact = false;
    let baseScale = 1;

    const layout = () => {
      width = host.clientWidth || window.innerWidth;
      height = host.clientHeight || window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 1.75);
      renderer.setPixelRatio(ratio);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      const visH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      const visW = visH * camera.aspect;
      compact = camera.aspect < 1.05;

      markRig.visible = true;
      if (compact) {
        // Fit the mark into the free band between the nav and the hero copy.
        const hostTop = host.getBoundingClientRect().top;
        const copy = host.parentElement?.querySelector<HTMLElement>("[data-hero-content]")?.firstElementChild;
        const navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 76;
        const bandTop = navH + 12;
        const bandBottom = copy ? copy.getBoundingClientRect().top - hostTop - 20 : height * 0.4;
        const band = bandBottom - bandTop;
        if (band < 96) {
          markRig.visible = false;
        }
        const markPx = Math.min(band * 0.82, width * 0.5);
        const toWorld = visH / height;
        baseScale = (markPx * toWorld) / 100;
        markRig.position.set(visW * 0.06, (0.5 - (bandTop + band / 2) / height) * visH, 0);
      } else {
        baseScale = Math.min(visH * 0.5, visW * 0.29) / 100;
        markRig.position.set(visW * 0.27, visH * 0.0, 0);
      }
      mark.scale.setScalar(baseScale);
      halo.scale.setScalar(baseScale * 100 * 2.6);

      auroraUniforms.uRes.value.set(width, height);
      auroraUniforms.uCompact.value = compact ? 1 : 0;
      particleUniforms.uPixelRatio.value = ratio;
    };
    layout();
    document.fonts?.ready.then(() => {
      layout();
      if (!running) render();
    });

    /* Input ----------------------------------------------------------------- */
    const pointer = new THREE.Vector2(0, 0);
    const pointerSmooth = new THREE.Vector2(0, 0);
    const onPointerMove = (e: PointerEvent) => {
      pointer.set((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
    };
    if (!reduceMotion) window.addEventListener("pointermove", onPointerMove, { passive: true });

    /* Loop ------------------------------------------------------------------ */
    let last = performance.now();
    let elapsed = reduceMotion ? 6 : 0;
    let running = false;
    let firstFrame = true;

    const render = () => {
      const now = performance.now();
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!reduceMotion) elapsed += delta;

      const scroll = THREE.MathUtils.clamp(window.scrollY / Math.max(height, 1), 0, 1);
      pointerSmooth.lerp(pointer, 0.05);

      auroraUniforms.uTime.value = elapsed + 20;
      auroraUniforms.uMouse.value.copy(pointerSmooth);
      auroraUniforms.uScroll.value = scroll;
      haloUniforms.uTime.value = elapsed;
      particleUniforms.uTime.value = elapsed;

      const intro = reduceMotion ? 1 : easeOutExpo(Math.min(elapsed / 2.4, 1));
      markSpin.rotation.y = (1 - intro) * -1.4 + Math.sin(elapsed * 0.35) * 0.22 + pointerSmooth.x * 0.38 + scroll * 1.1;
      markSpin.rotation.x = -pointerSmooth.y * 0.22 + Math.sin(elapsed * 0.5) * 0.04;
      markSpin.rotation.z = Math.sin(elapsed * 0.27) * 0.03;
      markSpin.position.y = Math.sin(elapsed * 0.8) * 0.06 + scroll * 1.4;
      markSpin.scale.setScalar(0.82 + 0.18 * intro - scroll * 0.12);
      haloUniforms.uIntensity.value = 0.55 * intro * (1 - scroll * 0.6);

      particles.rotation.y = pointerSmooth.x * 0.08;
      particles.rotation.x = -pointerSmooth.y * 0.05;
      particles.position.y = scroll * 1.2;

      renderer.clear();
      renderer.render(bgScene, bgCamera);
      renderer.clearDepth();
      renderer.render(scene, camera);

      if (firstFrame) {
        firstFrame = false;
        host.dataset.ready = "true";
      }
    };

    const start = () => {
      if (running || reduceMotion) return;
      running = true;
      last = performance.now();
      renderer.setAnimationLoop(render);
    };
    const stop = () => {
      running = false;
      renderer.setAnimationLoop(null);
    };

    // Only animate while the hero is on screen and the tab is visible.
    let inView = true;
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView && !document.hidden) start();
      else stop();
    });
    io.observe(host);

    const onVisibility = () => {
      if (document.hidden) stop();
      else if (inView) start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const ro = new ResizeObserver(() => {
      layout();
      if (!running) render();
    });
    ro.observe(host);

    render();
    start();

    /* Cleanup --------------------------------------------------------------- */
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointerMove);
      bgGeometry.dispose();
      bgMaterial.dispose();
      markGeometry.dispose();
      faceMaterial.dispose();
      wallMaterial.dispose();
      haloGeometry.dispose();
      (halo.material as THREE.Material).dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      envTexture.dispose();
      pmrem.dispose();
      room.traverse((obj) => {
        const m = obj as THREE.Mesh;
        m.geometry?.dispose?.();
        const mats = Array.isArray(m.material) ? m.material : m.material ? [m.material] : [];
        mats.forEach((mat) => mat.dispose());
      });
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
      delete host.dataset.ready;
    };
  }, []);

  return <div ref={hostRef} className={className} aria-hidden />;
}
