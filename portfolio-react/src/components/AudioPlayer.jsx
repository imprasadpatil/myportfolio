import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function AudioPlayer() {
  const { bgOption, isAnimationPlaying, mode } = useTheme();
  const audioRef = useRef(null);
  const isPro = mode === 'professional';

  // Distinct URLs for ambient tracks matched to backgrounds
  const tracks = {
    1: 'https://cdn.pixabay.com/download/audio/2022/10/24/audio_33bc42c7aa.mp3?filename=underwater-ambience-6201.mp3', // Water
    2: 'https://cdn.pixabay.com/download/audio/2022/03/24/audio_c0cbb85eb9.mp3?filename=ambient-piano-ampamp-hatching-stars-9739.mp3', // Pebbles
    3: 'https://cdn.pixabay.com/download/audio/2021/08/04/audio_0625c1539c.mp3?filename=space-ambience-56265.mp3', // Space
    4: 'https://cdn.pixabay.com/download/audio/2022/10/25/audio_2baede4a77.mp3?filename=sci-fi-cyberpunk-ambient-118852.mp3', // Computer Tech
    5: isPro // Night owl vs Day birds
         ? 'https://cdn.pixabay.com/download/audio/2022/07/26/audio_9ae1d0ee15.mp3?filename=night-ambience-17064.mp3'
         : 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_82c2149b25.mp3?filename=forest-wind-and-birds-6881.mp3',
  };

  useEffect(() => {
    if (audioRef.current) {
      if (isAnimationPlaying) {
        audioRef.current.play().catch(e => console.log('Audio autoplay blocked by browser', e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isAnimationPlaying, bgOption, isPro]);

  return (
    <audio 
      ref={audioRef}
      src={tracks[bgOption]}
      loop
    />
  );
}
