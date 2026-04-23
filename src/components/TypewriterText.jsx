import { useState, useEffect } from 'react';

export default function TypewriterText({ text, delay = 0, speed = 50 }) {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let timeout;
    let i = 0;
    setDisplayedText('');
    
    const startTyping = () => {
      timeout = setInterval(() => {
        // use function slice to ensure we get up to i+1
        const char = text.slice(0, i + 1);
        setDisplayedText(char);
        i++;
        if (i >= text.length) {
          clearInterval(timeout);
        }
      }, speed);
    };

    const initialDelay = setTimeout(startTyping, delay);

    return () => {
      clearInterval(timeout);
      clearTimeout(initialDelay);
    };
  }, [text, delay, speed]);

  return <span className="inline-block relative">{displayedText}</span>;
}
