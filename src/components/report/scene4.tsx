'use client';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { particleData } from '@/lib/particle-data';

export function Scene4() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [particles, setParticles] = useState<any[]>([]);

  // Convert particle data to something visual
  const createParticlesFromData = (canvas: HTMLCanvasElement) => {
    const p = particleData.map(d => {
      const radius = Math.log(d.size + 1) * 2; // Scale radius logarithmically
      let baseColor = 'hsl(220, 15%, 70%)'; // Default for "Other"
      switch(d.type) {
        case 'PET': baseColor = 'hsl(30, 90%, 60%)'; break; // Orange
        case 'Polyethylene (PE)': baseColor = 'hsl(210, 80%, 60%)'; break; // Blue
        case 'Polypropylene (PP)': baseColor = 'hsl(150, 70%, 50%)'; break; // Green
        case 'Polystyrene (PS)': baseColor = 'hsl(0, 80%, 60%)'; break; // Red
      }
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.max(radius, 1.5), // Ensure a minimum size
        baseColor: baseColor,
        opacity: Math.random() * 0.5 + 0.4,
      };
    });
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
      
      let finalColor = p.baseColor;
      let finalOpacity = p.opacity;

      if (lightColor === 'red') {
          finalOpacity += 0.2;
          // Particles that aren't red will appear darker
          if (!p.baseColor.startsWith('hsl(0')) finalOpacity -= 0.5;
      } else if (lightColor === 'green') {
          finalOpacity += 0.1;
           if (!p.baseColor.startsWith('hsl(150')) finalOpacity -= 0.5;
      } else if (lightColor === 'blue') {
          finalOpacity += 0.3;
           if (!p.baseColor.startsWith('hsl(210')) finalOpacity -= 0.5;
      } else if (lightColor === 'uv') {
          finalOpacity += 0.4;
          // Simulate fluorescence for certain types
          if (p.baseColor.startsWith('hsl(0') || p.baseColor.startsWith('hsl(30')) {
             finalColor = 'hsl(260, 100%, 80%)';
             finalOpacity += 0.5;
          }
      }
      
      context.globalAlpha = Math.max(0, Math.min(1, finalOpacity));
      context.fillStyle = finalColor;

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
        const newParticles = createParticlesFromData(canvas);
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
