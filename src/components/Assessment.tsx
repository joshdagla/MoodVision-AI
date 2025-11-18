import { useState, useEffect } from "react";

const sentences = [
  "Detecting your emotion in real time...",
  "Analyzing facial expressions with YOLOv11",
  "Listening to tone, pitch & energy",
  "Fusing vision + audio for maximum accuracy",
  "Ready when you are — just press Start!"
];

export default function Assessment() {
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [charIndex, setCharIndex] = useState(0);

  // Change sentence every ~6 seconds
  useEffect(() => {
    const sentenceTimer = setInterval(() => {
      setCurrentSentenceIndex((prev) => (prev + 1) % sentences.length);
      setCharIndex(0);           // reset typewriter
      setDisplayedText("");      // clear text
    }, 6000);

    return () => clearInterval(sentenceTimer);
  }, []);

  // Typewriter effect for the current sentence
  useEffect(() => {
    if (charIndex < sentences[currentSentenceIndex].length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + sentences[currentSentenceIndex][charIndex]);
        setCharIndex(charIndex + 1);
      }, 70); // speed of typing (70ms = natural feel)

      return () => clearTimeout(timeout);
    }
  }, [charIndex, currentSentenceIndex]);

  return (
    <div className="mt-16 flex items-center justify-center">
        <div className="w-120 h-28 bg-slate-950 border-2 border-orange-100 rounded-lg px-8">
                <p className="mt-2 text-orange-100 text-xl text-left font-mono font-2xl">
                 ❯ {displayedText}{/* Blinking cursor */}
                <span className="animate-pulse ml-1">|</span>
                </p>
        </div>
    </div>
  );
}
