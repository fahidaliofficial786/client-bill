/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Compass, Sparkles, Star, Users } from 'lucide-react';

export default function ConductingSection() {
  const ensembles = [
    {
      name: 'Farnborough Symphony Orchestra',
      role: 'Principal Guest Conductor (Mountain Hare Premiere)',
      desc: 'Collaborated on the full symphonic realization of Arctic-inspired scores, presenting innovative orchestration techniques and ecological narratives.',
    },
    {
      name: 'Baroque Ensembles for The Singing Glacier',
      role: 'Artistic Director & Conductor',
      desc: 'Conducted premier performances in Aldeburgh and Thames Festivals across 4-player and 12-player ensembles, playing period baroque instruments.',
    },
    {
      name: 'Guild of Ships Orchestral Project',
      role: 'Conductor & Seamanship Organizer',
      desc: 'Orchestrating musical events integrated into maritime sail cruises alongside wilderness geologists and environmental scholars.',
    },
  ];

  const repertoireFocus = [
    { category: 'Contemporary Site-Specific', items: ['Bill Carslake (Pieces from Places)', 'Helen Mort (Spoken Poetry Orchestrations)', 'New Environmental Commissions'] },
    { category: 'Baroque & Early Classical', items: ['J.S. Bach', 'Vivaldi Concertos', 'Period Instrument Orchestrations'] },
    { category: 'Romantic & Symphonic', items: ['Sibelius (Tone Poems)', 'Beethoven Symphonies', 'Vaughan Williams (Pastoral works)'] },
  ];

  return (
    <div className="space-y-12 py-8" id="conducting-section-root">
      
      {/* Page Title */}
      <div className="border-b border-slate-800 pb-6 text-center lg:text-left">
        <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-white tracking-tight">
          Conducting Career
        </h2>
        <p className="text-sm font-sans text-slate-400 font-light mt-1">
          Bill maintains a busy conducting career, bringing classic symphonies and modern ecological works to life.
        </p>
      </div>

      {/* Main Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left: Biography of conducting */}
        <div className="lg:col-span-7 space-y-6">
          <h3 className="text-xl font-serif text-white font-medium">Orchestral Leadership &amp; Direction</h3>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans font-light">
            Complementing his composition, Bill&apos;s work on the podium is highly physical, informed by his experience climbing mountains and navigating open oceans as a traditional sailor. He views the orchestra as a collaborative crew, working to harness the specific strengths of individual musicians and period acoustics.
          </p>
          <p className="text-sm text-slate-300 leading-relaxed font-sans font-light">
            With specialties ranging from baroque ensembles performing on period instruments to full-scale modern symphony orchestras, Bill&apos;s rehearsals are characterized by a search for organic rhythmic weight, atmospheric texture, and expressive clarity.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-start space-x-3">
              <Users className="h-5 w-5 text-cyan-400 mt-1 shrink-0" />
              <div>
                <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider font-semibold">Collaborative Spirit</h4>
                <p className="text-xs text-slate-300 font-sans font-light mt-1">Focusing on cross-genre ensembles incorporating film, sound effects, and poets.</p>
              </div>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-start space-x-3">
              <Compass className="h-5 w-5 text-indigo-400 mt-1 shrink-0" />
              <div>
                <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider font-semibold">Fieldwork Driven</h4>
                <p className="text-xs text-slate-300 font-sans font-light mt-1">Bringing wilderness research Directly into interpretation on the podium.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Ensembles list */}
        <div className="lg:col-span-5 bg-slate-900/40 border border-slate-800 p-6 rounded-2xl space-y-6">
          <h3 className="text-lg font-serif text-white font-medium border-b border-slate-800 pb-2">Active Affiliations</h3>
          <div className="space-y-4">
            {ensembles.map((ens, index) => (
              <div key={index} className="space-y-1">
                <h4 className="text-sm font-semibold text-white">{ens.name}</h4>
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">{ens.role}</span>
                <p className="text-xs text-slate-400 leading-relaxed font-sans font-light">{ens.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Showcase Repertoire */}
      <div className="pt-8 border-t border-slate-800/60 space-y-6">
        <div className="text-center">
          <h3 className="text-xl font-serif text-white font-medium">Repertoire Focus</h3>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-mono">Specialized Interpretive Areas</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {repertoireFocus.map((rep, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800/80 p-5 rounded-2xl space-y-3">
              <div className="flex items-center space-x-2 text-indigo-400">
                <Star className="h-4 w-4 fill-indigo-400/20" />
                <h4 className="text-sm font-mono uppercase tracking-wider text-slate-200 font-bold">{rep.category}</h4>
              </div>
              <ul className="space-y-1.5 font-sans text-xs text-slate-400 font-light list-disc list-inside">
                {rep.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
