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
  { id: 17, size: 23.91, type: 'PET' },
  { id: 18, size: 124.37, type: 'Polyethylene (PE)' },
  { id: 19, size: 4.37, type: 'PET' },
  { id: 20, size: 7.13, type: 'Other' },
  { id: 21, size: 3.91, type: 'Polystyrene (PS)' },
  { id: 22, size: 2.99, type: 'Polyethylene (PE)' },
  { id: 23, size: 3.91, type: 'Polyethylene (PE)' },
  { id: 24, size: 4.6, type: 'PET' },
  { id: 25, size: 3.45, type: 'Polypropylene (PP)' },
  { id: 26, size: 7.59, type: 'Polyethylene (PE)' },
  { id: 27, size: 5.75, type: 'Polyethylene (PE)' },
  { id: 28, size: 11.03, type: 'Polystyrene (PS)' },
  { id: 29, size: 5.06, type: 'Polystyrene (PS)' },
  { id: 30, size: 4.14, type: 'Other' },
  { id: 31, size: 6.9, type: 'Polystyrene (PS)' },
  { id: 32, size: 10.8, type: 'Polyethylene (PE)' },
  { id: 33, size: 4.6, type: 'Polystyrene (PS)' },
  { id: 34, size: 5.29, type: 'Polypropylene (PP)' },
  { id: 35, size: 4.37, type: 'PET' },
  { id: 36, size: 28.28, type: 'Polystyrene (PS)' },
  { id: 37, size: 4.14, type: 'Polypropylene (PP)' },
  { id: 38, size: 4.83, type: 'PET' },
  { id: 39, size: 4.37, type: 'Other' },
  { id: 40, size: 3.91, type: 'Polystyrene (PS)' },
  { id: 41, size: 2.53, type: 'Polyethylene (PE)' },
  { id: 42, size: 4.6, type: 'Polypropylene (PP)' },
];

export const plasticTypes = {
    'PET': { name: 'PET', color: 'hsl(var(--chart-3))' },
    'Polyethylene (PE)': { name: 'Polyethylene', color: 'hsl(var(--chart-1))' },
    'Polypropylene (PP)': { name: 'Polypropylene', color: 'hsl(var(--chart-2))' },
    'Polystyrene (PS)': { name: 'Polystyrene', color: 'hsl(var(--chart-4))' },
    'Other': { name: 'Other', color: 'hsl(var(--chart-5))' },
};
