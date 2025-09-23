import { Droplets, RadioTower } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center px-4 md:px-6">
        <div className="mr-4 flex items-center">
          <Droplets className="h-6 w-6 mr-2 text-primary" />
          <span className="font-bold">AquaVision Dashboard</span>
        </div>
        <nav className="flex items-center space-x-2 ml-auto">
          <Link href="/" className={cn(buttonVariants({ variant: pathname === '/' ? 'secondary' : 'ghost', size: 'sm' }))}>
              Static Report
          </Link>
           <Link href="/live" className={cn(buttonVariants({ variant: pathname === '/live' ? 'secondary' : 'ghost', size: 'sm' }), "flex items-center")}>
              <RadioTower className="mr-2 h-4 w-4 text-green-500" />
              Live Data
          </Link>
        </nav>
      </div>
    </header>
  );
}
