import { Droplets } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center px-4 md:px-6">
        <div className="mr-4 flex items-center">
          <Droplets className="h-6 w-6 mr-2 text-primary" />
          <span className="font-bold">AquaVision Dashboard</span>
        </div>
      </div>
    </header>
  );
}
