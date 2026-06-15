/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Compass, Ship, Wind, Award, Shield, User } from 'lucide-react';

export default function AboutSection() {
  return (
    <div className="space-y-12 py-8" id="about-section-root">
      
      {/* Page Title */}
      <div className="border-b border-slate-800 pb-6 text-center lg:text-left">
        <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-white tracking-tight">
          About Bill Carslake
        </h2>
        <p className="text-sm font-sans text-slate-400 font-light mt-1">
          Biography, musical philosophy, and ecological expedition history.
        </p>
      </div>

      {/* Main Two Column Profile Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left: Bio Column */}
        <div className="lg:col-span-8 space-y-6">
          <div className="space-y-4">
            <h3 className="text-2xl font-serif text-white font-medium">Composer, Conductor &amp; Environmentalist</h3>
            
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans font-light">
              Bill Carslake&apos;s artistic practice sits at the intersection of music, nature, and physical adventure. He composes music inspired by extensive field study, frequently collaborating with authors, climbers, poets, scientists, and traditional shipwrights to create multi-sensory responses to natural landscapes.
            </p>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans font-light">
              A passionate mountaineer and traditional sailor, Bill relies on physical engagement with environments—such as the remote glacier shelves of East Greenland or the wind-swept plateaus of the Scottish Cairngorms—to inform the rhythmic, structural, and atmospheric choices in his acoustic scores.
            </p>

            <p className="text-sm text-slate-300 leading-relaxed font-sans font-light">
              Beyond composition, Bill maintains an active, multi-genre conducting schedule, leading orchestras and ensembles in concert halls, historic vaults, and site-specific outdoor settings across the United Kingdom and Europe.
            </p>
          </div>

          {/* Core Values grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl text-center space-y-2">
              <Compass className="h-6 w-6 text-cyan-400 mx-auto" />
              <h4 className="font-serif text-sm text-white font-medium">Fieldwork Method</h4>
              <p className="text-xs text-slate-400 font-sans font-light">
                Documenting environments through drawings, altitude maps, and atmospheric frequencies.
              </p>
            </div>
            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl text-center space-y-2">
              <Shield className="h-6 w-6 text-indigo-400 mx-auto" />
              <h4 className="font-serif text-sm text-white font-medium">Period Instruments</h4>
              <p className="text-xs text-slate-400 font-sans font-light">
                Utilizing baroque orchestra players to generate unique, raw microtonal colors.
              </p>
            </div>
            <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl text-center space-y-2">
              <Wind className="h-6 w-6 text-teal-400 mx-auto" />
              <h4 className="font-serif text-sm text-white font-medium">Ecological Silt</h4>
              <p className="text-xs text-slate-400 font-sans font-light">
                Composing pieces that explore environmental topics like glacier degradation and hare preservation.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Guild of Ships & Photo Credit sidebar */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Aesthetic Placeholder Avatar representing Bill */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center space-y-4">
            <div className="h-28 w-28 bg-gradient-to-tr from-slate-950 to-slate-800 rounded-full mx-auto flex items-center justify-center border-2 border-slate-700 shadow-inner">
              <User className="h-12 w-12 text-slate-400" />
            </div>
            <div className="space-y-1">
              <h4 className="text-base font-serif text-white font-semibold">Bill Carslake</h4>
              <p className="text-xs font-mono text-cyan-400 uppercase tracking-widest">Composer &amp; Conductor</p>
            </div>
            <p className="text-xs text-slate-400 font-sans font-light leading-relaxed">
              Based in the United Kingdom, traveling regularly for mountaineering, traditional sailing, and orchestrations.
            </p>
          </div>

          {/* Guild of Ships Card */}
          <div className="bg-gradient-to-b from-[#162235] to-[#0f172a] border border-cyan-500/20 rounded-2xl p-6 space-y-4">
            <div className="flex items-center space-x-2 text-cyan-400 font-serif font-semibold text-lg">
              <Ship className="h-5 w-5" />
              <span>Guild of Ships</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-sans font-light">
              Bill is the co-founder of <strong>Guild of Ships</strong>, a fully sustainable bookings and circular economy platform for traditional wind-sail travel. This collaborative endeavor organizes sailing cruises that connect maritime heritage, climate research, and site-specific artistic exhibits.
            </p>
            <div className="pt-2 border-t border-slate-800/80">
              <a
                href="https://guildofships.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono font-medium text-cyan-400 hover:underline flex items-center space-x-1"
              >
                <span>Visit Guild of Ships platform</span>
                <Compass className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
