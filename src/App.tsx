import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-[#00ffff] flex flex-col items-center justify-center p-8 relative selection:bg-[#ff00ff] selection:text-black">
      {/* CRT Effects */}
      <div className="scanlines"></div>
      <div className="crt-flicker"></div>
      
      <header className="mb-12 text-center z-10">
        <h1 className="text-7xl font-bold uppercase tracking-[0.2em] glitch-text mb-2" data-text="NEURAL_SNAKE_OS">
          NEURAL_SNAKE_OS
        </h1>
        <p className="text-[#ff00ff] tracking-widest uppercase text-xl opacity-80">
          v1.0.4 // UNAUTHORIZED ACCESS DETECTED
        </p>
      </header>

      <main className="flex flex-col xl:flex-row items-center justify-center gap-16 z-10 w-full max-w-7xl">
        <div className="flex-1 flex justify-end w-full">
          <MusicPlayer />
        </div>
        
        <div className="flex-none">
          <SnakeGame />
        </div>

        <div className="flex-1 hidden xl:block">
          {/* Decorative terminal output */}
          <div className="border border-[#00ffff]/30 bg-black/50 p-6 h-full max-h-[450px] overflow-hidden text-lg text-[#00ffff]/70 uppercase tracking-wider shadow-[inset_0_0_20px_rgba(0,255,255,0.1)]">
            <p className="mb-2 text-[#ff00ff]">&gt; INITIALIZING PROTOCOLS...</p>
            <p>&gt; LOADING SNAKE.EXE... OK</p>
            <p>&gt; MOUNTING AUDIO_DRIVERS... OK</p>
            <p>&gt; ESTABLISHING NEURAL LINK...</p>
            <p className="animate-pulse mt-4">&gt; AWAITING USER INPUT_</p>
            <div className="mt-8 opacity-50 space-y-2">
              <p>0x00F1: MEMORY ALLOCATED</p>
              <p>0x00F2: SYNCING FREQUENCIES</p>
              <p>0x00F3: OVERRIDE ACCEPTED</p>
              <p>0x00F4: KERNEL PANIC AVERTED</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
