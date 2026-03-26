import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2 } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'SYNTH_WAVE_01.WAV', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'NEURAL_NET_BEAT.MP3', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'CYBER_PUNK_DIRGE.OGG', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export default function MusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrack]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnd = () => {
    setCurrentTrack((prev) => (prev + 1) % TRACKS.length);
  };

  const togglePlay = () => setIsPlaying(!isPlaying);
  const nextTrack = () => setCurrentTrack((prev) => (prev + 1) % TRACKS.length);
  const prevTrack = () => setCurrentTrack((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);

  return (
    <div className="border-2 border-[#ff00ff] bg-black/90 p-6 w-full max-w-md shadow-[0_0_20px_rgba(255,0,255,0.4)] relative">
      <div className="absolute top-0 right-0 w-2 h-full bg-[#00ffff] opacity-50 animate-pulse"></div>
      
      <h2 className="text-[#00ffff] text-3xl mb-4 uppercase tracking-widest border-b border-[#00ffff]/30 pb-2">
        AUDIO_SUBSYSTEM
      </h2>
      
      <div className="mb-6">
        <div className="text-[#ff00ff] text-lg mb-1 uppercase tracking-widest opacity-80">NOW_PLAYING:</div>
        <div className="text-[#00ffff] text-2xl glitch-text truncate" data-text={TRACKS[currentTrack].title}>
          {TRACKS[currentTrack].title}
        </div>
      </div>

      <div className="w-full h-2 bg-[#00ffff]/20 mb-6 relative overflow-hidden">
        <div 
          className="absolute top-0 left-0 h-full bg-[#ff00ff] shadow-[0_0_10px_#ff00ff] transition-all duration-100"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <div className="flex items-center justify-between">
        <button onClick={prevTrack} className="text-[#00ffff] hover:text-[#ff00ff] transition-colors">
          <SkipBack size={36} />
        </button>
        <button 
          onClick={togglePlay} 
          className="w-20 h-20 rounded-full border-2 border-[#00ffff] flex items-center justify-center text-[#00ffff] hover:bg-[#00ffff] hover:text-black transition-all shadow-[0_0_15px_rgba(0,255,255,0.5)]"
        >
          {isPlaying ? <Pause size={40} /> : <Play size={40} className="ml-2" />}
        </button>
        <button onClick={nextTrack} className="text-[#00ffff] hover:text-[#ff00ff] transition-colors">
          <SkipForward size={36} />
        </button>
      </div>

      <div className="mt-6 flex items-center text-[#00ffff]/60 text-lg uppercase tracking-widest">
        <Volume2 size={20} className="mr-2" />
        <span>SYS_VOL: 100%</span>
      </div>

      <audio
        ref={audioRef}
        src={TRACKS[currentTrack].url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />
    </div>
  );
}
