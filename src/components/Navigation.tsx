/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Section } from '../types';
import { Menu, X, Music, Mail, Calendar, Info, BookOpen, Compass, Award } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  currentSection: Section;
  setSection: (sec: Section) => void;
}

export default function Navigation({ currentSection, setSection }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: Section; label: string; icon: any }[] = [
    { id: 'home', label: 'Greenland Expedition', icon: Compass },
    { id: 'listen', label: 'Listen', icon: Music },
    { id: 'works', label: 'Works', icon: Award },
    { id: 'conducting', label: 'Conducting', icon: Compass },
    { id: 'writing', label: 'Writing', icon: BookOpen },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
    { id: 'about', label: 'About', icon: Info },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Brand/Logo */}
          <div 
            className="flex flex-col cursor-pointer group" 
            onClick={() => { setSection('home'); setMobileMenuOpen(false); }}
            id="brand-logo"
          >
            <h1 className="text-xl sm:text-2xl font-serif font-semibold tracking-wide text-white group-hover:text-cyan-400 transition-colors duration-200">
              Bill Carslake
            </h1>
            <p className="text-xs sm:text-sm font-sans tracking-widest text-[#a5b4fc] uppercase">
              Composer &amp; Conductor
            </p>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-1" id="desktop-navbar">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => setSection(item.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium tracking-wide transition-all duration-200 flex items-center space-x-1.5
                    ${isActive 
                      ? 'bg-slate-800 text-cyan-400 border border-slate-700/50 shadow-inner' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                    }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
              aria-expanded="false"
              id="mobile-menu-toggle-btn"
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 animate-fadeIn" id="mobile-dropdown-menu">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`mobile-nav-item-${item.id}`}
                  onClick={() => {
                    setSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-md text-base font-medium flex items-center space-x-3 transition-colors
                    ${isActive 
                      ? 'bg-slate-800 text-cyan-400 border-l-4 border-cyan-400' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                    }`}
                >
                  <Icon className="h-5 w-5 text-slate-400" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
