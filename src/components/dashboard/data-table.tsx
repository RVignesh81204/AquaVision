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
import type { SensorReading } from '@/lib/data';
import { ArrowUpDown } from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '@/lib/utils';

type DataKey = keyof SensorReading;

const getRiskBadgeClass = (risk: 'Low' | 'Medium' | 'High') => {
    switch (risk) {
        case 'Low': return 'bg-green-100 text-green-800 border-transparent hover:bg-green-200 dark:bg-green-900/50 dark:text-green-300';
        case 'Medium': return 'bg-yellow-100 text-yellow-800 border-transparent hover:bg-yellow-200 dark:bg-yellow-900/50 dark:text-yellow-300';
        case 'High': return 'bg-red-100 text-red-800 border-transparent hover:bg-red-200 dark:bg-red-900/50 dark:text-red-300';
    }
}

export function DataTable({ data }: { data: SensorReading[] }) {
  const [sortKey, setSortKey] = React.useState<DataKey>('date');
  const [sortOrder, setSortOrder] = React.useState<'asc' | 'desc'>('desc');

  const sortedData = React.useMemo(() => {
    return [...data].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];

      if (sortKey === 'date') {
        return (new Date(bVal).getTime() - new Date(aVal).getTime()) * (sortOrder === 'asc' ? -1 : 1);
      }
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
    { key: 'location', label: 'Location' },
    { key: 'date', label: 'Date' },
    { key: 'concentration', label: 'Concentration (P/m³)' },
    { key: 'riskLevel', label: 'Risk Level' },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Data Log</CardTitle>
        <CardDescription>Detailed sensor readings from all locations.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
            <Table>
                <TableHeader>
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
                {sortedData.map((reading) => (
                    <TableRow key={reading.id}>
                    <TableCell className="font-medium">{reading.location}</TableCell>
                    <TableCell>{new Date(reading.date).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">{reading.concentration}</TableCell>
                    <TableCell>
                        <Badge variant="secondary" className={cn('capitalize', getRiskBadgeClass(reading.riskLevel))}>
                          {reading.riskLevel}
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
