/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Track } from '../types';
import { Play, Pause, RefreshCw, Volume2, Calendar, Radio, Info } from 'lucide-react';
import audioActiveSynth from '../utils/audioEngine';
import GlacierVisualizer from './GlacierVisualizer';

interface ListenSectionProps {
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  activeTrackType: 'glacier' | 'icicle' | 'hare' | null;
  setActiveTrackType: (type: 'glacier' | 'icicle' | 'hare' | null) => void;
}

export default function ListenSection({
  isPlaying,
  setIsPlaying,
  activeTrackType,
  setActiveTrackType,
}: ListenSectionProps) {
  const [currentProgress, setCurrentProgress] = useState(0);
  const [totalDuration, setTotalDuration] = useState(1); // avoid division by zero

  const tracks: Track[] = [
    {
      id: 'singing-glacier',
      title: 'The Singing Glacier',
      subtitle: 'A collaboration with poet Helen Mort and film-maker Richard Jones',
      description:
        'Inspired by climbing in East Greenland in 2016. Incorporates strings, piano, and voice recordings reading majestic poetry over glacial field recorders.',
      duration: '2:58',
      credits: 'Violin, Flora Curzon; voice, Helen Mort; piano, Bill Carslake.',
      notes: 'Performances at Totally Thames festival and MMU Place Writing Festival.',
      type: 'glacier',
    },
    {
      id: 'icicle',
      title: 'Icicle',
      subtitle: 'Keyed Glockenspiel & High Strings miniature',
      description:
        'Written for the crowdfunding campaign of The Singing Glacier. Uses high-frequency bell sounds, violins, and violas to mimic the high, crystalline drip of melting glacier ice.',
      duration: '0:59',
      credits: 'Violin, Helen Kruger; viola, Virginia Slater; keyed glockenspiel, Bill Carslake.',
      notes: 'Compact, clean soundscape exploring microtones in ice structures.',
      type: 'icicle',
    },
    {
      id: 'mountain-hare',
      title: 'Mountain Hare',
      subtitle: 'A Finzi Scholarship symphonic project',
      description:
        'Inspired by solo camping trips researching mountain hares in the Cairngorms, Scotland in 2018/19. Composed for full orchestra (minus trombones and tuba), utilizing pastoral flutes and horns.',
      duration: '3:05',
      credits: 'Premiere performed by the Farnborough Symphony Orchestra.',
      notes: 'Includes essays on travel and the composing-with-hares study.',
      type: 'hare',
    },
  ];

  // Synced callback with the audio engine
  const handleTimeUpdate = (current: number, total: number) => {
    setCurrentProgress(current);
    setTotalDuration(total);
  };

  const toggleTrack = (trackType: 'glacier' | 'icicle' | 'hare') => {
    if (activeTrackType === trackType && isPlaying) {
      // Pause
      audioActiveSynth.stop();
      setIsPlaying(false);
      setActiveTrackType(null);
    } else {
      // Play
      setActiveTrackType(trackType);
      setIsPlaying(true);
      audioActiveSynth.play(trackType, handleTimeUpdate);
    }
  };

  // Keep state correctly synced if stopped externally.
  useEffect(() => {
    const checkPlaying = () => {
      const playing = audioActiveSynth.isPlaying();
      const currentType = audioActiveSynth.getPlayingType();
      if (playing !== isPlaying) {
        setIsPlaying(playing);
      }
      if (currentType !== activeTrackType) {
        setActiveTrackType(currentType);
      }
    };
    
    const interval = setInterval(checkPlaying, 500);
    return () => clearInterval(interval);
  }, [isPlaying, activeTrackType, setIsPlaying, setActiveTrackType]);

  // Format seconds to MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="space-y-12 py-8" id="listen-section-root">
      
      {/* Visual Header Block */}
      <div className="border-b border-slate-800 pb-6 text-center lg:text-left space-y-2">
        <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-white tracking-tight">
          Listen to Compositions
        </h2>
        <p className="text-xs font-mono text-slate-400">
          Photograph credit: Bill Carslake (beach, Knoydart Peninsula field study)
        </p>
      </div>

      {/* Embedded Real-time Audio wave canvas container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 h-[280px] sm:h-[340px]">
          <GlacierVisualizer isPlaying={isPlaying} trackType={activeTrackType} />
        </div>

        {/* Selected track information & mini player */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-xl">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-cyan-400">
              <Volume2 className="h-5 w-5 animate-pulse" />
              <span className="text-xs uppercase font-mono font-bold tracking-widest">
                ACTIVE MONITOR
              </span>
            </div>
            
            {activeTrackType ? (
              (() => {
                const activeTrack = tracks.find(t => t.type === activeTrackType);
                return (
                  <div className="space-y-3" id="active-track-details">
                    <h3 className="text-xl font-serif font-semibold text-white">
                      {activeTrack?.title}
                    </h3>
                    <p className="text-xs text-indigo-300 font-sans tracking-wide">
                      {activeTrack?.subtitle}
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed font-light">
                      {activeTrack?.description}
                    </p>
                    <div className="pt-2">
                      <span className="text-[10px] font-mono text-slate-500 uppercase block">CREDITS</span>
                      <p className="text-xs text-slate-400 italic">
                        {activeTrack?.credits}
                      </p>
                    </div>
                  </div>
                );
              })()
            ) : (
              <div className="py-8 text-center text-slate-500 space-y-2" id="idle-track-placeholder">
                <Radio className="h-10 w-10 mx-auto text-slate-600 animate-pulse" />
                <p className="text-sm font-light">No track is currently playing.</p>
                <p className="text-xs font-mono text-slate-600">Select a composition below to activate the Web Synth.</p>
              </div>
            )}
          </div>

          {/* Master Playback controls */}
          {activeTrackType && (
            <div className="pt-6 border-t border-slate-800 space-y-3" id="playback-progress-controls">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>{formatTime(currentProgress)}</span>
                <span>{formatTime(totalDuration)}</span>
              </div>
              
              {/* Progress Bar background track */}
              <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden relative border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 transition-all duration-300 rounded-full"
                  style={{ width: `${(currentProgress / totalDuration) * 100}%` }}
                />
              </div>

              <div className="flex justify-center pt-2">
                <button
                  onClick={() => activeTrackType && toggleTrack(activeTrackType)}
                  className="p-3 bg-red-500/10 text-red-400 border border-red-500/20 rounded-full hover:bg-red-500/20 active:scale-95 transition-all cursor-pointer flex items-center space-x-1.5"
                >
                  <Pause className="h-4 w-4 fill-current" />
                  <span className="text-xs font-mono">MUTE</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main composition audio selection list */}
      <div className="space-y-6" id="audio-tracks-list">
        <h3 className="text-lg font-serif font-medium text-slate-300 border-b border-indigo-900/40 pb-2">
          Select Composition To Play
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tracks.map((track) => {
            const isCurrent = activeTrackType === track.type;
            const playingCurrently = isCurrent && isPlaying;
            
            return (
              <div
                key={track.id}
                id={`track-card-${track.type}`}
                className={`flex flex-col justify-between p-6 rounded-2xl border transition-all duration-350 shadow-md h-full
                  ${isCurrent 
                    ? 'bg-slate-900 border-cyan-500/40 shadow-cyan-950/20' 
                    : 'bg-slate-900/40 border-slate-800 hover:border-slate-700/80'
                  }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <span className="px-2.5 py-1 text-[10px] uppercase font-mono tracking-wider bg-slate-950 text-slate-400 rounded-full border border-slate-800/80">
                      Duration {track.duration}
                    </span>
                    {playingCurrently && (
                      <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                      </span>
                    )}
                  </div>

                  <h4 className="text-lg font-serif text-white font-medium hover:text-cyan-400 transition-colors cursor-pointer" onClick={() => toggleTrack(track.type)}>
                    {track.title}
                  </h4>
                  <p className="text-xs text-indigo-300 font-sans font-light">
                    {track.subtitle}
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed font-sans font-light">
                    {track.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-800/60 mt-4 space-y-4">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-slate-500 block">ENCORE BIO</span>
                    <p className="text-[11px] text-slate-400 font-sans italic">{track.credits}</p>
                  </div>

                  <button
                    onClick={() => toggleTrack(track.type)}
                    className={`w-full py-2.5 rounded-xl text-xs font-mono font-medium flex items-center justify-center space-x-1.5 cursor-pointer active:scale-95 transition-all
                      ${playingCurrently
                        ? 'bg-red-950 text-red-400 border border-red-500/30 hover:bg-red-900/30'
                        : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'
                      }`}
                  >
                    {playingCurrently ? (
                      <>
                        <Pause className="h-3 w-3 fill-current" />
                        <span>RESET SYNTH</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3 w-3 fill-current" />
                        <span>COMPILE &amp; PLAY</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fieldwork Notes Box */}
      <div className="bg-slate-900/30 p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center sm:items-start gap-4" id="audio-notes-footer">
        <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400 border border-indigo-500/20 self-center sm:self-auto">
          <Info className="h-5 w-5" />
        </div>
        <div className="space-y-1 text-center sm:text-left">
          <h4 className="text-sm font-semibold font-serif text-white">Technological Note: Real-time Audio Re-Synthesis</h4>
          <p className="text-xs text-slate-400 leading-relaxed font-sans font-light">
            Due to environmental constraints, these recordings are beautifully and natively re-synthesized using the HTML5 Web Audio API directly in your browser. All filters, wind envelopes, oscillator pitches, and crystal drips are computed procedurally to reflect Bill Carslake’s original frequency formulations.
          </p>
        </div>
      </div>

    </div>
  );
}
