"use client";

import { useEffect, useRef, useState } from "react";
import { SITES } from "@/lib/sites";

/**
 * Anello 3D degli 8 siti: ogni scheda è l'immagine vera del sito (la stessa delle anteprime social).
 * Si muove da solo, segue il mouse e lo scorrimento, si trascina col dito o col mouse.
 * Un clic su una scheda porta allo slider di quel sito. Senza WebGL o con movimento ridotto resta un'immagine ferma.
 */
const N = SITES.length;
const CARD_W = 1.9;
const CARD_H = CARD_W * (630 / 1200);
const R = 3.0;

export default function Ring3D() {
  const box = useRef<HTMLDivElement>(null);
  const [fail, setFail] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let stop = () => {};
    let dead = false;

    (async () => {
      let THREE: typeof import("three");
      try {
        THREE = await import("three");
      } catch {
        setFail(true);
        return;
      }
      if (dead) return;

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        setFail(true);
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      const canvas = renderer.domElement;
      canvas.setAttribute("aria-hidden", "true");
      canvas.className = "r3-canvas";
      el.appendChild(canvas);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
      scene.add(new THREE.AmbientLight(0xffffff, 1.35));
      const key = new THREE.DirectionalLight(0xffffff, 1.6);
      key.position.set(3, 5, 7);
      scene.add(key);

      const ring = new THREE.Group();
      scene.add(ring);

      const loader = new THREE.TextureLoader();
      const side = new THREE.MeshStandardMaterial({ color: 0x241f78, roughness: 0.6, metalness: 0.1 });
            const geo = new THREE.BoxGeometry(CARD_W, CARD_H, 0.07);
      const cards: import("three").Mesh[] = [];
      const aniso = renderer.capabilities.getMaxAnisotropy();

      SITES.forEach((s, i) => {
        const tex = loader.load(`/og/${s.key}.png`, () => { if (reduced) draw(); });
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = aniso;
        const front = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55, metalness: 0 });
        const m = new THREE.Mesh(geo, [side, side, side, side, front, front]);
        const a = (i / N) * Math.PI * 2;
        m.position.set(Math.sin(a) * R, 0, Math.cos(a) * R);
        m.rotation.y = a;
        m.userData = { key: s.key, base: m.position.clone(), a, lift: 0 };
        ring.add(m);
        cards.push(m);
      });

      const ray = new THREE.Raycaster();
      const ptr = new THREE.Vector2(9, 9);
      let w = 1, h = 1, wide = true;

      function size() {
        const r = el!.getBoundingClientRect();
        w = Math.max(1, r.width); h = Math.max(1, r.height);
        renderer.setSize(w, h, false);
        canvas.style.width = "100%"; canvas.style.height = "100%";
        camera.aspect = w / h;
        wide = w / h > 1.05;
        // schermo stretto: anello più piccolo e centrato; largo: spostato a destra, lontano dal testo
        const fit = wide ? 10.6 : 10.4 / Math.min(1, camera.aspect * 1.25);
        camera.position.set(0, wide ? 2.9 : 3.6, fit);
        camera.lookAt(0, wide ? 0.05 : 0, 0);
        ring.position.x = wide ? 0.7 : 0;
        camera.updateProjectionMatrix();
        if (reduced) draw();
      }

      // stato del movimento
      let rot = 0.35, vel = reduced ? 0 : 0.0042; // radianti per frame a 60 fps
      let tiltX = 0.1, tiltY = 0, tx = 0.1, ty = 0;
      let drag = false, moved = 0, lastX = 0, downX = 0, downY = 0;
      let hover: import("three").Mesh | null = null;
      let visible = true, lastScroll = window.scrollY, raf = 0, last = performance.now();

      function pick() {
        ray.setFromCamera(ptr, camera);
        const hit = ray.intersectObjects(cards, false)[0];
        // solo le schede rivolte verso la camera
        const m = hit ? (hit.object as import("three").Mesh) : null;
        if (m) {
          const wp = new THREE.Vector3(); m.getWorldPosition(wp);
          if (wp.z < ring.position.z - 0.2) return null;
        }
        return m;
      }

      function onMove(e: PointerEvent) {
        const r = canvas.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
        const ny = -(((e.clientY - r.top) / r.height) * 2 - 1);
        ptr.set(nx, ny);
        ty = nx * 0.16; tx = 0.1 - ny * 0.1;
        if (drag) {
          const dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx);
          rot += dx * 0.0085; vel = dx * 0.0085;
        }
        if (reduced) draw();
      }
      function onDown(e: PointerEvent) {
        drag = true; moved = 0; lastX = downX = e.clientX; downY = e.clientY;
        canvas.setPointerCapture(e.pointerId);
        canvas.style.cursor = "grabbing";
      }
      function onUp(e: PointerEvent) {
        drag = false; canvas.style.cursor = hover ? "pointer" : "grab";
        const click = moved < 6 && Math.hypot(e.clientX - downX, e.clientY - downY) < 8;
        if (click) {
          const r = canvas.getBoundingClientRect();
          ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
          const m = pick();
          if (m) {
            window.dispatchEvent(new CustomEvent("pp:site", { detail: m.userData.key }));
            document.getElementById("siti")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
          }
        }
        if (!reduced && Math.abs(vel) < 0.002) vel = 0.0042;
      }
      function onLeave() { ptr.set(9, 9); tx = 0.1; ty = 0; }
      function onScroll() {
        const y = window.scrollY; const d = y - lastScroll; lastScroll = y;
        if (!reduced) vel += Math.max(-0.05, Math.min(0.05, d * 0.0009));
      }

      canvas.style.cursor = "grab";
      canvas.style.touchAction = "pan-y";
      canvas.addEventListener("pointermove", onMove);
      canvas.addEventListener("pointerdown", onDown);
      canvas.addEventListener("pointerup", onUp);
      canvas.addEventListener("pointercancel", onUp);
      canvas.addEventListener("pointerleave", onLeave);
      window.addEventListener("scroll", onScroll, { passive: true });

      function draw() { renderer.render(scene, camera); }

      function frame(now: number) {
        raf = requestAnimationFrame(frame);
        if (!visible || document.hidden) { last = now; return; }
        const k = Math.min(3, (now - last) / 16.667); last = now;
        if (!drag) {
          const rest = 0.0042;
          vel += (rest - vel) * Math.min(1, 0.04 * k);
          rot += vel * k;
        }
        tiltX += (tx - tiltX) * Math.min(1, 0.12 * k);
        tiltY += (ty - tiltY) * Math.min(1, 0.12 * k);
        ring.rotation.set(tiltX, rot + tiltY, 0);

        const m = drag ? null : pick();
        if (m !== hover) { hover = m; canvas.style.cursor = m ? "pointer" : "grab"; }
        for (const c of cards) {
          const on = c === hover;
          const u = c.userData as { lift: number; base: import("three").Vector3; a: number };
          u.lift += ((on ? 1 : 0) - u.lift) * Math.min(1, 0.22 * k);
          const s = 1 + u.lift * 0.12;
          c.scale.set(s, s, s);
          c.position.set(u.base.x * (1 + u.lift * 0.1), u.lift * 0.08, u.base.z * (1 + u.lift * 0.1));
        }
        draw();
      }

      const ro = new ResizeObserver(size);
      ro.observe(el);
      size();
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
      io.observe(el);

      if (reduced) draw();
      else raf = requestAnimationFrame(frame);

      stop = () => {
        cancelAnimationFrame(raf);
        ro.disconnect(); io.disconnect();
        window.removeEventListener("scroll", onScroll);
        canvas.removeEventListener("pointermove", onMove);
        canvas.removeEventListener("pointerdown", onDown);
        canvas.removeEventListener("pointerup", onUp);
        canvas.removeEventListener("pointercancel", onUp);
        canvas.removeEventListener("pointerleave", onLeave);
        cards.forEach((c) => { const mats = c.material as import("three").MeshStandardMaterial[]; mats[4].map?.dispose(); mats[4].dispose(); });
        geo.dispose(); side.dispose(); renderer.dispose();
        canvas.remove();
      };
    })();

    return () => { dead = true; stop(); };
  }, []);

  return (
    <div className="r3" ref={box} role="img" aria-label="Gli 8 siti che puoi promuovere, in un anello che gira: clicca una scheda per vederla">
      {fail && (
        <div className="r3-fallback" aria-hidden="true">
          {SITES.slice(0, 4).map((s) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={s.key} src={`/og/${s.key}.png`} alt="" width={600} height={315} loading="lazy" />
          ))}
        </div>
      )}
    </div>
  );
}
