import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music2, Cpu } from 'lucide-react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  duration: string;
  color: string;
}

const TRACKS: Track[] = [
  {
    id: 1,
    title: "Neon Pulse",
    artist: "AI Gen: Synth-V",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: "6:12",
    color: "#06b6d4"
  },
  {
    id: 2,
    title: "Cyber City Drift",
    artist: "AI Gen: Glitch-8",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: "7:05",
    color: "#d946ef"
  },
  {
    id: 3,
    title: "Digital Horizon",
    artist: "AI Gen: Byte-Core",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: "5:30",
    color: "#84cc16"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleTrackEnd = () => {
    nextTrack();
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  return (
    <div className="w-full max-w-sm mt-8 mx-auto">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />
      
      <div className="bg-black border-4 border-magenta-500 rounded-none p-6 shadow-[8px_8px_0_#00ffff] relative overflow-hidden group">
        {/* Animated Background Glow */}
        <div 
          className="absolute inset-0 opacity-20 blur-2xl transition-colors duration-1000"
          style={{ backgroundColor: currentTrack.color }}
        />

        <div className="relative z-10 flex flex-col items-center">
          {/* Header */}
          <div className="w-full flex justify-between items-center mb-8 border-b-2 border-cyan-500 pb-2">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span className="text-[10px] uppercase tracking-tighter text-cyan-400 font-pixel">DATA_STREAM :: 0x82</span>
            </div>
            <Music2 className="w-4 h-4 text-magenta-500" />
          </div>

          {/* Visualizer Placeholder */}
          <div className="flex items-end gap-1.5 h-16 mb-10 w-full justify-center">
            {[...Array(16)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  height: isPlaying ? [20, 60, 30, 50, 20][i % 5] : 8
                }}
                transition={{
                  duration: 0.4,
                  repeat: Infinity,
                  repeatType: "mirror",
                  delay: i * 0.05
                }}
                className="w-2 rounded-none bg-magenta-500 border border-white"
              />
            ))}
          </div>

          {/* Track Info */}
          <div className="text-center mb-10 w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTrackIndex}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
              >
                <h3 className="text-sm font-pixel text-white tracking-widest mb-3 uppercase leading-relaxed drop-shadow-[2px_2px_0_#ff00ff]">
                  {currentTrack.title}
                </h3>
                <p className="text-cyan-400 text-[10px] font-pixel tracking-widest">
                  AUTHOR: {currentTrack.artist}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Progress Bar */}
          <div className="w-full mb-10">
            <div className="h-4 w-full bg-black border-2 border-white rounded-none overflow-hidden relative">
              <motion.div
                className="h-full bg-cyan-500"
                animate={{ width: `${progress}%` }}
              />
              <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent_4px,rgba(0,0,0,0.5)_4px,rgba(0,0,0,0.5)_8px)]" />
            </div>
            <div className="flex justify-between mt-3">
              <span className="text-[10px] text-magenta-500 font-pixel">
                {audioRef.current ? Math.floor(audioRef.current.currentTime / 60) + ":" + Math.floor(audioRef.current.currentTime % 60).toString().padStart(2, '0') : "0:00"}
              </span>
              <span className="text-[10px] text-magenta-500 font-pixel">{currentTrack.duration}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-10">
            <button
              onClick={prevTrack}
              className="text-cyan-400 hover:text-white transition-colors"
            >
              <SkipBack className="w-8 h-8" />
            </button>

            <motion.button
              whileHover={{ scale: 1.1, rotate: '5deg' }}
              whileTap={{ scale: 0.9 }}
              onClick={togglePlay}
              className="w-20 h-20 bg-magenta-500 text-white border-4 border-white flex items-center justify-center shadow-[6px_6px_0_#00ffff]"
            >
              {isPlaying ? (
                <Pause className="w-10 h-10 fill-current" />
              ) : (
                <Play className="w-10 h-10 fill-current ml-1" />
              )}
            </motion.button>

            <button
              onClick={nextTrack}
              className="text-cyan-400 hover:text-white transition-colors"
            >
              <SkipForward className="w-8 h-8" />
            </button>
          </div>

          <div className="mt-8 text-[8px] font-pixel text-white/20 uppercase tracking-[0.4em]">
            Frequency Modulation Active
          </div>
        </div>
      </div>
    </div>
  );
};
