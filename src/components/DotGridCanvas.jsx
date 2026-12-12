"use client";

import React, { useEffect, useRef } from "react";

const CONFIG = {
  spacing: 12,
  baseRadius: 0.85,
  maxRadius: 1.15,
  mouseRadius: 210,
  repelStrength: 62,
  wakeStrength: 0.35,
  maxWakeImpulse: 18,
  spring: 0.11,
  damping: 0.87,
  baseColor: [198, 204, 212], // #c6ccd4
  activeColor: [92, 100, 114], // #5c6472
  shockwaveSpeed: 11,
  shockwaveMaxRadius: 420,
  shockwaveStrength: 42,
};

export default function DotGridCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots = [];
    let shockwaves = [];
    const activeDots = [];
    let rafId = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      active: false,
    };

    function buildGrid() {
      const parent = canvas.parentElement;
      const rect = parent
        ? parent.getBoundingClientRect()
        : { width: window.innerWidth, height: window.innerHeight };

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(rect.width || window.innerWidth));
      height = Math.max(1, Math.round(rect.height || window.innerHeight));

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const cols = Math.ceil(width / CONFIG.spacing) + 1;
      const rows = Math.ceil(height / CONFIG.spacing) + 1;
      const offsetX = (width - (cols - 1) * CONFIG.spacing) / 2;
      const offsetY = (height - (rows - 1) * CONFIG.spacing) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const ox = offsetX + c * CONFIG.spacing;
          const oy = offsetY + r * CONFIG.spacing;
          dots.push({
            ox,
            oy,
            x: ox,
            y: oy,
            vx: 0,
            vy: 0,
          });
        }
      }
    }

    function updatePointer(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const nx = clientX - rect.left;
      const ny = clientY - rect.top;
      if (pointer.active) {
        pointer.vx = Math.max(-50, Math.min(50, pointer.vx + (nx - pointer.x)));
        pointer.vy = Math.max(-50, Math.min(50, pointer.vy + (ny - pointer.y)));
      } else {
        pointer.vx = 0;
        pointer.vy = 0;
      }
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;
    }

    function handleMouseMove(e) {
      updatePointer(e.clientX, e.clientY);
    }

    function handleMouseLeave() {
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
    }

    function handleTouchMove(e) {
      if (e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    }

    function handleTouchEnd() {
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
    }

    function handleMouseDown(e) {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        shockwaves.push({
          x,
          y,
          radius: 0,
          alpha: 1,
        });
      }
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.radius += CONFIG.shockwaveSpeed;
        sw.alpha = 1 - sw.radius / CONFIG.shockwaveMaxRadius;
        if (sw.radius >= CONFIG.shockwaveMaxRadius) {
          shockwaves.splice(i, 1);
        }
      }

      const rBase = CONFIG.baseColor[0];
      const gBase = CONFIG.baseColor[1];
      const bBase = CONFIG.baseColor[2];
      const rDiff = CONFIG.activeColor[0] - rBase;
      const gDiff = CONFIG.activeColor[1] - gBase;
      const bDiff = CONFIG.activeColor[2] - bBase;
      const twoPi = Math.PI * 2;
      const maxR = CONFIG.mouseRadius;
      const maxRSq = maxR * maxR;
      const band = 54;
      const hasShockwaves = shockwaves.length > 0;
      const hasPointerVelocity =
        pointer.active &&
        (Math.abs(pointer.vx) > 0.1 || Math.abs(pointer.vy) > 0.1);
      const wakeX = hasPointerVelocity
        ? Math.max(
            -CONFIG.maxWakeImpulse,
            Math.min(CONFIG.maxWakeImpulse, pointer.vx * CONFIG.wakeStrength)
          ) * 0.25
        : 0;
      const wakeY = hasPointerVelocity
        ? Math.max(
            -CONFIG.maxWakeImpulse,
            Math.min(CONFIG.maxWakeImpulse, pointer.vy * CONFIG.wakeStrength)
          ) * 0.25
        : 0;

      activeDots.length = 0;
      ctx.fillStyle = `rgb(${rBase},${gBase},${bBase})`;
      ctx.beginPath();

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        let targetX = dot.ox;
        let targetY = dot.oy;

        if (pointer.active) {
          const dx = dot.ox - pointer.x;
          const dy = dot.oy - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxRSq && distSq > 0.001) {
            const dist = Math.sqrt(distSq);
            const falloff = Math.pow(1 - dist / maxR, 1.45);
            const force = falloff * CONFIG.repelStrength;
            targetX += (dx / dist) * force;
            targetY += (dy / dist) * force;

            if (hasPointerVelocity) {
              dot.vx += wakeX * falloff;
              dot.vy += wakeY * falloff;
            }
          }
        }

        if (hasShockwaves) {
          for (let j = 0; j < shockwaves.length; j++) {
            const sw = shockwaves[j];
            const dx = dot.ox - sw.x;
            const dy = dot.oy - sw.y;
            const distSq = dx * dx + dy * dy;
            const outer = sw.radius + band;
            const inner = Math.max(0, sw.radius - band);

            if (
              distSq < outer * outer &&
              distSq > inner * inner &&
              distSq > 0.001
            ) {
              const dist = Math.sqrt(distSq);
              const diff = Math.abs(dist - sw.radius);
              const waveForce =
                (1 - diff / band) * CONFIG.shockwaveStrength * sw.alpha;
              targetX += (dx / dist) * waveForce;
              targetY += (dy / dist) * waveForce;
            }
          }
        }

        if (
          targetX === dot.ox &&
          targetY === dot.oy &&
          Math.abs(dot.x - dot.ox) < 0.05 &&
          Math.abs(dot.y - dot.oy) < 0.05 &&
          Math.abs(dot.vx) < 0.05 &&
          Math.abs(dot.vy) < 0.05
        ) {
          dot.x = dot.ox;
          dot.y = dot.oy;
          dot.vx = 0;
          dot.vy = 0;
          ctx.moveTo(dot.ox + CONFIG.baseRadius, dot.oy);
          ctx.arc(dot.ox, dot.oy, CONFIG.baseRadius, 0, twoPi);
          continue;
        }

        dot.vx = (dot.vx + (targetX - dot.x) * CONFIG.spring) * CONFIG.damping;
        dot.vy = (dot.vy + (targetY - dot.y) * CONFIG.spring) * CONFIG.damping;
        dot.x += dot.vx;
        dot.y += dot.vy;

        const dispX = dot.x - dot.ox;
        const dispY = dot.y - dot.oy;
        const disp = Math.sqrt(dispX * dispX + dispY * dispY);
        const t = Math.min(disp / (CONFIG.repelStrength * 0.85), 1);

        if (t < 0.02) {
          ctx.moveTo(dot.x + CONFIG.baseRadius, dot.y);
          ctx.arc(dot.x, dot.y, CONFIG.baseRadius, 0, twoPi);
        } else {
          activeDots.push(dot, t);
        }
      }

      ctx.fill();

      for (let i = 0; i < activeDots.length; i += 2) {
        const dot = activeDots[i];
        const t = activeDots[i + 1];
        const radius =
          CONFIG.baseRadius + (CONFIG.maxRadius - CONFIG.baseRadius) * t;
        const r = Math.round(rBase + rDiff * t);
        const g = Math.round(gBase + gDiff * t);
        const b = Math.round(bBase + bDiff * t);

        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, radius, 0, twoPi);
        ctx.fill();
      }

      pointer.vx *= 0.78;
      pointer.vy *= 0.78;

      rafId = requestAnimationFrame(animate);
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("blur", handleMouseLeave);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("resize", buildGrid);

    let resizeObserver = null;
    if (typeof ResizeObserver !== "undefined" && canvas.parentElement) {
      resizeObserver = new ResizeObserver(buildGrid);
      resizeObserver.observe(canvas.parentElement);
    }

    buildGrid();
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("blur", handleMouseLeave);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("resize", buildGrid);
      resizeObserver?.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="dot-grid-canvas"
      className="hero-dot-canvas"
      aria-hidden="true"
    />
  );
}
