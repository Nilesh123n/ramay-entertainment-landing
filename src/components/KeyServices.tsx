import React, { useState } from 'react';
import { KEY_SERVICES } from '../data/content';
import { Mic, Globe, Bot, Search, Clapperboard, MessageSquare, ArrowUpRight, Check } from 'lucide-react';

interface KeyServicesProps {
  onOpenContact: (serviceName?: string) => void;
}

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'podcast-production': Mic,
  'ai-3d-website': Globe,
  'ai-agent-automation': Bot,
  'ai-search-ranking': Search,
  'ai-reels-video': Clapperboard,
  'meta-whatsapp-marketing': MessageSquare,
};

type FilterKey = 'all' | 'ai-web' | 'production-growth';

export const KeyServices: React.FC<KeyServicesProps> = ({ onOpenContact }) => {
  const [filter, setFilter] = useState<FilterKey>('all');

  const filteredServices = KEY_SERVICES.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'ai-web') {
      return ['ai-3d-website', 'ai-agent-automation', 'ai-search-ranking'].includes(item.id);
    }
    return ['podcast-production', 'ai-reels-video', 'meta-whatsapp-marketing'].includes(item.id);
  });

  return (
    <section id="key-services" className="py-16 lg:py-24 bg-white border-b border-sky-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-wider text-sky-600 mb-2">
              Studio, AI & Digital Growth Solutions
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight font-heading text-balance">
              Our Key Services
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
              Future-ready production, interactive 3D web experiences, AI automation, and high-conversion growth marketing engineered under one integrated roof.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div className="inline-flex items-center gap-1 p-1 bg-sky-50/80 border border-sky-200/80 rounded-xl self-start lg:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'all'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              All 6 Services
            </button>
            <button
              type="button"
              onClick={() => setFilter('ai-web')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'ai-web'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              AI & Web Systems
            </button>
            <button
              type="button"
              onClick={() => setFilter('production-growth')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'production-growth'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              Production & Ads
            </button>
          </div>
        </div>

        {/* 6 Key Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => {
            const Icon = SERVICE_ICONS[service.id] || Globe;
            return (
              <article
                key={service.id}
                className="bg-white rounded-2xl border border-sky-100 hover:border-sky-300 p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-all group"
              >
                <div>
                  {/* Unboxed Typographic Metadata Header */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-100 text-sky-600 flex items-center justify-center group-hover:bg-sky-600 group-hover:text-white group-hover:border-sky-600 transition-colors shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                      <span className="font-mono font-bold text-sky-600 tabular-nums">{service.number}.</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.category}</span>
                    </div>
                  </div>

                  {/* Service Title */}
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-sky-600 transition-colors font-heading">
                    {service.title}
                  </h3>

                  {/* Full Exact Summary */}
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {service.summary}
                  </p>

                  {/* Deliverable Highlights */}
                  <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-700">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Footer */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">
                    Custom Brand Package
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenContact(service.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-sky-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Get Started</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
