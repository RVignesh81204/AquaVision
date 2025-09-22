'use client';
import { useEffect, useRef } from 'react';
import { Chart } from 'chart.js/auto';

type PlasticsChartProps = {
    data: {
        'Polyethylene (PE)': number;
        'Polypropylene (PP)': number;
        'PET': number;
        'Polystyrene (PS)': number;
        'Other': number;
    }
};

export function PlasticsChart({ data }: PlasticsChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartInstanceRef = useRef<Chart | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
    }
    
    const chartData = Object.values(data);
    const chartLabels = Object.keys(data);
    const total = chartData.reduce((a, b) => a + b, 0);
    const percentages = chartData.map(count => total > 0 ? (count / total) * 100 : 0);

    chartInstanceRef.current = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: chartLabels,
        datasets: [
          {
            label: '% of identified polymers',
            data: percentages,
            backgroundColor: [
              'rgba(59, 130, 246, 0.7)',
              'rgba(16, 185, 129, 0.7)',
              'rgba(249, 115, 22, 0.7)',
              'rgba(239, 68, 68, 0.7)',
              'rgba(107, 114, 128, 0.7)',
            ],
            borderColor: [
              'rgba(59, 130, 246, 1)',
              'rgba(16, 185, 129, 1)',
              'rgba(249, 115, 22, 1)',
              'rgba(239, 68, 68, 1)',
              'rgba(107, 114, 128, 1)',
            ],
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: 'y',
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            callbacks: {
              label: function (context) {
                return `${context.dataset.label}: ${context.raw.toFixed(1)}%`;
              },
            },
          },
        },
        scales: {
          x: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Percentage (%)',
            },
            ticks: {
                callback: function(value) {
                    return value + '%'
                }
            }
          },
        },
      },
    });

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
    };
  }, [data]);

  return <canvas ref={canvasRef}></canvas>;
}
