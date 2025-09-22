'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

type FilterType = 'red' | 'green' | 'blue' | null;

export function Scene4() {
  const [activeFilter, setActiveFilter] = useState<FilterType>(null);

  const getFilterClass = () => {
    if (!activeFilter) return '';
    return `filter-${activeFilter}`;
  };

  return (
    <div className="text-center max-w-4xl mx-auto w-full">
      <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
        Capturing Optical Signatures
      </h2>
      <p className="text-lg md:text-xl text-slate-600 mt-2 mb-8">
        The sample is scanned under different light wavelengths to reveal particle characteristics. Use the buttons to see how particles react.
      </p>

      <div className="relative w-full max-w-lg mx-auto bg-slate-200 rounded-lg aspect-video mb-6 card-shadow overflow-hidden flex items-center justify-center">
        <Image
            src="/microplastic-scan.jpg"
            alt="Optical scan of microplastics on a filter"
            layout="fill"
            className="w-full h-full object-cover"
            data-ai-hint="microscope particles"
        />
        <div className={`image-filter-overlay ${getFilterClass()}`}></div>
      </div>

      <div className="flex justify-center gap-4">
        <Button
          variant={activeFilter === null ? 'default' : 'outline'}
          onClick={() => setActiveFilter(null)}
        >
          White Light
        </Button>
        <Button
          variant={activeFilter === 'red' ? 'default' : 'outline'}
          onClick={() => setActiveFilter('red')}
          className="hover:bg-red-500/20"
        >
          Red Light
        </Button>
        <Button
          variant={activeFilter === 'green' ? 'default' : 'outline'}
          onClick={() => setActiveFilter('green')}
          className="hover:bg-green-500/20"
        >
          Green Light
        </Button>
        <Button
          variant={activeFilter === 'blue' ? 'default' : 'outline'}
          onClick={() => setActiveFilter('blue')}
          className="hover:bg-blue-500/20"
        >
          Blue Light
        </Button>
      </div>
    </div>
  );
}
