"use client";

import { useEffect, useRef } from "react";

/** Meshes that belong to the modelling studio rather than the trophy itself. */
const STUDIO_MATERIAL = /studio|floor|backdrop/i;

/**
 * A slowly turning 3D trophy on a transparent canvas. three.js is loaded only
 * once the trophy nears the screen, and frames are drawn only while it is
 * visible. Reduced motion shows the trophy still, at a three-quarter turn.
 */
export function TrophyModel({ src, label, className = "" }: { src: string; label: string; className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let teardown = () => {};

    const start = async () => {
      const THREE = await import("three");
      const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (disposed) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.domElement.style.display = "block";
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = environment;
      const key = new THREE.DirectionalLight(0xffffff, 1.6);
      key.position.set(2, 4, 3);
      scene.add(key, new THREE.AmbientLight(0xffffff, 0.35));

      const camera = new THREE.PerspectiveCamera(30, 1, 0.01, 100);
      const pivot = new THREE.Group();
      scene.add(pivot);

      const gltf = await new GLTFLoader().loadAsync(src);
      if (disposed) {
        renderer.dispose();
        return;
      }
      const model = gltf.scene;
      model.traverse((object) => {
        const mesh = object as import("three").Mesh;
        if (!mesh.isMesh) return;
        const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        if (materials.some((material) => STUDIO_MATERIAL.test(material.name))) mesh.visible = false;
      });

      // Centre the visible trophy on the pivot and frame it to fill the canvas.
      const bounds = new THREE.Box3();
      model.traverse((object) => {
        const mesh = object as import("three").Mesh;
        if (mesh.isMesh && mesh.visible) bounds.expandByObject(mesh);
      });
      const size = bounds.getSize(new THREE.Vector3());
      const centre = bounds.getCenter(new THREE.Vector3());
      model.position.sub(centre);
      pivot.add(model);
      const radius = size.length() / 2 || 1;
      const distance = radius / Math.sin(THREE.MathUtils.degToRad(camera.fov / 2)) * 1.05;
      camera.position.set(0, radius * 0.25, distance);
      camera.lookAt(0, 0, 0);

      const resize = () => {
        const { width, height } = host.getBoundingClientRect();
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };
      resize();

      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      pivot.rotation.y = -Math.PI / 6;
      let frame = 0;
      let visible = true;
      let last = performance.now();
      const tick = (now: number) => {
        pivot.rotation.y += ((now - last) / 1000) * 0.45;
        last = now;
        renderer.render(scene, camera);
        frame = requestAnimationFrame(tick);
      };
      const play = () => {
        cancelAnimationFrame(frame);
        if (still || !visible || document.hidden) {
          renderer.render(scene, camera);
          return;
        }
        last = performance.now();
        frame = requestAnimationFrame(tick);
      };
      play();

      const sizeObserver = new ResizeObserver(() => {
        resize();
        renderer.render(scene, camera);
      });
      sizeObserver.observe(host);
      const viewObserver = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        play();
      });
      viewObserver.observe(host);
      document.addEventListener("visibilitychange", play);

      teardown = () => {
        cancelAnimationFrame(frame);
        sizeObserver.disconnect();
        viewObserver.disconnect();
        document.removeEventListener("visibilitychange", play);
        model.traverse((object) => {
          const mesh = object as import("three").Mesh;
          if (!mesh.isMesh) return;
          mesh.geometry.dispose();
          (Array.isArray(mesh.material) ? mesh.material : [mesh.material]).forEach((material) => material.dispose());
        });
        environment.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    // Wait until the trophy is close to the screen before loading anything.
    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        nearObserver.disconnect();
        start().catch(() => {});
      },
      { rootMargin: "400px 0px" },
    );
    nearObserver.observe(host);

    return () => {
      disposed = true;
      nearObserver.disconnect();
      teardown();
    };
  }, [src]);

  return <div ref={hostRef} role="img" aria-label={label} className={className} />;
}
