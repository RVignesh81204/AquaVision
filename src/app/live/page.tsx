'use client';

import { useState } from 'react';
import { Header } from '@/components/dashboard/header';
import { MetricCard } from '@/components/dashboard/metric-card';
import { ParticleSizeChart } from '@/components/dashboard/particle-size-chart';
import { ParticleDataTable } from '@/components/dashboard/particle-data-table';
import { InfoSection } from '@/components/dashboard/info-section';
import { Microscope, Sigma, Shapes, Filter, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getLatestParticleData } from '@/lib/firebase-service';
import type { Particle } from '@/lib/particle-data';
import { plasticTypes } from '@/lib/particle-data';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

export default function LiveDataPage() {
  const [particleData, setParticleData] = useState<Particle[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFetchData = async () => {
    setIsLoading(true);
    try {
      const data = await getLatestParticleData();
      setParticleData(data);
      if (data.length === 0) {
        toast({
          title: "No Data Found",
          description: "The latest sample analysis returned no particles.",
        });
      } else {
        toast({
          title: "Data Fetched",
          description: `Successfully loaded ${data.length} particle records.`,
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Fetch Failed",
        description: "Could not retrieve the latest data from the database.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const totalParticles = particleData.length;
  
  const largestParticle = totalParticles > 0 
    ? [...particleData].sort((a, b) => b.size - a.size)[0]
    : { id: 0, size: 0, type: 'Other' as const };

  const plasticTypeCounts: Record<string, number> = totalParticles > 0 ? particleData.reduce((acc, curr) => {
    acc[curr.type] = (acc[curr.type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>) : {};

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
            <Button onClick={handleFetchData} disabled={isLoading}>
                <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                {isLoading ? 'Fetching Data...' : 'Fetch Latest Data'}
            </Button>
        </div>
        
        {isLoading ? (
             <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Skeleton className="h-28" />
                <Skeleton className="h-28" />
                <Skeleton className="h-28" />
                <Skeleton className="h-28" />
             </div>
        ) : totalParticles > 0 ? (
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
                title="Analysis Source"
                value="Live Database"
                description="Fetched from OpenCV via Flask"
                Icon={Microscope}
            />
            </div>
        ) : (
             <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-200 py-12 text-center">
                <h3 className="text-lg font-semibold text-slate-600">No Data to Display</h3>
                <p className="text-sm text-slate-500 mt-2">Click the &quot;Fetch Latest Data&quot; button to see the analysis results.</p>
            </div>
        )}
        
        {totalParticles > 0 && !isLoading && (
            <>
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
            </>
        )}
      </main>
    </div>
  );
}
