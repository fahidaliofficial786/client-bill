/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from 'react';
import audioActiveSynth from '../utils/audioEngine';

interface GlacierVisualizerProps {
  isPlaying: boolean;
  trackType: 'glacier' | 'icicle' | 'hare' | null;
}

export default function GlacierVisualizer({ isPlaying, trackType }: GlacierVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 200);

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        width = canvas.width = entry.contentRect.width;
        height = canvas.height = entry.contentRect.height;
      }
    });

    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const analyser = audioActiveSynth.getAnalyser();
    const bufferLength = analyser ? analyser.frequencyBinCount : 128;
    const dataArray = new Uint8Array(bufferLength);

    let phase = 0;

    const render = () => {
      // Fetch dynamic analysis frequencies
      if (analyser && isPlaying) {
        analyser.getByteFrequencyData(dataArray);
      } else {
        // Feed quiet decay values when not playing
        for (let i = 0; i < bufferLength; i++) {
          dataArray[i] = dataArray[i] * 0.92;
        }
      }

      ctx.clearRect(0, 0, width, height);

      // Create beautiful dark icy gradient background
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, '#0a0d14'); // pristine night sky
      skyGrad.addColorStop(0.5, '#121824');
      skyGrad.addColorStop(1, '#1b2336'); // deep ice blue
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // Draw subtle stars/snow particles in the distance
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      for (let s = 0; s < 35; s++) {
        const sx = (Math.sin(s * 732.12) * 0.5 + 0.5) * width;
        const sy = (Math.cos(s * 194.88) * 0.4 + 0.4) * height;
        // Make some of them twinkle
        let size = (Math.sin(s + phase * 0.05) * 0.5 + 0.5) * 1.5;
        ctx.fillRect(sx, sy, size, size);
      }

      phase += 0.5;

      // Draw artistic mountain profiles (glaciers)
      // Level 1: Background mountain silhouette
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 10) {
        const factor = x / width;
        // background shape composed of sine wave additions
        let yBase = height * 0.65 + Math.sin(factor * Math.PI * 2.5) * 20 + Math.cos(factor * Math.PI * 5) * 8;
        
        // modulation by audio analyzer data
        let audioMod = 0;
        if (isPlaying) {
          const apiIndex = Math.floor(factor * (bufferLength / 3));
          audioMod = (dataArray[apiIndex] / 255) * 15;
        }
        ctx.lineTo(x, yBase - audioMod);
      }
      ctx.lineTo(width, height);
      ctx.fillStyle = '#1e293b'; // Slate background mountain
      ctx.fill();

      // Level 2: Midground Glacier Contour (highly responsive)
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 8) {
        const factor = x / width;
        // Primary glacial contours
        let yBase = height * 0.72 + Math.cos(factor * Math.PI * 3 + 1.2) * 25 + Math.sin(factor * Math.PI * 6.5) * 10;
        
        // responsiveness: Map frequency bands based on x position
        let audioMod = 0;
        if (dataArray.length > 0) {
          const dataIdx = Math.floor(factor * (bufferLength / 2));
          audioMod = (dataArray[dataIdx] / 255) * 45; // peak amplitude range
          if (trackType === 'icicle') {
            audioMod *= 1.3; // icicles drip and peak sharply
          }
        }
        
        ctx.lineTo(x, yBase - audioMod);
      }
      ctx.lineTo(width, height);
      
      const glacierGrad = ctx.createLinearGradient(0, height * 0.4, 0, height);
      // Change glacier glow colors based on track type
      if (trackType === 'glacier') {
        glacierGrad.addColorStop(0, '#38bdf8'); // sky blue glow
        glacierGrad.addColorStop(0.5, '#0284c7');
        glacierGrad.addColorStop(1, '#0f172a');
      } else if (trackType === 'icicle') {
        glacierGrad.addColorStop(0, '#99f6e4'); // tea glow for icicles
        glacierGrad.addColorStop(0.4, '#0d9488');
        glacierGrad.addColorStop(1, '#0f172a');
      } else if (trackType === 'hare') {
        glacierGrad.addColorStop(0, '#fca5a5'); // rose morning for mountain hare
        glacierGrad.addColorStop(0.5, '#dc2626');
        glacierGrad.addColorStop(1, '#0f172a');
      } else {
        glacierGrad.addColorStop(0, '#0d9488'); // idle beautiful emerald-green Aurora tone
        glacierGrad.addColorStop(1, '#0f172a');
      }
      ctx.fillStyle = glacierGrad;
      ctx.fill();

      // Draw aesthetic crack lines in the glacier (vector lines that follow the contours)
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += 15) {
        const factor = x / width;
        const yTop = height * 0.72 + Math.cos(factor * Math.PI * 3 + 1.2) * 25 + Math.sin(factor * Math.PI * 6.5) * 10;
        const dataIdx = Math.floor(factor * (bufferLength / 2));
        const audioMod = (dataArray[dataIdx] / 255) * 45;
        
        ctx.moveTo(x, yTop - audioMod);
        ctx.lineTo(x + 10, yTop - audioMod + 45); // crack slope downward
      }
      ctx.stroke();

      // Draw floating glacier reflection ripples or digital grid
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, height * 0.9);
      for (let x = 0; x <= width; x += 20) {
        const phaseShift = phase * 0.05;
        const wave = Math.sin(x * 0.04 + phaseShift) * 4 + Math.cos(x * 0.1 + phaseShift) * 1.5;
        // high frequency ripples based on high frequencies
        const highFreqFactor = dataArray[bufferLength - 10] / 255;
        ctx.lineTo(x, height * 0.9 + wave + (highFreqFactor * 10));
      }
      ctx.stroke();

      // Show stylized track-specific overlays (e.g. falling icicles or running hare dots)
      if (isPlaying && trackType === 'icicle') {
        // Draw falling icicle-light droplets on canvas
        ctx.fillStyle = 'rgba(153, 246, 228, 0.7)';
        for (let d = 0; d < 4; d++) {
          const dx = ((phase * 0.4 + d * 184) % width);
          const dy = ((phase * (d + 2) * 0.3) % (height * 0.6)) + (height * 0.1);
          ctx.beginPath();
          ctx.arc(dx, dy, 2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      resizeObserver.disconnect();
    };
  }, [isPlaying, trackType]);

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
      <canvas ref={canvasRef} className="block w-full h-full" id="glacier-waveform-canvas" />
      
      {/* Decorative Aurora glow border */}
      <div className="absolute inset-0 pointer-events-none border border-cyan-500/10 rounded-2xl mix-blend-screen" />
      
      {/* Dynamic Status Tag */}
      <div className="absolute top-4 left-4 flex items-center space-x-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-800">
        <span className="relative flex h-2 w-2">
          {isPlaying ? (
            <>
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </>
          ) : (
            <span className="relative inline-flex rounded-full h-2 w-2 bg-slate-500"></span>
          )}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-slate-300">
          {isPlaying ? `GENERATIVE PLAYBACK: ${trackType?.toUpperCase()}` : 'ATMOSPHERE: IDLE'}
        </span>
      </div>

      {/* Credits element */}
      <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded font-mono text-[9px] text-slate-400 border border-slate-800/50">
        WEB AUDIO RE-SYNTHESIS ENGINE
      </div>
    </div>
  );
}
