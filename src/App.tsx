/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Activity, Gamepad2, Settings } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-cyan-500 selection:text-black font-sans relative overflow-x-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="scanline" />
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,0,255,0.05)_0%,transparent_70%)]" />
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-cyan-900/30 rounded-full blur-[120px]" />
        <div className="absolute top-[40%] -right-[10%] w-[30%] h-[50%] bg-magenta-900/20 rounded-full blur-[120px]" />
      </div>

      {/* Navigation Rail (Desktop) */}
      <nav className="fixed left-0 top-0 bottom-0 w-20 border-r-2 border-magenta-500 bg-black flex flex-col items-center py-8 z-50">
        <div className="w-10 h-10 bg-cyan-500 rounded-none flex items-center justify-center shadow-[4px_4px_0_#ff00ff] mb-12">
          <Activity className="text-black w-6 h-6" />
        </div>
        
        <div className="flex flex-col gap-8 flex-1">
          <div className="p-3 text-cyan-400 bg-black rounded-none border-2 border-cyan-500 shadow-[2px_2px_0_#ff00ff]">
            <Gamepad2 className="w-6 h-6" />
          </div>
        </div>

        <button className="p-3 text-magenta-500 hover:text-cyan-400 transition-colors">
          <Settings className="w-6 h-6" />
        </button>
      </nav>

      {/* Main Content */}
      <main className="lg:pl-20 min-h-screen flex flex-col items-center justify-center p-4 md:p-8 relative z-10">
        {/* Header */}
        <header className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1 bg-black border-2 border-magenta-500 rounded-none mb-6">
            <span className="w-2 h-2 bg-cyan-500 rounded-none animate-pulse" />
            <span className="text-[12px] uppercase tracking-[0.3em] font-pixel text-cyan-400">STATUS: OVERRIDE</span>
          </div>
          <h1 
            className="text-7xl md:text-9xl font-black tracking-tighter uppercase glitch-text mb-4"
            data-text="NEON SNAKE"
          >
            Neon Snake
          </h1>
          <p className="mt-6 text-magenta-500 font-mono tracking-[0.5em] text-sm uppercase bg-black px-4 py-1 border-y border-cyan-500">
            [ACCESS_DENIED] Neural Link In-Progress
          </p>
        </header>

        {/* Game Container */}
        <section className="w-full max-w-4xl grid grid-cols-1 xl:grid-cols-[1fr,320px] gap-12 items-center">
          <div className="flex justify-center">
            <SnakeGame />
          </div>

          <div className="flex flex-col gap-8">
             <div className="hidden xl:block">
              <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-white/40 mb-4 px-1">Audio Processor</h2>
              <MusicPlayer />
            </div>
          </div>
        </section>

        {/* Mobile Music Player */}
        <div className="xl:hidden w-full max-w-sm mt-12">
           <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-white/40 mb-4 text-center">Audio Processor</h2>
           <MusicPlayer />
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center opacity-20 hover:opacity-100 transition-opacity">
          <p className="text-[10px] font-mono tracking-wider text-white">
            &copy; 2026 NEO-OS RECOVERY SYSTEMS // [SECURE_CONNECTION_ESTABLISHED]
          </p>
        </footer>
      </main>
    </div>
  );
}
