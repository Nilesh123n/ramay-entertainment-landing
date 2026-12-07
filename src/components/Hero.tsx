import React from 'react';
import { CORE_STATS, BRAND_POSITIONING } from '../data/content';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onOpenContact: () => void;
  onExploreServices: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact, onExploreServices }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-50/70 via-white to-white pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-sky-100/70">
      {/* Decorative Sky Blue subtle ambient highlights */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-sky-200/30 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute -bottom-20 left-10 w-80 h-80 bg-sky-100/40 rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Subtitle / Regional Trust Marker */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-sky-200/80 shadow-xs text-xs font-semibold text-sky-800 mb-6">
          <span>Central India's Fastest Growing Entertainment Network</span>
          <span className="text-sky-300">|</span>
          <span className="text-slate-600 font-normal">Pan-India Media Distribution</span>
        </div>

        {/* Core Value Proposition */}
        <div className="max-w-4xl space-y-6">
          <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-slate-900 leading-[1.1] font-heading text-balance">
            India’s Integrated <span className="text-sky-600 underline decoration-sky-300 decoration-wavy decoration-2 underline-offset-8">Media Distribution</span> Network
          </h1>

          <p className="text-lg sm:text-xl text-slate-700 leading-relaxed max-w-3xl">
            We help brands build strong <strong className="font-semibold text-slate-900">Pan-India visibility, reach, and presence</strong> through a unified media ecosystem designed for modern business growth. We do not offer isolated promotion — we provide a complete multiplatform media distribution solution from Central India to across the nation.
          </p>

          {/* Quick Multiplatform Capabilities bullets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm text-slate-700 max-w-3xl">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
              <span>Web Series & TV Serials Production</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
              <span>Music Albums & Multiplatform Release</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
              <span>Film Promotion & Direct PR Engine</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
              <span>3,000+ Cinema Screens & 16+ OTT Platforms</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              onClick={onOpenContact}
              className="px-6 py-3.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-500 active:bg-sky-700 rounded-xl shadow-md shadow-sky-600/25 transition-all flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>Launch Pan-India Campaign</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onExploreServices}
              className="px-6 py-3.5 text-sm font-semibold text-slate-700 hover:text-sky-700 bg-white hover:bg-sky-50 border border-slate-200 hover:border-sky-300 rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Explore 9 Media Channels</span>
            </button>
          </div>

          {/* Tagline Positioning Banner */}
          <div className="pt-4 border-t border-slate-200/80">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
              <span className="font-semibold text-sky-700">Positioning:</span>
              <span className="italic text-slate-800">“{BRAND_POSITIONING}”</span>
            </div>
          </div>
        </div>

        {/* Full-width Core Metrics Strip */}
        <div className="mt-14 pt-8 border-t border-sky-100 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {CORE_STATS.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white/80 p-4 rounded-xl border border-sky-100/80 shadow-xs hover:border-sky-300 transition-colors"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-sky-600 font-mono tabular-nums tracking-tight">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-slate-900 mt-1">
                {stat.label}
              </div>
              <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
