export type SensorReading = {
  id: string;
  location: string;
  latitude: number;
  longitude: number;
  date: string;
  concentration: number; // in particles per cubic meter (P/m³)
  riskLevel: 'Low' | 'Medium' | 'High';
};

const locations = [
  { name: 'Azure Lake', lat: 40.7128, lon: -74.0060 },
  { name: 'Crystal River', lat: 34.0522, lon: -118.2437 },
  { name: 'Emerald Bay', lat: 41.8781, lon: -87.6298 },
  { name: 'Sapphire Springs', lat: 29.7604, lon: -95.3698 },
  { name: 'Coral Creek', lat: 39.9526, lon: -75.1652 },
  { name: 'Silverstream', lat: 32.7157, lon: -117.1611 },
];

const generateData = (): SensorReading[] => {
  const data: SensorReading[] = [];
  const now = new Date();

  locations.forEach((loc, index) => {
    for (let i = 0; i < 5; i++) {
      const date = new Date(now.getTime() - (i * 7 + index) * 24 * 60 * 60 * 1000);
      const concentration = Math.floor(Math.random() * 200) + 1;
      let riskLevel: 'Low' | 'Medium' | 'High';

      if (concentration < 50) {
        riskLevel = 'Low';
      } else if (concentration < 150) {
        riskLevel = 'Medium';
      } else {
        riskLevel = 'High';
      }

      data.push({
        id: `reading-${index}-${i}`,
        location: loc.name,
        latitude: loc.lat + (Math.random() - 0.5) * 0.01,
        longitude: loc.lon + (Math.random() - 0.5) * 0.01,
        date: date.toISOString().split('T')[0],
        concentration,
        riskLevel,
      });
    }
  });
  return data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const sensorData: SensorReading[] = generateData();
