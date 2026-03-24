import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music } from 'lucide-react';

const TRACKS = [
  { id: 1, title: "Neon Dreams (AI Gen)", artist: "Cyber AI", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", cover: "https://picsum.photos/seed/neon1/200/200" },
  { id: 2, title: "Synthwave City", artist: "Neural Net", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", cover: "https://picsum.photos/seed/neon2/200/200" },
  { id: 3, title: "Digital Horizon", artist: "Algo Rhythm", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", cover: "https://picsum.photos/seed/neon3/200/200" },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Audio play failed:", e));
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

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
    nextTrack();
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const bounds = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const percentage = x / bounds.width;
      audioRef.current.currentTime = percentage * audioRef.current.duration;
    }
  };

  return (
    <div className="w-full max-w-md bg-gray-900/80 backdrop-blur-md border border-neon-pink rounded-xl p-6 neon-border-pink shadow-2xl">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />
      
      <div className="flex items-center gap-6 mb-6">
        <div className="relative w-24 h-24 rounded-lg overflow-hidden border-2 border-neon-blue neon-border-blue flex-shrink-0">
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className={`w-full h-full object-cover ${isPlaying ? 'animate-[spin_10s_linear_infinite]' : ''}`}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-neon-blue/20 mix-blend-overlay"></div>
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-bold text-white truncate neon-text-pink mb-1">{currentTrack.title}</h3>
          <p className="text-neon-blue text-sm truncate">{currentTrack.artist}</p>
          
          <div className="flex items-center gap-2 mt-3">
            <Music className={`w-4 h-4 text-neon-green ${isPlaying ? 'animate-pulse' : 'opacity-50'}`} />
            <span className={`text-xs uppercase tracking-wider ${isPlaying ? 'text-neon-green' : 'text-gray-500'}`}>
              {isPlaying ? 'Now Playing' : 'Paused'}
            </span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div 
        className="h-2 w-full bg-gray-800 rounded-full mb-6 cursor-pointer overflow-hidden border border-gray-700"
        onClick={handleProgressClick}
      >
        <div 
          className="h-full bg-gradient-to-r from-neon-blue to-neon-pink transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button onClick={() => setIsMuted(!isMuted)} className="text-gray-400 hover:text-neon-blue transition-colors cursor-pointer">
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-20 accent-neon-blue cursor-pointer"
          />
        </div>

        <div className="flex items-center gap-6">
          <button onClick={prevTrack} className="text-neon-blue hover:text-white transition-all cursor-pointer drop-shadow-[0_0_8px_#00ffff] hover:drop-shadow-[0_0_12px_#ffffff] hover:scale-110">
            <SkipBack className="w-8 h-8" />
          </button>
          <button 
            onClick={togglePlay} 
            className="text-neon-pink hover:text-white transition-all cursor-pointer drop-shadow-[0_0_12px_#ff00ff] hover:drop-shadow-[0_0_16px_#ffffff] hover:scale-110"
          >
            {isPlaying ? <Pause className="w-12 h-12 fill-current" /> : <Play className="w-12 h-12 fill-current" />}
          </button>
          <button onClick={nextTrack} className="text-neon-blue hover:text-white transition-all cursor-pointer drop-shadow-[0_0_8px_#00ffff] hover:drop-shadow-[0_0_12px_#ffffff] hover:scale-110">
            <SkipForward className="w-8 h-8" />
          </button>
        </div>
      </div>
    </div>
  );
}
