/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Section } from '../types';
import { Play, ArrowRight, MapPin, Sparkles, Compass, ShieldAlert, Quote } from 'lucide-react';
import { motion } from 'motion/react';

interface HomeSectionProps {
  setSection: (sec: Section) => void;
  playTrackDirectly: (type: 'glacier' | 'icicle' | 'hare') => void;
}

export default function HomeSection({ setSection, playTrackDirectly }: HomeSectionProps) {
  return (
    <div className="space-y-16 py-8" id="home-section-container">
      
      {/* Immersive Artistic Hero Segment */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-950 border border-slate-800 text-white min-h-[500px] flex items-center">
        {/* Dynamic Abstract Glacier Background */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/60 via-slate-950 to-slate-950 pointer-events-none" />
        
        {/* Generative Mountain Lines SVG decoration */}
        <div className="absolute bottom-0 inset-x-0 h-48 pointer-events-none opacity-20">
          <svg className="w-full h-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path
              fill="#38bdf8"
              fillOpacity="1"
              d="M0,224L48,208C96,192,192,160,288,144C384,128,480,128,576,149.3C672,171,768,213,864,224C960,235,1056,213,1152,181.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            ></path>
          </svg>
        </div>

        <div className="relative max-w-4xl mx-auto px-6 py-16 text-center space-y-8 z-10">
          <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-400/20 px-3 py-1 rounded-full text-xs font-mono text-cyan-400 uppercase tracking-widest">
            <Sparkles className="h-3 w-3 animate-pulse text-cyan-400" />
            <span>Featured Multi-Art Collaboration</span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-semibold tracking-tight leading-tight">
            The Singing Glacier
          </h2>

          <p className="text-lg sm:text-xl font-sans text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
            A collaborative response to glaciers in East Greenland, synthesizing orchestral music, poetry, and film into a unique sensory expedition.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <button
              onClick={() => {
                setSection('listen');
                playTrackDirectly('glacier');
              }}
              className="w-full sm:w-auto px-6 py-3.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl font-medium tracking-wide flex items-center justify-center space-x-2 shadow-lg shadow-cyan-500/20 active:scale-95 transition-all text-sm cursor-pointer"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Listen &amp; Experience Project</span>
            </button>
            <button
              onClick={() => setSection('listen')}
              className="w-full sm:w-auto px-6 py-3.5 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-white rounded-xl font-medium tracking-wide flex items-center justify-center space-x-2 active:scale-95 transition-all text-sm cursor-pointer"
            >
              <span>Explore Visualizers</span>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </button>
          </div>
        </div>
      </section>

      {/* Main Narrative Structure: Grid of content */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="home-expedition-details">
        
        {/* Left column: Expedition narrative */}
        <div className="lg:col-span-8 space-y-8">
          <div className="space-y-4">
            <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest block font-bold">
              01 / Arctic Fieldwork
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif text-slate-100 font-semibold tracking-tight">
              A Wilderness Synthesis
            </h3>
            <p className="text-base text-slate-300 leading-relaxed font-sans font-light">
              In 2016, Bill went to East Greenland with the award-winning poet Helen Mort for a climbing expedition with Matt and Helen Spenceley of{' '}
              <a 
                href="https://www.greenlandmountainguides.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-cyan-400 underline hover:text-cyan-300"
              >
                Pirhuk – Greenland Mountain Guides
              </a>
              . They were joined by the talented film-maker Richard Jones. 
            </p>
            <p className="text-base text-slate-300 leading-relaxed font-sans font-light">
              The Singing Glacier is a culmination of this journey, combining instrumental music composed by Bill Carslake, poetry written and read by Helen Mort, and film material captured during the ascent by Richard and others in the team.
            </p>
          </div>

          {/* Orchestral Scores section */}
          <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800 space-y-4">
            <h4 className="text-sm font-bold uppercase text-indigo-400 tracking-wider font-mono">
              Scoring Configurations
            </h4>
            <p className="text-sm text-slate-300 font-light font-sans">
              Designed as a versatile, living composition, the score has been arranged across three different orchestrations:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                <span className="text-xs text-cyan-400 font-bold font-mono">01</span>
                <p className="text-xs text-white font-semibold mt-1">12-Player Baroque Orchestra</p>
              </div>
              <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                <span className="text-xs text-cyan-400 font-bold font-mono">02</span>
                <p className="text-xs text-white font-semibold mt-1">4-Player Baroque Ensemble</p>
              </div>
              <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                <span className="text-xs text-cyan-400 font-bold font-mono">03</span>
                <p className="text-xs text-white font-semibold mt-1">Modern Violin &amp; Piano</p>
              </div>
            </div>
          </div>

          {/* Exhibition history & broadcasts */}
          <div className="space-y-4">
            <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest block font-bold">
              02 / Reception &amp; Place Writing
            </span>
            <h3 className="text-2xl font-serif text-slate-100 font-semibold tracking-tight">
              Performances &amp; Broadcast History
            </h3>
            <p className="text-sm text-slate-300 font-light">
              This response to Greenland’s wilderness has resonated across primary UK arts networks, establishing itself as a premier piece in the <strong>Pieces from Places</strong> series.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {[
                { name: 'Poetry in Aldeburgh', theme: 'bg-indigo-500/10 text-indigo-300' },
                { name: 'Totally Thames Festival', theme: 'bg-blue-500/10 text-blue-300' },
                { name: 'Daniel Corkery Summer School', theme: 'bg-teal-500/10 text-teal-300' },
                { name: '2017 MMU Place Writing Festival', theme: 'bg-emerald-500/10 text-emerald-300' },
                { name: "MMU 'RAH! Podcast'", theme: 'bg-purple-500/10 text-purple-300' },
                { name: "BBC Radio 3's 'Unclassified'", theme: 'bg-rose-500/10 text-rose-300' },
              ].map((perf, index) => (
                <span
                  key={index}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-800 ${perf.theme}`}
                >
                  {perf.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Interactive metadata block / Expedition Log */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Expedition Log Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl">
            <div className="flex items-center space-x-3 text-cyan-400 font-serif text-lg font-medium border-b border-slate-800 pb-3">
              <Compass className="h-5 w-5" />
              <span>Expedition Log</span>
            </div>

            <div className="space-y-4 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">YEAR</span>
                <span className="text-slate-200">2016</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">REGION</span>
                <span className="text-slate-200">East Greenland</span>
              </div>
              <div className="flex justify-between bg-slate-950/60 p-2 rounded border border-slate-800/60">
                <span className="text-slate-500">LATITUDE</span>
                <span className="text-slate-300 font-semibold">65.6133° N</span>
              </div>
              <div className="flex justify-between bg-slate-950/60 p-2 rounded border border-slate-800/60">
                <span className="text-slate-500">LONGITUDE</span>
                <span className="text-slate-300 font-semibold">37.6367° W</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">CREW</span>
                <span className="text-slate-200 text-right">Bill Carslake, Helen Mort,<br />Richard Jones, Matt &amp; Helen Spenceley</span>
              </div>
            </div>

            {/* Quote of Poetry */}
            <div className="pt-4 border-t border-slate-800 space-y-3">
              <Quote className="h-6 w-6 text-indigo-400 opacity-60" />
              <blockquote className="text-sm font-sans italic text-slate-300 leading-relaxed font-light">
                &ldquo;We took the grid off the mountain. In East Greenland, there is no language for back or front, north or south. Only shoreward or inland. Only ice.&rdquo;
              </blockquote>
              <cite className="block text-xs uppercase tracking-wider font-mono text-slate-500 not-italic">
                — Helen Mort, Greenland Diary
              </cite>
            </div>
          </div>

          {/* Quick Nav Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-center space-y-4">
            <p className="text-xs font-mono text-cyan-400">EXPEDITION AUDIO AVAILABLE</p>
            <h5 className="font-serif text-lg text-white font-medium">Have you listened to Bill&apos;s compositions?</h5>
            <p className="text-xs text-slate-400 font-sans font-light">
              Experience the atmospheric cello, glockenspiel, violin notes, and field ambient poetry recording.
            </p>
            <button
              onClick={() => setSection('listen')}
              className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-cyan-400 font-medium font-sans rounded-xl border border-slate-700/60 flex items-center justify-center space-x-1 cursor-pointer transition-colors"
            >
              <span>Go to Audio Library</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

        </div>
      </section>

      {/* Embedded Quote Poster section */}
      <section className="bg-blue-950/20 rounded-2xl border border-blue-900/30 p-8 sm:p-12 text-center max-w-4xl mx-auto space-y-6" id="artistic-quote-block">
        <h4 className="text-xs tracking-widest text-[#a5b4fc] font-mono uppercase font-semibold">Fieldwork Philosophy</h4>
        <p className="text-xl sm:text-2xl font-serif text-slate-100 font-light italic leading-relaxed">
          &ldquo;Climbing is like composition. You pick a line, you map the structure, you experience the physical presence of the rock, the snow, and the absolute silence. In composing, we are just giving that silence a voice.&rdquo;
        </p>
        <div className="text-xs font-mono text-slate-400">
          — BILL CARSLAKE, MOUNTAIN MUSINGS
        </div>
      </section>

    </div>
  );
}
