'use client';

import Image from 'next/image';

export function Scene4() {
  return (
    <div className="text-center max-w-4xl mx-auto w-full">
      <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
        Capturing Optical Signatures
      </h2>
      <p className="text-lg md:text-xl text-slate-600 mt-2 mb-8">
        The device illuminates the filter with different colored lights to
        capture how particles react. This is a high-resolution scan of the
        sample.
      </p>
      <div className="w-full max-w-lg mx-auto bg-black rounded-lg aspect-video mb-6 card-shadow overflow-hidden">
        <Image
          src="/microplastic-scan.jpg"
          alt="Optical scan of microplastics on a filter"
          width={1024}
          height={576}
          className="w-full h-full object-cover"
          data-ai-hint="microscope particles"
        />
      </div>
    </div>
  );
}
