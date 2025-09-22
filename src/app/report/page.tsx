'use client';

import { useEffect, useRef, useState } from 'react';
import { PlasticsChart } from '@/components/report/plastics-chart';
import { analyzeSample } from '@/ai/flows/analyze-sample-flow';
import type { AnalysisResult } from '@/ai/flows/analyze-sample-flow';
import { particleData } from '@/lib/particle-data';
import type { Particle } from '@/lib/particle-data';

const sections = [
  { id: 'scene1', title: 'The Problem' },
  { id: 'scene2', title: 'The Device' },
  { id: 'scene3', title: 'Optical Scan' },
  { id: 'scene4', title: 'AI Analysis' },
  { id: 'scene5', title: 'Dashboard' },
  { id: 'scene6', title: 'Conclusion' },
];

export default function ReportPage() {
  const [activeSection, setActiveSection] = useState('scene1');
  const [isModalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState('');
  const mainContentRef = useRef<HTMLDivElement>(null);
  const globeCanvasRef = useRef<HTMLCanvasElement>(null);
  const opticalScanCanvasRef = useRef<HTMLCanvasElement>(null);

  const totalParticles = particleData.length;
  
  const polymerCounts = particleData.reduce((acc, particle) => {
    acc[particle.type] = (acc[particle.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const chartData = {
      'Polyethylene (PE)': polymerCounts['Polyethylene (PE)'] || 0,
      'Polypropylene (PP)': polymerCounts['Polypropylene (PP)'] || 0,
      'PET': polymerCounts['PET'] || 0,
      'Polystyrene (PS)': polymerCounts['Polystyrene (PS)'] || 0,
      'Other': polymerCounts['Other'] || 0,
  };


  // Globe animation effect
  useEffect(() => {
    const canvas = globeCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: any[] = [];
    let animationFrameId: number;

    const resizeCanvas = () => {
      const container = canvas.parentElement;
      if (!container) return;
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
          color: `rgba(${
            Math.random() > 0.3 ? '60, 120, 220' : '255, 100, 100'
          }, ${Math.random() * 0.7})`,
        });
      }
    };

    const animate = () => {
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
    };

    resizeCanvas();
    animate();
    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Optical scan animation effect
  useEffect(() => {
    const canvas = opticalScanCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    let particles: any[] = [];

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

    const drawParticles = (
      canvas: HTMLCanvasElement,
      context: CanvasRenderingContext2D,
      particles: any[],
      lightColor: string | null
    ) => {
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = '#000000';
      context.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        context.beginPath();
        if (lightColor === 'red') {
          context.globalAlpha = p.opacity + 0.3;
          context.fillStyle = `rgb(255, ${
            parseInt(p.baseColor.substring(5, 8), 10) / 4
          }, ${parseInt(p.baseColor.substring(10, 13), 10) / 4})`;
        } else if (lightColor === 'green') {
          context.globalAlpha = p.opacity + 0.2;
          context.fillStyle = `rgb(${
            parseInt(p.baseColor.substring(5, 8), 10) / 4
          }, 255, ${parseInt(p.baseColor.substring(10, 13), 10) / 4})`;
        } else if (lightColor === 'blue') {
          context.globalAlpha = p.opacity + 0.4;
          context.fillStyle = `rgb(${
            parseInt(p.baseColor.substring(5, 8), 10) / 4
          }, ${
            parseInt(p.baseColor.substring(10, 13), 10) / 4
          }, 255)`;
        } else {
          context.globalAlpha = p.opacity;
          context.fillStyle = p.baseColor;
        }

        context.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        context.fill();
      });
      context.globalAlpha = 1;
    };
    
    const resizeOpticalCanvas = () => {
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
      particles = createParticles(canvas, 50);
      drawParticles(canvas, ctx, particles, null);
    };

    resizeOpticalCanvas();
    window.addEventListener('resize', resizeOpticalCanvas);

    const scanButtons = document.querySelectorAll('.scan-btn');
    const handleClick = (e: Event) => {
        const target = e.target as HTMLButtonElement;
        const color = target.dataset.color || null;
        drawParticles(canvas, ctx, particles, color);
    };
    scanButtons.forEach(button => button.addEventListener('click', handleClick));

    return () => {
        window.removeEventListener('resize', resizeOpticalCanvas);
        scanButtons.forEach(button => button.removeEventListener('click', handleClick));
    }

  }, []);

  // Intersection observer effect
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveSection(id);

            if (id === 'scene4') {
              const progressBar = document.getElementById('progressBar');
              if (progressBar) {
                progressBar.style.width = '0%';
                setTimeout(() => {
                  progressBar.style.width = '100%';
                }, 300);
              }
            }

            if (id === 'scene5') {
              const counter = document.getElementById('particleCounter');
              if (counter) {
                let count = 0;
                const target = totalParticles;
                const increment = Math.max(1, target / 100);
                const interval = setInterval(() => {
                  count += increment;
                  if (count >= target) {
                    count = target;
                    clearInterval(interval);
                  }
                  counter.innerText = Math.floor(count).toLocaleString();
                }, 20);
              }
            }
          }
        });
      },
      { threshold: 0.6 }
    );

    const sectionElements = document.querySelectorAll('section[data-title]');
    sectionElements.forEach((section) => observer.observe(section));

    return () => {
      sectionElements.forEach((section) => observer.unobserve(section));
    };
  }, [totalParticles]);

  const handleHealthAdvisory = async () => {
    setModalOpen(true);
    setModalContent(`<div class="flex items-center justify-center h-48"><div class="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div></div>`);

    // This is a placeholder for where the actual API call would go.
    // In a real app, we would fetch from our Genkit flow here.
    setTimeout(() => {
        const mockResponse = `<div><p>Microplastics like PE, PP, and PET can be ingested by marine life, accumulating up the food chain. For humans, potential risks include inflammation and exposure to absorbed toxins, though research is ongoing.</p><br><h4>Mitigation Strategies:</h4><ul><li>- Reduce single-use plastics.</li><li>- Improve waste management.</li><li>- Use water filters.</li></ul></div>`;
        setModalContent(mockResponse);
    }, 1000);
  };

  return (
    <div className="scroll-container bg-slate-50">
      <nav
        id="side-nav"
        className="fixed top-1/2 right-4 transform -translate-y-1/2 z-50 hidden md:block"
      >
        <ul className="space-y-3">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                title={section.title}
                className={`nav-dot block w-3 h-3 rounded-full transition ${
                  activeSection === section.id
                    ? 'bg-blue-500'
                    : 'bg-slate-300'
                } hover:bg-blue-500`}
              />
            </li>
          ))}
        </ul>
      </nav>

      <div id="main-content" ref={mainContentRef}>
        <section
          id="scene1"
          data-title="The Problem"
          className="report-section scene1 text-center"
        >
          <div className="max-w-4xl mx-auto relative w-full h-full flex items-center justify-center">
            <canvas ref={globeCanvasRef} className="absolute top-0 left-0 w-full h-full z-0 opacity-20"></canvas>
            <div className="relative z-10">
              <h1 className="text-4xl md:text-6xl font-bold text-slate-800 mb-4">
                The Global Microplastic Crisis.
              </h1>
              <p className="text-lg md:text-xl text-slate-600">
                Our oceans are filled with trillions of plastic fragments,
                posing a silent threat to marine life and human health. This
                application explores a new way to see and understand this
                invisible problem.
              </p>
            </div>
          </div>
        </section>

        <section id="scene2" data-title="The Device" className="report-section scene2">
            <div className="text-center max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Introducing AquaVision</h2>
                <p className="text-lg md:text-xl text-slate-600 mt-2 mb-12">A low-cost, portable solution for rapid microplastic detection.</p>
                <div className="grid md:grid-cols-3 items-center gap-8 text-slate-700">
                    <div className="flex flex-col items-center p-6 bg-slate-50 rounded-lg card-shadow">
                        <span className="text-5xl mb-4">💧</span>
                        <h3 className="font-bold text-lg">1. Sample Collection</h3>
                        <p className="text-sm">A user collects a water sample in a standard beaker.</p>
                    </div>
                    <div className="text-5xl text-slate-300 font-light">→</div>
                    <div className="flex flex-col items-center p-6 bg-slate-50 rounded-lg card-shadow">
                        <span className="text-5xl mb-4">🔬</span>
                        <h3 className="font-bold text-lg">2. Filtration</h3>
                        <p className="text-sm">The sample is passed through the AquaVision device, trapping particles on a filter.</p>
                    </div>
                </div>
            </div>
        </section>

        <section id="scene3" data-title="Optical Scan" className="report-section scene3">
            <div className="text-center max-w-4xl mx-auto w-full">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Capturing Optical Signatures</h2>
                <p className="text-lg md:text-xl text-slate-600 mt-2 mb-8">The device illuminates the filter with different colored lights to see how particles react. Click the buttons below to simulate the scan.</p>
                <div className="w-full max-w-lg mx-auto bg-black rounded-lg aspect-video mb-6 card-shadow">
                     <canvas id="opticalScanCanvas" ref={opticalScanCanvasRef}></canvas>
                </div>
                <div id="scan-controls" className="flex justify-center space-x-4">
                    <button data-color="red" className="scan-btn bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded-lg">Red Light</button>
                    <button data-color="green" className="scan-btn bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-lg">Green Light</button>
                    <button data-color="blue" className="scan-btn bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg">Blue Light</button>
                </div>
            </div>
        </section>

        <section id="scene4" data-title="AI Analysis" className="report-section scene4">
            <div className="text-center max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800">AI-Powered Classification</h2>
                <p className="text-lg md:text-xl text-slate-600 mt-2 mb-12">Our AI model classifies particles based on their unique optical properties.</p>
                <div className="w-full max-w-3xl p-8 bg-slate-50 rounded-xl shadow-md card-shadow">
                    <div className="flex justify-between items-center mb-4 text-sm text-slate-600">
                        <span>Image Input</span>
                        <span>AI Processing</span>
                        <span>Polymer Output</span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="flex space-x-2">
                            <div className="w-16 h-16 bg-red-200 rounded"></div>
                            <div className="w-16 h-16 bg-green-200 rounded"></div>
                            <div className="w-16 h-16 bg-blue-200 rounded"></div>
                        </div>
                        <div className="flex-grow text-center">
                            <div className="text-4xl text-slate-400">→</div>
                             <div className="w-full bg-slate-200 rounded-full h-2.5 mt-2">
                                <div id="progressBar" className="bg-blue-600 h-2.5 rounded-full" style={{width: '0%'}}></div>
                            </div>
                        </div>
                        <div className="flex space-x-2 font-mono text-white text-xs">
                            <span className="p-2 bg-purple-500 rounded">PE</span>
                            <span className="p-2 bg-teal-500 rounded">PP</span>
                            <span className="p-2 bg-orange-500 rounded">PET</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section id="scene5" data-title="Dashboard" className="report-section scene5">
            <div className="text-center max-w-5xl mx-auto w-full">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Access Real-time Data and Health Insights</h2>
                <p className="text-lg md:text-xl text-slate-600 mt-2 mb-12">The analysis results are instantly available on a user-friendly dashboard.</p>
                <div className="grid md:grid-cols-2 gap-8 w-full">
                    <div className="bg-white p-6 rounded-xl shadow-md flex flex-col justify-center items-center card-shadow">
                        <h3 className="text-lg font-semibold text-slate-500">Total Particles Found</h3>
                        <p id="particleCounter" className="text-6xl font-bold text-blue-600 mt-2">0</p>
                    </div>
                     <div className="bg-white p-6 rounded-xl shadow-md flex flex-col justify-center items-center card-shadow">
                        <h3 className="text-lg font-semibold text-slate-500">Health Advisory</h3>
                        <p className="text-6xl mt-2">⚠️</p>
                        <button id="healthBtn" onClick={handleHealthAdvisory} className="mt-4 bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg shadow-md flex items-center space-x-2">
                             <span>View Potential Hazards</span>
                             <span className="text-sm">✨</span>
                        </button>
                    </div>
                    <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-md card-shadow">
                        <h3 className="text-lg font-semibold text-slate-700 text-center mb-4">Polymer Type Breakdown</h3>
                        <div className="chart-container">
                            {activeSection === 'scene5' && <PlasticsChart data={chartData} />}
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section id="scene6" data-title="Conclusion" className="report-section scene6">
             <div className="text-center">
                <h2 className="text-4xl font-bold">AquaVision</h2>
                <p className="mt-2">by Team AquaVision</p>
                <p className="text-2xl md:text-3xl mt-8 font-light">Empowering a Cleaner Tomorrow, One Drop at a Time.</p>
            </div>
        </section>

      </div>

      {isModalOpen && (
        <div id="healthModal" className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 modal-animate-enter">
            <div className="bg-white rounded-lg shadow-xl p-8 max-w-lg w-full relative">
                <button id="closeModal" onClick={() => setModalOpen(false)} className="absolute top-4 right-4 text-slate-500 hover:text-slate-800 text-2xl">&times;</button>
                <h3 id="modalTitle" className="text-2xl font-bold text-slate-800 mb-4">Potential Health Hazards & Mitigation</h3>
                <div id="modalContent" className="space-y-4 text-slate-600" dangerouslySetInnerHTML={{ __html: modalContent }}>
                </div>
            </div>
        </div>
      )}
    </div>
  );
}
