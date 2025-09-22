
'use client';
import { useEffect, useRef } from 'react';

export function Scene1() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: any[] = [];
    let animationFrameId: number;

    function resizeCanvas() {
        if(!canvas || !container || !ctx) return;
        
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;

        particles = [];
        for (let i = 0; i < 150; i++) {
            particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: Math.random() * 0.4 - 0.2,
            vy: Math.random() * 0.4 - 0.2,
            radius: Math.random() * 1.5 + 0.5,
            color: `rgba(${Math.random() > 0.3 ? '60, 120, 220' : '255, 100, 100'}, ${Math.random() * 0.7})`,
            });
        }
    }

    function animate() {
      if(!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });
      animationFrameId = requestAnimationFrame(animate);
    }

    resizeCanvas();
    animate();
    
    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    }
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-full max-w-4xl mx-auto text-center flex items-center justify-center">
      <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full z-0 opacity-20" />
      <div className="relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold text-slate-800 mb-4">
          The Global Microplastic Crisis.
        </h1>
        <p className="text-lg md:text-xl text-slate-600">
          Our oceans are filled with trillions of plastic fragments, posing a silent threat to marine life and human health. This application explores a new way to see and understand this invisible problem.
        </p>
      </div>
    </div>
  );
}
