import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const InfoCard = ({ icon, title, children }: { icon: string; title: string; children: React.ReactNode }) => (
    <div className="flex flex-col items-center p-6 bg-slate-50 rounded-lg card-shadow">
        <span className="text-5xl mb-4">{icon}</span>
        <h3 className="font-bold text-lg">{title}</h3>
        <p className="text-sm">{children}</p>
    </div>
);

export function Scene2() {
  return (
    <div className="text-center max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-slate-800">Collecting the Sample</h2>
      <p className="text-lg md:text-xl text-slate-600 mt-2 mb-12">
        The first step in detection is filtering the water to isolate the microplastics.
      </p>
      <div className="grid md:grid-cols-3 items-center gap-8 text-slate-700">
        <InfoCard icon="💧" title="1. Sample Collection">A user collects a water sample in a standard beaker.</InfoCard>
        <div className="text-5xl text-slate-300 font-light">→</div>
        <InfoCard icon="🔬" title="2. Filtration">The sample is passed through a funnel with a membrane filter, trapping particles.</InfoCard>
      </div>
    </div>
  );
}
