'use client';

import React, { useEffect, useRef } from 'react';

const pColors = ['#00ffe7', '#9b00ff', '#0099ff', '#ff00cc', '#ffffff'];

class Particle {
  x: number = 0;
  y: number = 0;
  vx: number = 0;
  vy: number = 0;
  r: number = 0;
  alpha: number = 0;
  color: string = '';
  life: number = 0;
  age: number = 0;
  nW: number;
  nH: number;

  constructor(nW: number, nH: number) {
    this.nW = nW;
    this.nH = nH;
    this.reset();
  }

  reset() {
    this.x = Math.random() * this.nW;
    this.y = Math.random() * this.nH;
    this.vx = (Math.random() - 0.5) * 0.3;
    this.vy = (Math.random() - 0.5) * 0.3;
    this.r = Math.random() * 1.2 + 0.2;
    this.alpha = Math.random() * 0.5 + 0.1;
    this.color = pColors[Math.floor(Math.random() * pColors.length)];
    this.life = Math.random() * 300 + 100;
    this.age = 0;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.age++;
    if (this.age > this.life || this.x < 0 || this.x > this.nW || this.y < 0 || this.y > this.nH) {
      this.reset();
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.alpha * (1 - this.age / this.life);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

export default function Cosmos() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let nW = (canvas.width = window.innerWidth);
    let nH = (canvas.height = window.innerHeight);

    const handleResize = () => {
      nW = canvas.width = window.innerWidth;
      nH = canvas.height = window.innerHeight;
      particlesRef.current = [];
      for (let i = 0; i < 180; i++) {
        particlesRef.current.push(new Particle(nW, nH));
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const drawNebula = () => {
      ctx.clearRect(0, 0, nW, nH);
      
      const g = ctx.createRadialGradient(nW * 0.25, nH * 0.3, 0, nW * 0.25, nH * 0.3, nW * 0.45);
      g.addColorStop(0, 'rgba(155,0,255,0.04)');
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, nW, nH);

      const g2 = ctx.createRadialGradient(nW * 0.75, nH * 0.65, 0, nW * 0.75, nH * 0.65, nW * 0.4);
      g2.addColorStop(0, 'rgba(0,255,231,0.035)');
      g2.addColorStop(1, 'transparent');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, nW, nH);

      particlesRef.current.forEach((p) => {
        p.update();
        p.draw(ctx);
      });

      requestAnimationFrame(drawNebula);
    };

    drawNebula();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div id="cosmos" className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <canvas ref={canvasRef} id="nebula-canvas" className="absolute inset-0 w-full h-full"></canvas>
      <div className="nebula-glow absolute rounded-full blur-[80px] opacity-[0.12] animate-[nebulaPulse_8s_ease-in-out_infinite] w-[600px] h-[600px] bg-cv top-[-150px] left-[-150px]"></div>
      <div className="nebula-glow absolute rounded-full blur-[80px] opacity-[0.12] animate-[nebulaPulse_8s_ease-in-out_infinite] w-[500px] h-[500px] bg-mg top-[40%] right-[-100px] [animation-delay:3s]"></div>
      <div className="nebula-glow absolute rounded-full blur-[80px] opacity-[0.12] animate-[nebulaPulse_8s_ease-in-out_infinite] w-[700px] h-[400px] bg-tq bottom-[20%] left-[20%] [animation-delay:6s]"></div>
      <div className="nebula-glow absolute rounded-full blur-[80px] opacity-[0.12] animate-[nebulaPulse_8s_ease-in-out_infinite] w-[400px] h-[600px] bg-eb bottom-[-100px] right-[30%] [animation-delay:2s]"></div>
      <div className="star-layer absolute inset-0 bg-[radial-gradient(1px_1px_at_20%_30%,rgba(255,255,255,0.6)_0%,transparent_100%),radial-gradient(1px_1px_at_60%_10%,rgba(0,255,231,0.4)_0%,transparent_100%),radial-gradient(1.5px_1.5px_at_80%_60%,rgba(255,255,255,0.5)_0%,transparent_100%),radial-gradient(1px_1px_at_40%_80%,rgba(155,0,255,0.5)_0%,transparent_100%),radial-gradient(1px_1px_at_10%_70%,rgba(255,255,255,0.4)_0%,transparent_100%)] bg-[size:400px_400px,600px_600px,300px_300px,500px_500px,350px_350px] animate-[driftStars_60s_linear_infinite]"></div>
      <div className="star-layer absolute inset-0 bg-[radial-gradient(1px_1px_at_20%_30%,rgba(255,255,255,0.6)_0%,transparent_100%),radial-gradient(1px_1px_at_60%_10%,rgba(0,255,231,0.4)_0%,transparent_100%),radial-gradient(1.5px_1.5px_at_80%_60%,rgba(255,255,255,0.5)_0%,transparent_100%),radial-gradient(1px_1px_at_40%_80%,rgba(155,0,255,0.5)_0%,transparent_100%),radial-gradient(1px_1px_at_10%_70%,rgba(255,255,255,0.4)_0%,transparent_100%)] bg-[size:400px_400px,600px_600px,300px_300px,500px_500px,350px_350px] animate-[driftStars_90s_linear_infinite_reverse] opacity-60"></div>
      <div className="star-layer absolute inset-0 bg-[radial-gradient(1px_1px_at_20%_30%,rgba(255,255,255,0.6)_0%,transparent_100%),radial-gradient(1px_1px_at_60%_10%,rgba(0,255,231,0.4)_0%,transparent_100%),radial-gradient(1.5px_1.5px_at_80%_60%,rgba(255,255,255,0.5)_0%,transparent_100%),radial-gradient(1px_1px_at_40%_80%,rgba(155,0,255,0.5)_0%,transparent_100%),radial-gradient(1px_1px_at_10%_70%,rgba(255,255,255,0.4)_0%,transparent_100%)] bg-[size:400px_400px,600px_600px,300px_300px,500px_500px,350px_350px] animate-[driftStars_120s_linear_infinite] opacity-40"></div>
    </div>
  );
}
