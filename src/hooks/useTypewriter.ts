import { useEffect, useState } from 'react';

export interface TypewriterState {
  displayed: string;
  done: boolean;
}

export function useTypewriter(
  text: string,
  speed = 38,
  startDelay = 600
): TypewriterState {
  const [charCount, setCharCount] = useState(0);
  const [done, setDone] = useState(text.length === 0);

  useEffect(() => {
    setCharCount(0);
    setDone(text.length === 0);

    if (text.length === 0) {
      return;
    }

    let intervalId: number | undefined;

    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setCharCount((prev) => {
          const next = prev + 1;
          if (next >= text.length) {
            if (intervalId !== undefined) {
              window.clearInterval(intervalId);
            }
            setDone(true);
            return text.length;
          }
          return next;
        });
      }, speed);
    }, startDelay);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
    };
  }, [text, speed, startDelay]);

  return {
    displayed: text.slice(0, charCount),
    done,
  };
}
