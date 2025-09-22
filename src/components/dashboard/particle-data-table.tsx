'use client';
import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Particle } from '@/lib/particle-data';
import { plasticTypes } from '@/lib/particle-data';
import { ArrowUpDown } from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';

type DataKey = keyof Particle;

const getBadgeClass = (type: keyof typeof plasticTypes) => {
    switch (type) {
        case 'Polyethylene (PE)': return 'bg-blue-100 text-blue-800 border-transparent hover:bg-blue-200 dark:bg-blue-900/50 dark:text-blue-300';
        case 'Polypropylene (PP)': return 'bg-green-100 text-green-800 border-transparent hover:bg-green-200 dark:bg-green-900/50 dark:text-green-300';
        case 'PET': return 'bg-orange-100 text-orange-800 border-transparent hover:bg-orange-200 dark:bg-orange-900/50 dark:text-orange-300';
        case 'Polystyrene (PS)': return 'bg-red-100 text-red-800 border-transparent hover:bg-red-200 dark:bg-red-900/50 dark:text-red-300';
        case 'Other': return 'bg-slate-100 text-slate-800 border-transparent hover:bg-slate-200 dark:bg-slate-900/50 dark:text-slate-300';
    }
}

export function ParticleDataTable({ data }: { data: Particle[] }) {
  const [sortKey, setSortKey] = React.useState<DataKey>('id');
  const [sortOrder, setSortOrder] = React.useState<'asc' | 'desc'>('asc');

  const sortedData = React.useMemo(() => {
    return [...data].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];

      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return (aVal - bVal) * (sortOrder === 'asc' ? 1 : -1);
      }
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return aVal.localeCompare(bVal) * (sortOrder === 'asc' ? 1 : -1);
      }
      return 0;
    });
  }, [data, sortKey, sortOrder]);

  const handleSort = (key: DataKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };
  
  const columns: { key: DataKey, label: string }[] = [
    { key: 'id', label: 'Particle ID' },
    { key: 'size', label: 'Size (µm)' },
    { key: 'type', label: 'Plastic Type' },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Particle Data Log</CardTitle>
        <CardDescription>Detailed analysis of each particle found in the sample.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border h-96 overflow-y-auto">
            <Table>
                <TableHeader className="sticky top-0 bg-background">
                    <TableRow>
                    {columns.map(col => (
                        <TableHead key={col.key}>
                            <Button variant="ghost" onClick={() => handleSort(col.key)} className="px-2">
                                {col.label}
                                <ArrowUpDown className="ml-2 h-4 w-4" />
                            </Button>
                        </TableHead>
                    ))}
                    </TableRow>
                </TableHeader>
                <TableBody>
                {sortedData.map((particle) => (
                    <TableRow key={particle.id}>
                    <TableCell className="font-medium">{particle.id}</TableCell>
                    <TableCell className="text-right">{particle.size.toFixed(2)}</TableCell>
                    <TableCell>
                        <Badge variant="secondary" className={cn('capitalize', getBadgeClass(particle.type))}>
                          {particle.type}
                        </Badge>
                    </TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
        </div>
      </CardContent>
    </Card>
  );
}
