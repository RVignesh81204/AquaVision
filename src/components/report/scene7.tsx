'use client';

import { useInView } from 'react-intersection-observer';
import { Button } from '@/components/ui/button';
import { PlasticsChart } from './plastics-chart';

type Scene7Props = {
  onOpenModal: () => void;
};

export function Scene7({ onOpenModal }: Scene7Props) {
  const { ref, inView } = useInView({ threshold: 0.6, triggerOnce: true });

  return (
    <div ref={ref} className="text-center max-w-5xl mx-auto w-full">
      <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
        Access Real-time Data and Health Insights
      </h2>
      <p className="text-lg md:text-xl text-slate-600 mt-2 mb-12">
        The analysis results are instantly available on a user-friendly dashboard.
      </p>
      <div className="grid md:grid-cols-2 gap-8 w-full">
        <div className="bg-white p-6 rounded-xl shadow-md flex flex-col justify-center items-center card-shadow">
          <h3 className="text-lg font-semibold text-slate-500">Health Advisory</h3>
          <p className="text-6xl mt-2">⚠️</p>
          <Button
            onClick={onOpenModal}
            className="mt-4 bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-lg shadow-md"
          >
            View Potential Hazards
          </Button>
        </div>
        <div className="md:col-span-1 bg-white p-6 rounded-xl shadow-md card-shadow">
          <h3 className="text-lg font-semibold text-slate-700 text-center mb-4">
            Polymer Type Breakdown
          </h3>
          <div className="relative w-full max-w-[600px] mx-auto h-[350px] max-h-[400px] md:h-[300px]">
            {inView && <PlasticsChart />}
          </div>
        </div>
      </div>
    </div>
  );
}
