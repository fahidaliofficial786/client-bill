/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ScheduleEvent } from '../types';
import { Calendar, MapPin, Award, Plus, Compass } from 'lucide-react';

export default function ScheduleSection() {
  const scheduleEvents: ScheduleEvent[] = [
    {
      id: 'faroes-expedition-2026',
      title: 'Voyage to the Faroes (Pre-Departure Presentation)',
      role: 'Presenter & Composer',
      venue: 'Guild of Ships Maritime Lecture Series',
      date: 'September 12, 2026',
      description: 'Discussing the upcoming fieldwork voyage to the Faroe Islands focusing on phytoplankton, traditional rigging, and acoustic geography.',
      location: 'Bristol Harbour Trust, UK',
    },
    {
      id: 'totally-thames',
      title: 'The Singing Glacier (Acoustic Concert)',
      role: 'Conductor & Presenter',
      venue: 'Totally Thames Festival Showcase',
      date: 'September 2025',
      description: 'Performed with the 4-player Baroque Orchestra, complete with recorded readings by poet Helen Mort and immersive cinematic projection.',
      location: 'Tower Bridge Vaults, London',
    },
    {
      id: 'mmu-rah-podcast',
      title: "MMU Place Writing: 'RAH! Podcast' Recording",
      role: 'Featured Artist Panelist',
      venue: 'MMU Place Writing Research Group',
      date: 'May 2025',
      description: 'Discussing composition methods in cold environments, collaborating with climbers, and the role of silence in orchestral spaces.',
      location: 'Online / BBC Audio Hub',
    },
    {
      id: 'poetry-aldeburgh',
      title: 'Poetry in Aldeburgh (Collaborative Concert)',
      role: 'Musical Director & Pianist',
      venue: 'Aldeburgh Jubilee Hall',
      date: 'November 2024',
      description: 'Live collaborative performance with poet Helen Mort reading her Greenland cycle alongside violin and piano accompaniment.',
      location: 'Aldeburgh Coast, Suffolk',
    },
    {
      id: 'daniel-corkery-summer',
      title: 'Daniel Corkery Summer School Lectures',
      role: 'Guest Lecturer & Conductor',
      venue: 'Corkery Seminar Hall',
      date: 'July 2024',
      description: 'A series of presentations outlining Bill Carslake’s "Pieces from Places", analyzing the mapping of altitude lines to pitch categories.',
      location: 'County Cork, Ireland',
    },
  ];

  return (
    <div className="space-y-12 py-8" id="schedule-section-root">
      
      {/* Page Title */}
      <div className="border-b border-slate-800 pb-6 text-center lg:text-left">
        <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-white tracking-tight">
          Presentations &amp; Performances
        </h2>
        <p className="text-sm font-sans text-slate-400 font-light mt-1">
          Recent showcase schedules, broadcasts, and guest conductor dates.
        </p>
      </div>

      {/* Timeline view */}
      <div className="relative border-l-2 border-slate-800 ml-4 md:ml-6 space-y-10" id="schedule-timeline">
        {scheduleEvents.map((evt) => (
          <div key={evt.id} id={`timeline-item-${evt.id}`} className="relative pl-8 md:pl-10 group">
            
            {/* Timeline node circle */}
            <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-cyan-400 bg-slate-950 group-hover:bg-cyan-400 transition-colors duration-200 shadow-md shadow-cyan-500/10" />

            {/* Inner Content Card */}
            <div className="bg-slate-900/40 border border-slate-800 group-hover:border-slate-700/80 p-6 rounded-2xl transition-all duration-300 space-y-4">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-widest text-[#a5b4fc] font-mono font-bold">
                    {evt.role}
                  </span>
                  <h3 className="text-lg sm:text-xl font-serif text-white group-hover:text-cyan-400 transition-colors">
                    {evt.title}
                  </h3>
                </div>
                <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-slate-950 text-cyan-400 font-mono text-xs rounded border border-slate-800/80 self-start sm:self-auto">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{evt.date}</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center space-x-2 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                  <span className="font-sans">{evt.venue} — <strong className="text-slate-300">{evt.location}</strong></span>
                </div>
                <p className="text-sm text-slate-300 font-light leading-relaxed font-sans pt-1">
                  {evt.description}
                </p>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* Collaborative and bookings notice */}
      <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-6" id="schedule-consultation-banner">
        <div className="space-y-2 text-center md:text-left">
          <h4 className="text-base font-serif text-white font-semibold">Do you want to book Bill for a lecture or concert?</h4>
          <p className="text-xs text-slate-400 font-sans font-light max-w-xl">
            Bill regularly leads workshops, presents film recordings of East Greenland, and guides ensembles. Dates for academic modules and private salons can be booked through formal channels.
          </p>
        </div>
        <a
          href="#contact"
          className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 font-medium font-sans text-cyan-400 border border-slate-700 hover:border-slate-600 rounded-xl text-xs tracking-wide shrink-0 transition-all flex items-center space-x-1.5"
        >
          <Compass className="h-4 w-4" />
          <span>Enquire Availability</span>
        </a>
      </div>

    </div>
  );
}
