'use client';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { particleData } from '@/lib/particle-data';

const AnimatedCounter = ({ target, duration = 2000 }: { target: number, duration?: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = target;
    if (start === end) {
      setCount(end);
      return;
    };

    const incrementTime = Math.abs(Math.floor(duration / (end - start)));
    
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [target, duration]);

  return <p className="text-6xl font-bold mt-2">{count.toLocaleString()}</p>;
};


export function Scene6() {
  const { ref, inView } = useInView({ threshold: 0.6, triggerOnce: true });
  const totalParticles = particleData.length;
  // Assuming a sample volume of 0.5mL for concentration calculation
  const concentration = Math.round(totalParticles / 0.5);

  return (
    <div ref={ref} className="text-center max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Quantifying Microplastics</h2>
      <p className="text-lg md:text-xl text-slate-600 mt-2 mb-12">
        The system provides a total count and concentration value for the water sample.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        <div className="bg-slate-50 p-6 rounded-xl shadow-md flex flex-col justify-center items-center card-shadow">
          <h3 className="text-lg font-semibold text-slate-500">Total Particle Count</h3>
          <div className="text-blue-600">{inView && <AnimatedCounter target={totalParticles} />}</div>
        </div>
        <div className="bg-slate-50 p-6 rounded-xl shadow-md flex flex-col justify-center items-center card-shadow">
          <h3 className="text-lg font-semibold text-slate-500">Concentration Value</h3>
          <div className="text-green-600">{inView && <AnimatedCounter target={concentration} />}</div>
          <p className="text-sm text-slate-500 mt-2">Particles/mL</p>
        </div>
      </div>
    </div>
  );
}
