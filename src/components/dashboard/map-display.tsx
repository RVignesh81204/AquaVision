import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin } from 'lucide-react';
import type { SensorReading } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

type MapDisplayProps = {
  data: SensorReading[];
};

const mapImage = PlaceHolderImages.find(img => img.id === 'map-background');

const normalize = (value: number, min: number, max: number) => {
  if (max - min === 0) return 50;
  return ((value - min) / (max - min)) * 100;
};

const getRiskColorClass = (risk: 'Low' | 'Medium' | 'High') => {
    switch (risk) {
        case 'Low': return 'bg-green-500';
        case 'Medium': return 'bg-yellow-500';
        case 'High': return 'bg-red-500';
    }
}

export function MapDisplay({ data }: MapDisplayProps) {
  if (!mapImage) return null;

  const latestReadings = data.reduce((acc, reading) => {
    if (!acc[reading.location] || new Date(reading.date) > new Date(acc[reading.location].date)) {
      acc[reading.location] = reading;
    }
    return acc;
  }, {} as Record<string, SensorReading>);

  const latestReadingsArray = Object.values(latestReadings);

  const lats = latestReadingsArray.map(d => d.latitude);
  const lons = latestReadingsArray.map(d => d.longitude);
  const minLat = Math.min(...lats), maxLat = Math.max(...lats);
  const minLon = Math.min(...lons), maxLon = Math.max(...lons);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-base font-medium">Sensor Locations</CardTitle>
        <MapPin className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden">
          <Image
            src={mapImage.imageUrl}
            alt={mapImage.description}
            data-ai-hint={mapImage.imageHint}
            fill
            className="object-cover"
          />
          {latestReadingsArray.map((reading) => {
            const top = normalize(reading.latitude, maxLat, minLat);
            const left = normalize(reading.longitude, minLon, maxLon);
            
            return (
              <div
                key={reading.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                style={{ top: `${top}%`, left: `${left}%` }}
              >
                 <div className={cn('w-3 h-3 rounded-full border-2 border-background shadow-md', getRiskColorClass(reading.riskLevel))} />
                 <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-max bg-background text-foreground text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
                    {reading.location}: {reading.concentration} P/m³
                 </div>
              </div>
            );
          })}
        </div>
        <div className="flex items-center justify-end space-x-4 text-sm text-muted-foreground mt-2">
            <div className="flex items-center"><span className="w-2.5 h-2.5 rounded-full bg-green-500 mr-2"></span>Low</div>
            <div className="flex items-center"><span className="w-2.5 h-2.5 rounded-full bg-yellow-500 mr-2"></span>Medium</div>
            <div className="flex items-center"><span className="w-2.5 h-2.5 rounded-full bg-red-500 mr-2"></span>High</div>
        </div>
      </CardContent>
    </Card>
  );
}
