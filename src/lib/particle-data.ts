export type Particle = {
  id: number;
  size: number; // in micrometers (µm)
  type: 'PET' | 'Polyethylene (PE)' | 'Polypropylene (PP)' | 'Polystyrene (PS)' | 'Other';
};

export const particleData: Particle[] = [
  { id: 1, size: 8.97, type: 'Other' },
  { id: 2, size: 4.14, type: 'Other' },
  { id: 3, size: 2.76, type: 'Polystyrene (PS)' },
  { id: 4, size: 5.75, type: 'PET' },
  { id: 5, size: 2.76, type: 'PET' },
  { id: 6, size: 4.83, type: 'Polyethylene (PE)' },
  { id: 7, size: 3.22, type: 'Polystyrene (PS)' },
  { id: 8, size: 2.76, type: 'Other' },
  { id: 9, size: 3.68, type: 'Polyethylene (PE)' },
  { id: 10, size: 2.53, type: 'Polyethylene (PE)' },
  { id: 11, size: 3.22, type: 'Polystyrene (PS)' },
  { id: 12, size: 4.14, type: 'Polypropylene (PP)' },
  { id: 13, size: 5.75, type: 'Polyethylene (PE)' },
  { id: 14, size: 4.37, type: 'Other' },
  { id: 15, size: 6.21, type: 'Polypropylene (PP)' },
  { id: 16, size: 58.39, type: 'Polypropylene (PP)' },
];

export const plasticTypes = {
    'PET': { name: 'PET', color: 'hsl(var(--chart-3))' },
    'Polyethylene (PE)': { name: 'Polyethylene', color: 'hsl(var(--chart-1))' },
    'Polypropylene (PP)': { name: 'Polypropylene', color: 'hsl(var(--chart-2))' },
    'Polystyrene (PS)': { name: 'Polystyrene', color: 'hsl(var(--chart-4))' },
    'Other': { name: 'Other', color: 'hsl(var(--chart-5))' },
};
