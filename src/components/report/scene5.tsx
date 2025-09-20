'use client';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Progress } from '@/components/ui/progress';

export function Scene5() {
  const { ref, inView } = useInView({ threshold: 0.6, triggerOnce: true });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (inView) {
      setProgress(0);
      const timer = setTimeout(() => setProgress(100), 300);
      return () => clearTimeout(timer);
    }
  }, [inView]);

  return (
    <div ref={ref} className="text-center max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
        Computer Vision & AI Classification
      </h2>
      <p className="text-lg md:text-xl text-slate-600 mt-2 mb-12">
        Our system uses computer vision to detect particles and an AI model to classify them based on their optical properties.
      </p>
      <div className="w-full max-w-3xl p-8 bg-white rounded-xl shadow-md card-shadow">
        <div className="flex justify-between items-center mb-4 text-sm text-slate-600">
          <span>Image Frames</span>
          <span>OpenCV Processing</span>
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
            <Progress value={progress} className="h-2.5 mt-2" />
          </div>
          <div className="flex space-x-2 font-mono text-white text-xs">
            <span className="p-2 bg-purple-500 rounded">PE</span>
            <span className="p-2 bg-teal-500 rounded">PP</span>
            <span className="p-2 bg-orange-500 rounded">PET</span>
          </div>
        </div>
      </div>
    </div>
  );
}
