import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

function makeNodeMaterial(accent = false) {
  return new THREE.MeshBasicMaterial({
    color: accent ? 0x8ea9ff : 0x17191e,
    toneMapped: false,
  });
}

function buildShards(group, radius, detail) {
  const ico = new THREE.IcosahedronGeometry(radius, detail);
  const position = ico.attributes.position;
  const shards = [];

  const shardMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x1a1c21,
    metalness: 0.92,
    roughness: 0.17,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.55,
    flatShading: true,
    side: THREE.DoubleSide,
    iridescence: 0.18,
    iridescenceIOR: 1.35,
  });

  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const center = new THREE.Vector3();
  const normal = new THREE.Vector3();
  const edgeA = new THREE.Vector3();
  const edgeB = new THREE.Vector3();

  for (let i = 0; i < position.count; i += 3) {
    a.fromBufferAttribute(position, i);
    b.fromBufferAttribute(position, i + 1);
    c.fromBufferAttribute(position, i + 2);

    center.copy(a).add(b).add(c).divideScalar(3);
    edgeA.subVectors(b, a);
    edgeB.subVectors(c, a);
    normal.crossVectors(edgeA, edgeB).normalize();
    if (normal.dot(center) < 0) normal.negate();

    const gap = 0.945;
    const thickness = 0.026;
    const front = [a, b, c].map((v) =>
      v.clone().sub(center).multiplyScalar(gap),
    );
    const back = front.map((v) => v.clone().addScaledVector(normal, -thickness));
    const vertices = [];

    const push = (p, q, r) => {
      vertices.push(p.x, p.y, p.z, q.x, q.y, q.z, r.x, r.y, r.z);
    };

    push(front[0], front[1], front[2]);
    push(back[2], back[1], back[0]);
    for (let edge = 0; edge < 3; edge += 1) {
      const next = (edge + 1) % 3;
      push(front[edge], back[edge], back[next]);
      push(front[edge], back[next], front[next]);
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(vertices, 3),
    );
    geometry.computeVertexNormals();

    const mesh = new THREE.Mesh(geometry, shardMaterial);
    mesh.position.copy(center);
    mesh.userData.home = center.clone();
    mesh.userData.dir = center.clone().normalize();
    mesh.userData.seed = Math.random() * Math.PI * 2;
    mesh.userData.delay =
      0.08 + clamp01((center.y + radius) / (radius * 2)) * 0.38 +
      Math.random() * 0.2;
    mesh.userData.spin = new THREE.Euler(
      (Math.random() - 0.5) * 1.1,
      (Math.random() - 0.5) * 1.1,
      (Math.random() - 0.5) * 1.1,
    );
    mesh.scale.setScalar(0.001);
    group.add(mesh);
    shards.push(mesh);
  }

  ico.dispose();
  return { shards, shardMaterial };
}

function buildRings(group) {
  const rings = [];
  const ringMaterial = new THREE.MeshBasicMaterial({
    color: 0x17191e,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
  });
  const nodeMaterial = makeNodeMaterial(false);
  const accentMaterial = makeNodeMaterial(true);

  const settings = [
    { radius: 1.62, tiltX: 0.36, tiltY: 0.16, tiltZ: 0.1, nodes: 3 },
    { radius: 1.9, tiltX: -0.92, tiltY: 0.58, tiltZ: -0.22, nodes: 2 },
    { radius: 2.24, tiltX: 1.22, tiltY: -0.34, tiltZ: 0.36, nodes: 3 },
  ];

  settings.forEach((setup, ringIndex) => {
    const ring = new THREE.Group();
    ring.rotation.set(setup.tiltX, setup.tiltY, setup.tiltZ);

    const torus = new THREE.Mesh(
      new THREE.TorusGeometry(setup.radius, 0.0036, 4, 220),
      ringMaterial,
    );
    torus.rotation.x = Math.PI / 2;
    ring.add(torus);

    for (let i = 0; i < setup.nodes; i += 1) {
      const angle =
        (i / setup.nodes) * Math.PI * 2 + ringIndex * 1.37 + 0.45;
      const radius = setup.radius;
      const node = new THREE.Mesh(
        new THREE.SphereGeometry(i === 0 ? 0.036 : 0.022, 14, 14),
        i === 0 && ringIndex !== 1 ? accentMaterial : nodeMaterial,
      );
      node.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
      ring.add(node);
    }

    ring.userData.speed = 0.055 + ringIndex * 0.028;
    ring.userData.direction = ringIndex % 2 === 0 ? 1 : -1;
    ring.userData.baseTilt = new THREE.Vector3(
      setup.tiltX,
      setup.tiltY,
      setup.tiltZ,
    );
    group.add(ring);
    rings.push(ring);
  });

  return { rings, ringMaterial, nodeMaterial, accentMaterial };
}

export default function SignalCore({ onReady, onFail }) {
  const hostRef = useRef(null);
  const readyRef = useRef(onReady);
  const failRef = useRef(onFail);
  readyRef.current = onReady;
  failRef.current = onFail;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      failRef.current?.();
      return undefined;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      failRef.current?.();
      return undefined;
    }

    const isSmall = window.innerWidth < 720;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 1.5 : 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.className = "signal-core-canvas";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
    camera.position.set(0, 0.05, 6.5);

    const stage = new THREE.Group();
    scene.add(stage);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = new RoomEnvironment();
    const envTarget = pmrem.fromScene(environment, 0.035);
    scene.environment = envTarget.texture;
    environment.dispose?.();
    pmrem.dispose();

    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(4.5, 5.5, 6);
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x9fb6ff, 2.2);
    rim.position.set(-5, -2, -4);
    scene.add(rim);

    const innerLight = new THREE.PointLight(0x7f9dff, 3.2, 5, 2);
    stage.add(innerLight);

    const coreGroup = new THREE.Group();
    stage.add(coreGroup);

    const detail = isSmall ? 0 : 1;
    const { shards, shardMaterial } = buildShards(coreGroup, 1.17, detail);

    const innerCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.56, 1),
      new THREE.MeshBasicMaterial({
        color: 0x8faaff,
        toneMapped: false,
      }),
    );
    coreGroup.add(innerCore);

    const innerGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.86, 24, 24),
      new THREE.MeshBasicMaterial({
        color: 0x6f8fff,
        transparent: true,
        opacity: 0.16,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    coreGroup.add(innerGlow);

    const { rings, ringMaterial, nodeMaterial, accentMaterial } =
      buildRings(stage);

    const halo = new THREE.Mesh(
      new THREE.RingGeometry(1.35, 1.354, 180),
      new THREE.MeshBasicMaterial({
        color: 0x17191e,
        transparent: true,
        opacity: 0.12,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = -1.62;
    stage.add(halo);

    let width = host.clientWidth || 480;
    let height = host.clientHeight || 480;

    const resize = () => {
      width = host.clientWidth || width;
      height = host.clientHeight || height;
      if (!width || !height) return;
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, isSmall ? 1.5 : 2),
      );
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    const pointer = { x: 0, y: 0 };
    const smoothPointer = { x: 0, y: 0 };
    let scrollProgress = 0;
    let smoothScroll = 0;
    let visible = true;
    let hasRendered = false;

    const onPointerMove = (event) => {
      const rect = host.getBoundingClientRect();
      if (rect.width && rect.height) {
        pointer.x = (event.clientX - rect.left) / rect.width - 0.5;
        pointer.y = (event.clientY - rect.top) / rect.height - 0.5;
      }
    };
    const onPointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };
    const onScroll = () => {
      scrollProgress = clamp01(window.scrollY / Math.max(1, window.innerHeight));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const visibility = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.01 },
    );
    visibility.observe(host);

    const timer = new THREE.Timer();
    timer.connect(document);
    let frame = 0;
    let lastPaint = 0;

    const render = (time = 0) => {
      frame = requestAnimationFrame(render);
      if (!visible) return;
      if (isSmall && time - lastPaint < 1000 / 30) return;
      lastPaint = time;

      timer.update();
      const dt = Math.min(timer.getDelta(), 0.05);
      const elapsed = timer.getElapsed();
      smoothPointer.x += (pointer.x - smoothPointer.x) * 0.055;
      smoothPointer.y += (pointer.y - smoothPointer.y) * 0.055;
      smoothScroll += (scrollProgress - smoothScroll) * 0.06;

      const assembly = clamp01((elapsed - 0.12) / 1.55);

      shards.forEach((shard) => {
        const { home, dir, seed, delay, spin } = shard.userData;
        const localAssembly = easeOutCubic(
          clamp01((assembly - delay * 0.32) / (1 - delay * 0.32)),
        );
        const breathe =
          Math.sin(elapsed * 0.7 + seed) * 0.014 + smoothScroll * 0.2;
        shard.position
          .copy(home)
          .addScaledVector(dir, breathe + (1 - localAssembly) * 2.1);
        shard.rotation.set(
          spin.x * (1 - localAssembly) + Math.sin(elapsed * 0.24 + seed) * 0.02,
          spin.y * (1 - localAssembly) + elapsed * 0.018,
          spin.z * (1 - localAssembly),
        );
        shard.scale.setScalar(
          (0.985 + Math.sin(elapsed * 0.9 + seed) * 0.008) * localAssembly,
        );
      });

      coreGroup.rotation.y = elapsed * 0.06 + smoothPointer.x * 0.28;
      coreGroup.rotation.x = smoothPointer.y * 0.2;
      coreGroup.rotation.z = Math.sin(elapsed * 0.3) * 0.035;

      stage.rotation.x =
        smoothPointer.y * 0.18 + Math.sin(elapsed * 0.4) * 0.012;
      stage.rotation.y =
        smoothPointer.x * 0.34 + Math.sin(elapsed * 0.3) * 0.02;
      stage.position.y =
        Math.sin(elapsed * 0.75) * 0.055 - smoothScroll * 0.16;
      stage.position.x = smoothPointer.x * 0.09;

      rings.forEach((ring, index) => {
        ring.rotation.y += dt * ring.userData.speed * ring.userData.direction;
        ring.rotation.x =
          ring.userData.baseTilt.x +
          Math.sin(elapsed * 0.22 + index) * 0.04 +
          smoothScroll * 0.2 * (index % 2 === 0 ? 1 : -1);
        ring.rotation.z =
          ring.userData.baseTilt.z +
          Math.cos(elapsed * 0.19 + index) * 0.025;
      });

      innerGlow.scale.setScalar(1 + Math.sin(elapsed * 1.1) * 0.05);
      innerLight.intensity = 2.7 + Math.sin(elapsed * 1.4) * 0.45;
      halo.material.opacity =
        0.09 + Math.sin(elapsed * 0.8) * 0.012 + smoothScroll * 0.05;

      camera.position.z = 6.5 + smoothScroll * 0.5;
      camera.position.x = smoothPointer.x * 0.12;
      camera.position.y = -smoothPointer.y * 0.1;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);

      if (!hasRendered) {
        hasRendered = true;
        readyRef.current?.();
      }
    };
    render();

    const onContextLost = (event) => {
      event.preventDefault();
      cancelAnimationFrame(frame);
      failRef.current?.();
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    return () => {
      cancelAnimationFrame(frame);
      timer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      visibility.disconnect();
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);

      shards.forEach((shard) => shard.geometry.dispose());
      shardMaterial.dispose();
      innerCore.geometry.dispose();
      innerCore.material.dispose();
      innerGlow.geometry.dispose();
      innerGlow.material.dispose();
      rings.forEach((ring) => {
        ring.children.forEach((child) => {
          child.geometry?.dispose();
        });
      });
      ringMaterial.dispose();
      nodeMaterial.dispose();
      accentMaterial.dispose();
      halo.geometry.dispose();
      halo.material.dispose();
      envTarget.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className="signal-core-host" />;
}
