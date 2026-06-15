/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Section } from '../types';
import { Mail, Film, Radio, Music, Youtube, MessageSquare } from 'lucide-react';

interface FooterProps {
  setSection: (sec: Section) => void;
}

export default function Footer({ setSection }: FooterProps) {
  return (
    <footer className="bg-[#121620] text-slate-300 border-t border-slate-800" id="global-footer">
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        
        {/* Social Connection Icons Row */}
        <div className="flex flex-wrap items-center gap-6 mb-12" id="footer-social-row">
          <a
            href="https://soundcloud.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-orange-400 transition-colors duration-200"
            title="SoundCloud"
          >
            <Music className="h-6 w-6" />
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-red-500 transition-colors duration-200"
            title="YouTube"
          >
            <Youtube className="h-6 w-6" />
          </a>
          <a
            href="https://vimeo.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-cyan-400 transition-colors duration-200"
            title="Vimeo"
          >
            <Film className="h-6 w-6" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-sky-400 transition-colors duration-200"
            title="Twitter"
          >
            <MessageSquare className="h-6 w-6" />
          </a>
          <a
            href="https://bbc.co.uk"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-[#93c5fd] transition-colors duration-200"
            title="BBC Unclassified Podcast"
          >
            <Radio className="h-6 w-6" />
          </a>
          <a
            href="mailto:enquire@billcarslake.com"
            className="text-slate-400 hover:text-teal-400 transition-colors duration-200 flex items-center space-x-1"
            title="Email Enquiries"
          >
            <Mail className="h-6 w-6" />
          </a>
        </div>

        <hr className="border-slate-800/80 mb-12" />

        {/* Dynamic Details Block */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20" id="footer-columns">
          
          {/* About Bill */}
          <div className="space-y-4">
            <h3 className="text-lg font-serif font-semibold text-white tracking-wide">
              About Bill Carslake
            </h3>
            <p className="font-sans text-sm leading-relaxed text-slate-300">
              Bill Carslake composes music inspired by fieldwork, in collaboration with writers,
              climbers, artists, scientists and all his musician colleagues. He maintains a busy
              conducting career. He is co-founder of{' '}
              <a 
                href="https://guildofships.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-cyan-400 hover:underline hover:text-cyan-300"
              >
                Guild of Ships
              </a>
              , a bookings and circular economy platform for traditional sail travel.{' '}
              <button 
                onClick={() => setSection('about')} 
                className="text-cyan-400 hover:underline hover:text-cyan-300 cursor-pointer font-medium"
              >
                Read more
              </button>{' '}
              about his work and bio.
            </p>
            <div className="pt-2">
              <span className="text-xs uppercase tracking-widest text-slate-400 block font-mono">
                Contact:
              </span>
              <a 
                href="mailto:enquire@billcarslake.com" 
                className="text-sm text-cyan-400 hover:underline font-serif"
              >
                enquire@billcarslake.com
              </a>
            </div>
          </div>

          {/* Photographic Contributors */}
          <div className="space-y-4">
            <h3 className="text-lg font-serif font-semibold text-white tracking-wide">
              Photographic Contributors
            </h3>
            <p className="font-sans text-sm leading-relaxed text-slate-400">
              Bill is very grateful to the following photographers and climbing guides for their permission to feature their
              work and documentations on this project:
            </p>
            <ul className="text-xs space-y-2 text-slate-400 font-mono list-disc list-inside">
              <li>
                <span className="font-semibold text-slate-300">H. Spenceley / Pirhuk</span> — Arctic expedition photography &amp; Greenland guides.
              </li>
              <li>
                <span className="font-semibold text-slate-300">Paddy Ryan</span> — Performance capture.
              </li>
              <li>
                <span className="font-semibold text-slate-300">Andy Friend-Smith</span> — Natural environment landscapes.
              </li>
              <li>
                <span className="font-semibold text-slate-300">Ruralexplorer</span> — Cairngorms field study.
              </li>
              <li>
                <span className="font-semibold text-slate-300">Daniel Gregoire</span> — Landscape and studio photography.
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright bar */}
        <div className="mt-16 pt-8 border-t border-slate-800/40 text-center flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 font-mono">
          <p>© {new Date().getFullYear()} Bill Carslake. All Rights Reserved.</p>
          <div className="mt-4 sm:mt-0 flex space-x-4">
            <button onClick={() => setSection('home')} className="hover:text-slate-300">Home</button>
            <span>•</span>
            <button onClick={() => setSection('listen')} className="hover:text-slate-300">Audio Library</button>
            <span>•</span>
            <button onClick={() => setSection('works')} className="hover:text-slate-300">Composition Index</button>
          </div>
        </div>

      </div>
    </footer>
  );
}
