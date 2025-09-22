'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';

type FilterType = 'red' | 'green' | 'blue' | null;

export function Scene4() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterType>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImageUrl(e.target?.result as string);
        setActiveFilter(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const getFilterClass = () => {
    if (!activeFilter) return '';
    return `filter-${activeFilter}`;
  };

  return (
    <div className="text-center max-w-4xl mx-auto w-full">
      <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
        Capturing Optical Signatures
      </h2>
      <p className="text-lg md:text-xl text-slate-600 mt-2 mb-8">
        Upload an image of your sample, then use the light filters to see how particles react.
      </p>

      <div className="relative w-full max-w-lg mx-auto bg-slate-200 rounded-lg aspect-video mb-6 card-shadow overflow-hidden flex items-center justify-center">
        {imageUrl ? (
          <>
            <Image
              src={imageUrl}
              alt="Uploaded sample"
              layout="fill"
              className="w-full h-full object-cover"
            />
            <div className={`image-filter-overlay ${getFilterClass()}`}></div>
          </>
        ) : (
          <div className="text-slate-500">
             <Image
                src="/microplastic-scan.jpg"
                alt="Optical scan of microplastics on a filter"
                width={1024}
                height={576}
                className="w-full h-full object-cover opacity-50"
                data-ai-hint="microscope particles"
            />
             <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30">
                <p className="text-white mb-4">Upload an image to begin scanning</p>
                <Button onClick={triggerFileUpload}>
                    <Upload className="mr-2 h-4 w-4" />
                    Upload Image
                </Button>
            </div>
          </div>
        )}
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImageUpload}
        accept="image/*"
        className="hidden"
      />

      <div className="flex justify-center gap-4">
        <Button
          variant={activeFilter === null ? 'default' : 'outline'}
          onClick={() => setActiveFilter(null)}
        >
          White Light
        </Button>
        <Button
          variant={activeFilter === 'red' ? 'default' : 'outline'}
          onClick={() => setActiveFilter('red')}
          className="hover:bg-red-500/20"
        >
          Red Light
        </Button>
        <Button
          variant={activeFilter === 'green' ? 'default' : 'outline'}
          onClick={() => setActiveFilter('green')}
          className="hover:bg-green-500/20"
        >
          Green Light
        </Button>
        <Button
          variant={activeFilter === 'blue' ? 'default' : 'outline'}
          onClick={() => setActiveFilter('blue')}
          className="hover:bg-blue-500/20"
        >
          Blue Light
        </Button>
      </div>
    </div>
  );
}
