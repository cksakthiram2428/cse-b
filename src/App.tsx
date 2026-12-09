import React, { useState, useEffect } from 'react';
import { ThreeBackground } from './components/ThreeBackground';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ScrollTriggeredDemo } from './components/ScrollTriggeredDemo';
import { ThreeDCardZoom } from './components/ThreeDCardZoom';
import { LayeredParallax } from './components/LayeredParallax';
import { ProjectsGallery } from './components/ProjectsGallery';
import { AchievementsSection } from './components/AchievementsSection';
import { ConvocationRsvpModal } from './components/ConvocationRsvpModal';
import { FeatureModals } from './components/FeatureModals';
import { McpInspectorModal } from './components/McpInspectorModal';
import { CookieBanner } from './components/CookieBanner';
import { LayeredRevealCurtain } from './components/ScrollMotionPrimitives';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { Student } from './types';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [activeFeature, setActiveFeature] = useState<string | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [aiSummaries, setAiSummaries] = useState<Record<string, string>>({});
  const [aiImages, setAiImages] = useState<Record<string, string>>({});
  const [reopenCookieBanner, setReopenCookieBanner] = useState(false);
  const [isUnknownRoute, setIsUnknownRoute] = useState(false);

  const [analyticsStats, setAnalyticsStats] = useState(() => {
    try {
      const saved = localStorage.getItem('apex_convocation_analytics');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage failure
    }
    return { pageViews: 1, projectViews: 0, aiGenerations: 0, rsvpCount: 0 };
  });

  useEffect(() => {
    const path = window.location.pathname;
    if (path !== '/' && path !== '/index.html') {
      setIsUnknownRoute(true);
    }

    setAnalyticsStats((prev: typeof analyticsStats) => {
      const next = { ...prev, pageViews: prev.pageViews + 1 };
      try {
        localStorage.setItem('apex_convocation_analytics', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleTrackEvent = (eventType: 'projectView' | 'aiGenerate' | 'rsvp') => {
    setAnalyticsStats((prev: typeof analyticsStats) => {
      const next = {
        ...prev,
        projectViews: eventType === 'projectView' ? prev.projectViews + 1 : prev.projectViews,
        aiGenerations: eventType === 'aiGenerate' ? prev.aiGenerations + 1 : prev.aiGenerations,
        rsvpCount: eventType === 'rsvp' ? prev.rsvpCount + 1 : prev.rsvpCount,
      };
      try {
        localStorage.setItem('apex_convocation_analytics', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  if (isUnknownRoute) {
    return (
      <div className="min-h-screen bg-[#0e100f] text-[#fffce1] flex items-center justify-center p-6">
        <ThreeBackground />
        <div className="relative z-10 max-w-lg w-full rounded-3xl liquid-glass-elevated p-10 text-center">
          <p className="font-mono-tabular text-xs uppercase tracking-widest text-[#e5c158] mb-3">
            404 · Route Not Found
          </p>
          <h1 className="font-display text-4xl font-bold text-white mb-4">Off the Convocation Stage</h1>
          <p className="text-sm text-[#e5e2d5] mb-8 leading-relaxed">
            The requested path does not exist in the Class of 2026 archive. Return to the main exhibition hall.
          </p>
          <button
            onClick={() => {
              window.history.replaceState({}, '', '/');
              setIsUnknownRoute(false);
            }}
            className="px-7 py-3 rounded-sm bg-[#e5c158] text-[#0e100f] font-semibold text-xs uppercase tracking-wider cursor-pointer"
          >
            Return to Exhibition
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0e100f] text-[#fffce1] selection:bg-[#e5c158] selection:text-[#0e100f] relative overflow-x-clip">
      {/* Short Editorial Preloader */}
      <Preloader onComplete={() => setPreloaderDone(true)} />

      {/* Stable Three.js 3D Background with Static Scroll-Driven Monument */}
      <ThreeBackground />

      {/* Clean 3-Zone Editorial Top Bar with Bespoke Logo */}
      <Navbar onOpenRsvp={() => setRsvpOpen(true)} onOpenFeature={setActiveFeature} />

      {/* Main Content Wrapper */}
      <main className="relative z-10 isolate pb-14">
        {/* Depth 1: Spacious Editorial Hero */}
        <LayeredRevealCurtain layerIndex={1} ready={preloaderDone} className="border-t-0">
          <Hero
            ready={preloaderDone}
            onOpenRsvp={() => setRsvpOpen(true)}
            onExploreProjects={() => {
              const el = document.getElementById('projects');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            onInspectFeatured={(student) => {
              handleTrackEvent('projectView');
              setSelectedStudent(student);
            }}
          />
        </LayeredRevealCurtain>

        {/* Depth 2: Editorial Manifesto Split */}
        <LayeredRevealCurtain layerIndex={2}>
          <LayeredParallax />
        </LayeredRevealCurtain>

        {/* Depth 3: Featured Systems with Media Switch */}
        <LayeredRevealCurtain layerIndex={3}>
          <ThreeDCardZoom
            onSelectStudent={(student) => {
              handleTrackEvent('projectView');
              setSelectedStudent(student);
            }}
          />
        </LayeredRevealCurtain>

        {/* Depth 4: Architecture Workflow Explorer */}
        <LayeredRevealCurtain layerIndex={4}>
          <ScrollTriggeredDemo />
        </LayeredRevealCurtain>

        {/* Depth 5: Futuristic Scroll-Driven 3D Project Showcase */}
        <LayeredRevealCurtain layerIndex={5} hasStickyChild>
          <ProjectsGallery
            aiSummaries={aiSummaries}
            aiImages={aiImages}
            onSelectStudent={setSelectedStudent}
            onTrackEvent={handleTrackEvent}
          />
        </LayeredRevealCurtain>

        {/* Depth 6: Summit Honors & Valedictorian Finale */}
        <LayeredRevealCurtain layerIndex={6}>
          <AchievementsSection />
        </LayeredRevealCurtain>
      </main>

      {/* Root-Level Overlay Modals & Cookie Banner */}
      <ProjectDetailModal
        student={selectedStudent}
        onClose={() => setSelectedStudent(null)}
        aiSummaries={aiSummaries}
        aiImages={aiImages}
        onSaveAiSummary={(studentId, summary) =>
          setAiSummaries((prev) => ({ ...prev, [studentId]: summary }))
        }
        onSaveAiImage={(studentId, imageUrl) =>
          setAiImages((prev) => ({ ...prev, [studentId]: imageUrl }))
        }
        onTrackEvent={handleTrackEvent}
      />
      <ConvocationRsvpModal
        isOpen={rsvpOpen}
        onClose={() => setRsvpOpen(false)}
        onRsvpSuccess={() => handleTrackEvent('rsvp')}
      />
      <FeatureModals
        activeFeature={activeFeature === 'mcp' ? null : activeFeature}
        onClose={() => setActiveFeature(null)}
        analyticsStats={analyticsStats}
        onOpenCookieBanner={() => setReopenCookieBanner(true)}
      />
      <McpInspectorModal isOpen={activeFeature === 'mcp'} onClose={() => setActiveFeature(null)} />
      <CookieBanner
        forceOpen={reopenCookieBanner}
        onDismiss={() => setReopenCookieBanner(false)}
      />
    </div>
  );
}
