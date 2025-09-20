'use client';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';

export function Scene4() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [particles, setParticles] = useState<any[]>([]);

  const createParticles = (canvas: HTMLCanvasElement, count: number) => {
    const p = [];
    for (let i = 0; i < count; i++) {
      p.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2.5 + 1,
        baseColor: `hsl(${Math.random() * 360}, 70%, 70%)`,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }
    return p;
  };

  const drawParticles = (lightColor: string | null) => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = '#000000';
    context.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {
      context.beginPath();
      let r = parseInt(p.baseColor.substring(4, p.baseColor.indexOf(',')));
      let g = parseInt(p.baseColor.substring(p.baseColor.indexOf(',') + 1, p.baseColor.lastIndexOf(',')));
      let b = parseInt(p.baseColor.substring(p.baseColor.lastIndexOf(',') + 1, p.baseColor.indexOf('%')));
      
      if (lightColor === 'red') {
        context.globalAlpha = p.opacity + 0.3;
        context.fillStyle = `rgb(255, ${g / 4}, ${b / 4})`;
      } else if (lightColor === 'green') {
        context.globalAlpha = p.opacity + 0.2;
        context.fillStyle = `rgb(${r / 4}, 255, ${b / 4})`;
      } else if (lightColor === 'blue') {
        context.globalAlpha = p.opacity + 0.4;
        context.fillStyle = `rgb(${r / 4}, ${g / 4}, 255)`;
      } else if (lightColor === 'uv') {
        context.globalAlpha = p.opacity + 0.5;
        context.fillStyle = `rgb(200, 100, 255)`;
      } else {
        context.globalAlpha = p.opacity;
        context.fillStyle = p.baseColor;
      }

      context.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      context.fill();
    });
    context.globalAlpha = 1;
  };
  
  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const resizeObserver = new ResizeObserver(() => {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
        const newParticles = createParticles(canvas, 50);
        setParticles(newParticles);
    });
    
    resizeObserver.observe(parent);
    
    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    drawParticles(null);
  }, [particles]);

  return (
    <div className="text-center max-w-4xl mx-auto w-full">
      <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Capturing Optical Signatures</h2>
      <p className="text-lg md:text-xl text-slate-600 mt-2 mb-8">
        The device illuminates the filter with different colored lights to capture how particles react. Click the buttons below to simulate the scan.
      </p>
      <div className="w-full max-w-lg mx-auto bg-black rounded-lg aspect-video mb-6 card-shadow">
        <canvas ref={canvasRef} />
      </div>
      <div className="flex flex-wrap justify-center gap-4">
        <Button onClick={() => drawParticles('red')} className="scan-btn bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded-lg transition-transform transform hover:scale-105">Red Light</Button>
        <Button onClick={() => drawParticles('green')} className="scan-btn bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-lg transition-transform transform hover:scale-105">Green Light</Button>
        <Button onClick={() => drawParticles('blue')} className="scan-btn bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg transition-transform transform hover:scale-105">Blue Light</Button>
        <Button onClick={() => drawParticles('uv')} className="scan-btn bg-purple-500 hover:bg-purple-600 text-white font-bold py-2 px-6 rounded-lg transition-transform transform hover:scale-105">UV Light</Button>
      </div>
    </div>
  );
}
