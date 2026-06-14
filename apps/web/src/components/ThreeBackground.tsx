'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Seeded deterministic pseudo-random number generator (LCG) — no Math.random()
function makeRng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0x7fffffff;
    return (s / 0x7fffffff) * 2 - 1; // range [-1, 1]
  };
}

export default function ThreeBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const rng = makeRng(9127);

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 28;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Gold particle constellation
    const PARTICLE_COUNT = 200;
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const velocities: THREE.Vector3[] = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const x = rng() * 26;
      const y = rng() * 16;
      const z = rng() * 10;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      velocities.push(new THREE.Vector3(rng() * 0.007, rng() * 0.005, 0));
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions.slice(), 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0xc9a96e,
      size: 0.2,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Connection lines between close particles
    const MAX_DIST = 7.5;
    const linePoints: number[] = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      for (let j = i + 1; j < PARTICLE_COUNT; j++) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        if (Math.sqrt(dx * dx + dy * dy + dz * dz) < MAX_DIST) {
          linePoints.push(
            positions[i * 3],
            positions[i * 3 + 1],
            positions[i * 3 + 2],
            positions[j * 3],
            positions[j * 3 + 1],
            positions[j * 3 + 2]
          );
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(linePoints), 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xc9a96e,
      transparent: true,
      opacity: 0.07,
    });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lines);

    // Central glowing wireframe sphere
    const sphereWireGeo = new THREE.SphereGeometry(2.5, 18, 18);
    const sphereWireMat = new THREE.MeshBasicMaterial({
      color: 0xc9a96e,
      transparent: true,
      opacity: 0.07,
      wireframe: true,
    });
    const sphereWire = new THREE.Mesh(sphereWireGeo, sphereWireMat);
    sphereWire.position.set(6, -1, -2);
    scene.add(sphereWire);

    // Outer ring
    const ringGeo = new THREE.TorusGeometry(4, 0.03, 8, 80);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xc9a96e,
      transparent: true,
      opacity: 0.12,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = 1.2;
    ring.position.set(6, -1, -2);
    scene.add(ring);

    // Mouse tracking
    const mouse = new THREE.Vector2(0, 0);
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove);

    let frameId: number;
    let time = 0;
    const pos = particleGeo.attributes.position.array as Float32Array;

    const animate = () => {
      time += 0.003;
      frameId = requestAnimationFrame(animate);

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        pos[i * 3] += velocities[i].x;
        pos[i * 3 + 1] += velocities[i].y;
        if (Math.abs(pos[i * 3]) > 26) velocities[i].x *= -1;
        if (Math.abs(pos[i * 3 + 1]) > 16) velocities[i].y *= -1;
      }
      particleGeo.attributes.position.needsUpdate = true;

      camera.position.x += (mouse.x * 2.5 - camera.position.x) * 0.025;
      camera.position.y += (mouse.y * 1.5 - camera.position.y) * 0.025;
      camera.lookAt(scene.position);

      sphereWire.rotation.y = time * 0.25;
      sphereWire.rotation.z = time * 0.1;
      ring.rotation.z = time * 0.15;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameId);
      if (container && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      particleGeo.dispose();
      particleMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      sphereWireGeo.dispose();
      sphereWireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 z-0 pointer-events-none" />;
}
