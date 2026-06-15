/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Composition } from '../types';
import { Award, Layers, Target, HelpCircle, ArrowUpRight } from 'lucide-react';

export default function WorksSection() {
  const compositions: Composition[] = [
    {
      id: 'singing-glacier',
      title: 'The Singing Glacier',
      year: '2016',
      orchestration: '12-player Baroque Orchestra / 4-player Baroque Orchestra / Violin & Piano',
      description:
        'A multidisciplinary collaborative work inspired by a climbing expedition in East Greenland. Combines instrumental music, spoken word poetry, and film.',
      performances: [
        'Poetry in Aldeburgh',
        'Totally Thames Festival',
        'Daniel Corkery Summer School',
        "Manchester Metropolitan University 'Place Writing Festival'",
        "BBC Radio 3's 'Unclassified'",
      ],
      featured: true,
    },
    {
      id: 'icicle',
      title: 'Icicle',
      year: '2016',
      orchestration: 'Violin, Viola & Keyed Glockenspiel',
      description:
        'A miniature acoustic piece written for the crowdfunding campaign for The Singing Glacier. Explores glacial freeze states and microtonal bell timbres.',
      performances: ['St John’s Smith Square crowdfunding presentation', 'Private Arctic Trust salons'],
    },
    {
      id: 'mountain-hare',
      title: 'Mountain Hare',
      year: '2018/19',
      orchestration: 'Full Orchestra (minus trombones & tuba)',
      description:
        'A Finzi Scholarship project. Commissioned following solo camping trips researching mountain hares in the Cairngorms, Scotland. Explores the speed, camouflage, and habitat of the hare.',
      performances: ['Farnborough Symphony Orchestra premiere', 'Cairngorms National Park educational project'],
      featured: true,
    },
    {
      id: 'phytoplankton-faroes',
      title: 'Voyage to the Faroes (In Progress)',
      year: '2025/2026',
      orchestration: 'Chamber Ensemble & Electronics',
      description:
        'A current project in research, inspired by phytoplankton and viking ships, setting sail for a voyage to the Faroe Islands to investigate maritime heritage and ocean health.',
      performances: ['Guild of Ships maritime presentation (forthcoming)'],
    },
    {
      id: 'pieces-from-places',
      title: 'Pieces from Places Series',
      year: '2015 - Present',
      orchestration: 'Various Site-Specific Ensembles',
      description:
        'An ongoing series of compositions that act as response systems to wilderness geologies and ecosystems, mapping geography directly into pitch classes and rhythms.',
      performances: ['Wilderness Festival lectures', 'Ecological symposia around the UK'],
    },
  ];

  return (
    <div className="space-y-12 py-8" id="works-section-container">
      
      {/* Page Title Block */}
      <div className="border-b border-slate-800 pb-6 text-center lg:text-left">
        <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-white tracking-tight">
          Catalogue of Compositions
        </h2>
        <p className="text-sm font-sans text-slate-400 font-light mt-1">
          Explore Bill Carslake&apos;s site-specific compositions, pieces from places, and orchestral scores.
        </p>
      </div>

      {/* Grid containing composition blocks */}
      <div className="space-y-8" id="composition-catalogue-list">
        {compositions.map((comp) => (
          <div
            key={comp.id}
            id={`comp-row-${comp.id}`}
            className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 relative overflow-hidden group
              ${comp.featured 
                ? 'bg-slate-900 border-indigo-500/30 shadow-lg shadow-indigo-950/20' 
                : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-800'
              }`}
          >
            {comp.featured && (
              <div className="absolute top-0 right-0 bg-indigo-500 text-slate-950 px-3 py-1 text-[9px] font-mono font-bold uppercase tracking-wider rounded-bl-xl flex items-center space-x-1">
                <Target className="h-3 w-3" />
                <span>Featured Work</span>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Year & Title Column */}
              <div className="lg:col-span-4 space-y-2">
                <span className="font-mono text-xs text-indigo-400 block font-bold">
                  {comp.year}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif text-white group-hover:text-cyan-400 transition-colors">
                  {comp.title}
                </h3>
                <div className="font-mono text-[10px] text-slate-500 pt-1">
                  CAT: BC-{comp.id.toUpperCase().slice(0, 6)}
                </div>
              </div>

              {/* Instrumentation & Description Column */}
              <div className="lg:col-span-8 space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">
                    Instrumentation
                  </span>
                  <p className="text-xs sm:text-sm font-sans font-medium text-slate-200">
                    {comp.orchestration}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">
                    Focus &amp; Narrative
                  </span>
                  <p className="text-sm font-sans text-slate-300 font-light leading-relaxed">
                    {comp.description}
                  </p>
                </div>

                {/* Performance venues timeline list */}
                <div className="pt-2">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1.5">
                    Select Presentations &amp; Recordings
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {comp.performances.map((perf, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 bg-slate-950 text-slate-400 text-[10px] rounded border border-slate-800/60 font-sans"
                      >
                        {perf}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Commission Information block */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-4 max-w-2xl mx-auto" id="commission-info">
        <HelpCircle className="h-8 w-8 mx-auto text-cyan-400 animate-pulse" />
        <h4 className="text-lg font-serif text-white font-medium">Interested in a Collaboration or Commission?</h4>
        <p className="text-xs sm:text-sm text-slate-300 font-light font-sans max-w-lg mx-auto leading-relaxed">
          Bill Carslake frequently collaborates with authors, climbers, poets, scientists, and traditional shipwrights. If you have a site-specific installation, festival booking, or orchestral proposal, please reach out.
        </p>
      </div>

    </div>
  );
}
