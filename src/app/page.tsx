import { sensorData } from '@/lib/data';
import { Header } from '@/components/dashboard/header';
import { MetricCard } from '@/components/dashboard/metric-card';
import { MapDisplay } from '@/components/dashboard/map-display';
import { ConcentrationChart } from '@/components/dashboard/concentration-chart';
import { DataTable } from '@/components/dashboard/data-table';
import { InfoSection } from '@/components/dashboard/info-section';
import { Droplet, MapPin, BarChart3, Sigma } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Home() {
  const totalSamples = sensorData.length;
  const latestReading = sensorData[0];
  const averageConcentration = sensorData.reduce((acc, curr) => acc + curr.concentration, 0) / totalSamples;

  const highestRiskLocation = sensorData
    .sort((a, b) => b.concentration - a.concentration)[0];

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col gap-6 p-4 md:p-6">
        <div className="flex justify-end">
            <Button asChild>
                <Link href="/report">View Interactive Report</Link>
            </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <MetricCard 
            title="Latest Reading"
            value={`${latestReading.concentration} P/m³`}
            description={`From ${latestReading.location} on ${new Date(latestReading.date).toLocaleDateString()}`}
            Icon={Droplet}
          />
          <MetricCard
            title="Highest Risk Location"
            value={highestRiskLocation.location}
            description={`${highestRiskLocation.concentration} P/m³ (${highestRiskLocation.riskLevel} risk)`}
            Icon={MapPin}
          />
          <MetricCard
            title="Average Concentration"
            value={`${averageConcentration.toFixed(2)} P/m³`}
            description="Across all locations and samples"
            Icon={BarChart3}
          />
          <MetricCard
            title="Total Samples Taken"
            value={totalSamples.toString()}
            description="Continuous monitoring in progress"
            Icon={Sigma}
          />
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <MapDisplay data={sensorData} />
          <ConcentrationChart data={sensorData} />
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <DataTable data={sensorData} />
          </div>
          <div className="lg:col-span-1">
            <InfoSection />
          </div>
        </div>
      </main>
    </div>
  );
}
