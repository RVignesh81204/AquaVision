'use client';

import { useEffect, useRef, useState } from 'react';
import { Scene1 } from '@/components/report/scene1';
import { Scene2 } from '@/components/report/scene2';
import { Scene3 } from '@/components/report/scene3';
import { Scene4 } from '@/components/report/scene4';
import { Scene5 } from '@/components/report/scene5';
import { Scene6 } from '@/components/report/scene6';
import { Scene7 } from '@/components/report/scene7';
import { Scene8 } from '@/components/report/scene8';
import { HealthModal } from '@/components/report/health-modal';

type Section = {
  id: string;
  title: string;
  component: React.ReactNode;
};

const sections: Section[] = [
  { id: 'scene1', title: 'The Problem', component: <Scene1 /> },
  { id: 'scene2', title: 'Collecting', component: <Scene2 /> },
  { id: 'scene3', title: 'Preparing', component: <Scene3 /> },
  { id: 'scene4', title: 'Optical Scan', component: <Scene4 /> },
  { id: 'scene5', title: 'AI Analysis', component: <Scene5 /> },
  { id: 'scene6', title: 'Concentration', component: <Scene6 /> },
  { id: 'scene7', title: 'Dashboard', component: <Scene7 /> },
  { id: 'scene8', title: 'Conclusion', component: <Scene8 /> },
];

export default function ReportPage() {
  const [activeSection, setActiveSection] = useState('scene1');
  const [isModalOpen, setModalOpen] = useState(false);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      sectionRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  return (
    <div className="bg-slate-50 scroll-smooth">
      <nav className="fixed top-1/2 right-4 transform -translate-y-1/2 z-50 hidden md:block">
        <ul className="space-y-3">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                title={section.title}
                className={`nav-dot block w-3 h-3 rounded-full transition ${
                  activeSection === section.id ? 'bg-blue-500' : 'bg-slate-300'
                } hover:bg-blue-500`}
              />
            </li>
          ))}
        </ul>
      </nav>

      <main>
        {sections.map((section, index) => (
          <section
            key={section.id}
            id={section.id}
            ref={(el) => (sectionRefs.current[index] = el)}
            data-title={section.title}
            className={`report-section ${section.id}`}
          >
            {section.id === 'scene7' ? (
              <Scene7 onOpenModal={() => setModalOpen(true)} />
            ) : (
              section.component
            )}
          </section>
        ))}
      </main>

      <HealthModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
