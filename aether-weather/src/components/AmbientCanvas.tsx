import { useEffect, useRef } from "react";
import { useAppStore } from "@/store/appStore";

type ParticleType =
  | "rain"
  | "snow"
  | "dust"
  | "star"
  | "fog";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  twinkle?: number;
}

function particleType(themeKey: string): ParticleType {
  if (themeKey === "rain" || themeKey === "thunder") return "rain";
  if (themeKey === "snow") return "snow";
  if (themeKey === "clear_night") return "star";
  if (themeKey === "fog") return "fog";
  return "dust";
}

function particleCount(type: ParticleType): number {
  switch (type) {
    case "rain":
      return 280;
    case "snow":
      return 160;
    case "star":
      return 120;
    case "fog":
      return 24;
    default:
      return 60;
  }
}

function createParticle(type: ParticleType, width: number, height: number): Particle {
  const base: Particle = {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: 0,
    vy: 0,
    size: 1,
    alpha: Math.random() * 0.5 + 0.2,
  };

  switch (type) {
    case "rain":
      base.vy = Math.random() * 12 + 14;
      base.vx = Math.random() * 1 - 0.5;
      base.size = Math.random() * 1.5 + 1;
      base.alpha = 0.3;
      break;
    case "snow":
      base.vy = Math.random() * 1 + 0.5;
      base.vx = Math.random() * 1 - 0.5;
      base.size = Math.random() * 2 + 1.5;
      break;
    case "star":
      base.alpha = Math.random() * 0.8 + 0.2;
      base.size = Math.random() * 1.5 + 0.5;
      base.twinkle = Math.random() * Math.PI * 2;
      break;
    case "fog":
      base.vx = Math.random() * 0.3 - 0.15;
      base.vy = Math.random() * 0.2 - 0.1;
      base.size = Math.random() * 80 + 60;
      base.alpha = 0.04;
      break;
    default:
      base.vx = Math.random() * 0.4 - 0.2;
      base.vy = Math.random() * -0.4 - 0.1;
      base.size = Math.random() * 2 + 1;
      break;
  }

  return base;
}

function updateParticle(
  particle: Particle,
  type: ParticleType,
  width: number,
  height: number,
) {
  particle.x += particle.vx;
  particle.y += particle.vy;

  if (type === "rain") {
    if (particle.y > height) {
      particle.y = -20;
      particle.x = Math.random() * width;
    }
  } else if (type === "snow") {
    particle.x += Math.sin(particle.y / 60) * 0.3;
    if (particle.y > height) {
      particle.y = -10;
      particle.x = Math.random() * width;
    }
  } else if (type === "dust") {
    if (particle.y < -10) {
      particle.y = height + 10;
      particle.x = Math.random() * width;
    }
  } else if (type === "fog") {
    if (particle.x < -particle.size) particle.x = width + particle.size;
    if (particle.x > width + particle.size) particle.x = -particle.size;
    if (particle.y < -particle.size) particle.y = height + particle.size;
    if (particle.y > height + particle.size) particle.y = -particle.size;
  }

  if (particle.x < -10) particle.x = width + 10;
  if (particle.x > width + 10) particle.x = -10;
}

function drawParticle(
  ctx: CanvasRenderingContext2D,
  particle: Particle,
  type: ParticleType,
  time: number,
) {
  if (type === "rain") {
    ctx.strokeStyle = `rgba(200, 220, 255, ${particle.alpha})`;
    ctx.lineWidth = particle.size;
    ctx.beginPath();
    ctx.moveTo(particle.x, particle.y);
    ctx.lineTo(particle.x + particle.vx * 0.5, particle.y - particle.vy * 0.6);
    ctx.stroke();
  } else if (type === "star") {
    const twinkle = Math.sin(time * 0.002 + (particle.twinkle || 0)) * 0.3 + 0.7;
    ctx.fillStyle = `rgba(255, 255, 255, ${particle.alpha * twinkle})`;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const color =
      type === "snow"
        ? `255, 255, 255`
        : type === "fog"
          ? `220, 230, 240`
          : `204, 255, 0`;
    ctx.fillStyle = `rgba(${color}, ${particle.alpha})`;
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

export default function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeKey = useAppStore((state) => state.themeKey);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    const type = particleType(themeKey);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = Array.from({ length: particleCount(type) }, () =>
        createParticle(type, width, height),
      );
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((particle) => {
        updateParticle(particle, type, width, height);
        drawParticle(ctx, particle, type, time);
      });
      animationId = requestAnimationFrame(draw);
    };

    resize();
    animationId = requestAnimationFrame(draw);

    window.addEventListener("resize", resize);

    const handleVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationId);
      } else {
        animationId = requestAnimationFrame(draw);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [themeKey]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-[1] pointer-events-none"
      aria-hidden="true"
    />
  );
}
