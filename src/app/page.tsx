'use client';

import { particleData, plasticTypes } from '@/lib/particle-data';
import { Header } from '@/components/dashboard/header';
import { MetricCard } from '@/components/dashboard/metric-card';
import { ParticleSizeChart } from '@/components/dashboard/particle-size-chart';
import { ParticleDataTable } from '@/components/dashboard/particle-data-table';
import { InfoSection } from '@/components/dashboard/info-section';
import { Microscope, Sigma, Shapes, Filter } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Home() {
  const totalParticles = particleData.length;
  
  const largestParticle = particleData.length > 0 
    ? [...particleData].sort((a, b) => b.size - a.size)[0]
    : { id: 0, size: 0, type: 'Other' as const };

  const plasticTypeCounts: Record<string, number> = particleData.reduce((acc, curr) => {
    acc[curr.type] = (acc[curr.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const mostCommonPlasticEntry = Object.entries(plasticTypeCounts).length > 0
    ? Object.entries(plasticTypeCounts).sort((a, b) => b[1] - a[1])[0]
    : ['N/A', 0];
  
  const mostCommonPlasticType = mostCommonPlasticEntry[0];
  const plasticTypeDetails = mostCommonPlasticType !== 'N/A' 
    ? plasticTypes[mostCommonPlasticType as keyof typeof plasticTypes] 
    : { name: 'N/A' };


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
            title="Total Particles Found"
            value={totalParticles.toString()}
            description="In the latest water sample"
            Icon={Sigma}
          />
          <MetricCard
            title="Largest Particle"
            value={`${largestParticle.size.toFixed(2)} µm`}
            description={`Type: ${largestParticle.type}`}
            Icon={Filter}
          />
          <MetricCard
            title="Most Common Plastic"
            value={plasticTypeDetails.name}
            description={`${mostCommonPlasticEntry[1]} of ${totalParticles} particles`}
            Icon={Shapes}
          />
           <MetricCard
            title="Analysis Method"
            value="Optical & AI"
            description="High-resolution particle analysis"
            Icon={Microscope}
          />
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
            <div className="lg:col-span-3">
                <ParticleDataTable data={particleData} />
            </div>
            <div className="lg:col-span-2">
                <ParticleSizeChart data={particleData} />
            </div>
        </div>
         <div className="grid grid-cols-1 gap-6">
            <InfoSection />
        </div>
      </main>
    </div>
  );
}
