import { useState, useCallback } from 'react';

export function useAnimation(initialState = true) {
  const [isPlaying, setIsPlaying] = useState(initialState);

  const toggle = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  const play = useCallback(() => setIsPlaying(true), []);
  const pause = useCallback(() => setIsPlaying(false), []);

  return { isPlaying, toggle, play, pause };
}
