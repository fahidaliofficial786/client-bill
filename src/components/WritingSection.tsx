/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { WritingProject } from '../types';
import { BookOpen, Calendar, HelpCircle, FileText, ChevronRight } from 'lucide-react';

export default function WritingSection() {
  const writingProjects: WritingProject[] = [
    {
      id: 'composing-with-hares',
      title: 'Composing with Hares',
      publication: 'Finzi Scholarship Monographs',
      year: '2020',
      description:
        'An extended travel essay about the Scottish Cairngorms trip. Explores the compositional translation of physical hare sightings, weather conditions, and remote camping solitude into musical structures.',
      contentSnippet:
        '“The hare does not run from the wind; it becomes a part of the drift. Its ears flattened, it waits out the squall. In my tent, listening to the heavy canvas flail, I tried to write down the wind’s frequency, only to find the hare had already composed the silence...”',
      linkText: 'Read full monograph essay',
    },
    {
      id: 'greenland-climbing-diaries',
      title: 'Greenland Expedition Notes & Diaries',
      publication: 'Place Writing Press',
      year: '2016',
      description:
        'A collection of fieldwork diaries written in collaboration with poet Helen Mort during the 2016 East Greenland mountaineering trip. Documents the visual and auditory experience of the glacier shelf.',
      contentSnippet:
        '“In Greenland, sound travel is warped. The air is so crisp and cold that a glacier shift miles away sounds like a physical crack in your own ear. Helen and I listened to this rhythm—irregular, ancient, warning.”',
      linkText: 'Excerpts at Place Writing Festival',
    },
    {
      id: 'glacier-acoustics-microtone',
      title: 'The Acoustical Breath of Ice: Microtones in Glaciers',
      publication: 'Contemporary Music Quarterly',
      year: '2017',
      description:
        'A technical musicological paper providing the theoretical framework behind The Singing Glacier composition, analyzing how environmental geological shifts map onto traditional Baroque ensembles.',
      linkText: 'View research bibliography',
    },
  ];

  return (
    <div className="space-y-12 py-8" id="writing-section-root">
      
      {/* Page Title */}
      <div className="border-b border-slate-800 pb-6 text-center lg:text-left">
        <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-white tracking-tight">
          Essays &amp; Writing
        </h2>
        <p className="text-sm font-sans text-slate-400 font-light mt-1">
          Bill writes extensively about travel, composition, climbing expeditions, and ecological research.
        </p>
      </div>

      {/* Grid of writing items */}
      <div className="space-y-8" id="writing-projects-grid">
        {writingProjects.map((proj) => (
          <div
            key={proj.id}
            id={`writing-card-${proj.id}`}
            className="bg-slate-900/50 p-6 sm:p-8 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all duration-300 space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/60 pb-3">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-mono tracking-widest text-indigo-400 font-bold">
                  {proj.publication || 'Independent Monograph'}
                </span>
                <h3 className="text-xl font-serif text-white font-medium">{proj.title}</h3>
              </div>
              <span className="font-mono text-xs px-2.5 py-1 bg-slate-950 text-slate-400 rounded border border-slate-800 self-start sm:self-auto uppercase">
                Published {proj.year}
              </span>
            </div>

            <p className="text-sm font-sans text-slate-300 font-light leading-relaxed">
              {proj.description}
            </p>

            {/* Content snippet display */}
            {proj.contentSnippet && (
              <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/85 relative">
                <p className="text-xs sm:text-sm font-serif italic text-slate-400 leading-relaxed font-light">
                  {proj.contentSnippet}
                </p>
                <div className="absolute top-2 right-3 text-indigo-600/40">
                  <FileText className="h-5 w-5" />
                </div>
              </div>
            )}

            <div className="pt-2 flex justify-start">
              <a
                href="#contact"
                className="text-xs font-mono font-medium text-cyan-400 hover:text-cyan-300 flex items-center space-x-1"
              >
                <span>{proj.linkText}</span>
                <ChevronRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Fieldwork libraries / citation section */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-4">
        <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400 border border-cyan-500/20">
          <BookOpen className="h-6 w-6" />
        </div>
        <div className="space-y-2 text-center sm:text-left">
          <h4 className="text-sm font-semibold font-serif text-white">Collaboration Press Enquiries</h4>
          <p className="text-xs text-slate-400 font-sans font-light leading-relaxed">
            Many of Bill&apos;s essays have featured in the 2017 MMU Place Writing Festival and on the University RAH! Podcast. For reprint permissions, school workshop curriculum syllabuses, or copies of the Cairngorms monographs, contact the composer’s team through the enquiry form.
          </p>
        </div>
      </div>

    </div>
  );
}
