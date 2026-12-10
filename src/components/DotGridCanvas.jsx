"use client";

import React, { useEffect, useRef } from "react";

const CONFIG = {
  spacing: 18,
  baseRadius: 1.25,
  maxRadius: 2.1,
  mouseRadius: 145,
  repelStrength: 38,
  spring: 0.08,
  damping: 0.78,
  baseColor: [209, 213, 219], // #d1d5db
  activeColor: [107, 114, 128], // #6b7280
  shockwaveSpeed: 10,
  shockwaveMaxRadius: 340,
  shockwaveStrength: 28,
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
    let rafId = 0;

    const pointer = {
      x: -9999,
      y: -9999,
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

    function handleMouseMove(e) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    }

    function handleMouseLeave() {
      pointer.active = false;
    }

    function handleTouchMove(e) {
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        pointer.x = e.touches[0].clientX - rect.left;
        pointer.y = e.touches[0].clientY - rect.top;
        pointer.active = true;
      }
    }

    function handleTouchEnd() {
      pointer.active = false;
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

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        let targetX = dot.ox;
        let targetY = dot.oy;

        if (pointer.active) {
          const dx = dot.ox - pointer.x;
          const dy = dot.oy - pointer.y;
          const distSq = dx * dx + dy * dy;
          const maxR = CONFIG.mouseRadius;

          if (distSq < maxR * maxR && distSq > 0.001) {
            const dist = Math.sqrt(distSq);
            const force =
              Math.pow(1 - dist / maxR, 1.8) * CONFIG.repelStrength;
            targetX += (dx / dist) * force;
            targetY += (dy / dist) * force;
          }
        }

        for (let j = 0; j < shockwaves.length; j++) {
          const sw = shockwaves[j];
          const dx = dot.ox - sw.x;
          const dy = dot.oy - sw.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const band = 42;
          const diff = Math.abs(dist - sw.radius);

          if (diff < band && dist > 0.001) {
            const waveForce =
              (1 - diff / band) * CONFIG.shockwaveStrength * sw.alpha;
            targetX += (dx / dist) * waveForce;
            targetY += (dy / dist) * waveForce;
          }
        }

        dot.vx = (dot.vx + (targetX - dot.x) * CONFIG.spring) * CONFIG.damping;
        dot.vy = (dot.vy + (targetY - dot.y) * CONFIG.spring) * CONFIG.damping;
        dot.x += dot.vx;
        dot.y += dot.vy;

        const dispX = dot.x - dot.ox;
        const dispY = dot.y - dot.oy;
        const disp = Math.sqrt(dispX * dispX + dispY * dispY);
        const t = Math.min(disp / CONFIG.repelStrength, 1);

        const radius =
          CONFIG.baseRadius + (CONFIG.maxRadius - CONFIG.baseRadius) * t;
        const r = Math.round(rBase + rDiff * t);
        const g = Math.round(gBase + gDiff * t);
        const b = Math.round(bBase + bDiff * t);

        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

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
