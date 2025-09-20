import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
} from '@/components/ui/alert-dialog';
import { Button } from '../ui/button';

type HealthModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function HealthModal({ isOpen, onClose }: HealthModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 modal-animate-enter">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-lg w-full relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 hover:text-slate-800 text-2xl">&times;</button>
        <h3 className="text-2xl font-bold text-slate-800 mb-4">Potential Health Hazards & Mitigation</h3>
        <div className="space-y-4 text-slate-600">
          <p>Microplastics can absorb and release harmful chemicals, posing potential risks to ecosystems and human health. Ingested particles may accumulate in tissues and could lead to inflammation, oxidative stress, and disruption of bodily systems.</p>
          <h4 className="font-bold">Mitigation Strategies:</h4>
          <ul className="list-disc list-inside space-y-1">
            <li>Reduce single-use plastics and choose reusable alternatives.</li>
            <li>Support proper waste management and robust recycling programs.</li>
            <li>Avoid products containing microbeads (e.g., some cosmetics).</li>
            <li>Consider using water filters certified to remove microplastics.</li>
          </ul>
        </div>
        <div className="mt-6 flex justify-end">
            <Button onClick={onClose}>Close</Button>
        </div>
      </div>
    </div>
  );
}
