import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const trackName = 'Electronic Music Loop - CC0';

export function MusicControl() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const playFromEasterEgg = () => {
      if (!playing) toggleMusic();
    };
    const pauseFromEasterEgg = () => {
      if (playing) toggleMusic();
    };
    window.addEventListener('portfolio:play-music', playFromEasterEgg);
    window.addEventListener('portfolio:pause-music', pauseFromEasterEgg);
    return () => {
      window.removeEventListener('portfolio:play-music', playFromEasterEgg);
      window.removeEventListener('portfolio:pause-music', pauseFromEasterEgg);
    };
  }, [playing]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }

    try {
      audio.volume = 0.42;
      await audio.play();
      setUnavailable(false);
      setPlaying(true);
    } catch {
      setPlaying(false);
      setUnavailable(true);
    }
  };

  return (
    <div className="music-control">
      <audio
        ref={audioRef}
        src="/audio/better.wav"
        loop
        preload="auto"
        onError={() => { setPlaying(false); setUnavailable(true); }}
        onEnded={() => setPlaying(false)}
      />
      <button
        type="button"
        className="music-button"
        onClick={toggleMusic}
        aria-label={unavailable ? 'Music unavailable' : playing ? `Pause ${trackName}` : `Play ${trackName}`}
        title={unavailable ? 'Music unavailable' : playing ? `Pause ${trackName}` : `Play ${trackName}`}
      >
        {playing ? <Pause /> : <Play />}
      </button>
    </div>
  );
}
