import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { config } from './data/config';
import TypewriterText from './components/TypewriterText';
import MemoryCard from './components/MemoryCard';

export default function App() {
  const [step, setStep] = useState(0); 
  const [audio, setAudio] = useState(null);
  const [clicks, setClicks] = useState(0);

  useEffect(() => {
    // Basic setup for background audio
    const music = new Audio('/bg-music.mp3'); 
    music.loop = true;
    music.volume = 0.2; // low volume
    setAudio(music);
  }, []);

  // Handle Confetti Effect
  useEffect(() => {
    if (step === 7) {
      if (audio) {
        audio.pause();
      }
      const duration = 4000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 8,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.8 },
          colors: ['#FF7EB3', '#FF758C', '#2A104E', '#ffffff']
        });
        confetti({
          particleCount: 8,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.8 },
          colors: ['#FF7EB3', '#FF758C', '#2A104E', '#ffffff']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      
      // Delay confetti to match final text appearance
      setTimeout(frame, 2000); 
    }
  }, [step]);

  const handleNext = () => {
    if (step === 0) {
      const target = new Date(config.COUNTDOWN_TARGET).getTime();
      const now = new Date().getTime();
      if (now < target) {
        alert("It's not your birthday yet! Be patient ❤️");
        return;
      }
    }

    if (step === 1 && audio && audio.paused) {
      // Audio needs interaction to play, so we trigger on click
      audio.play().catch(e => console.log("Audio play blocked", e));
    }

    if (step < 7) {
      setStep(prev => prev + 1);
    } else {
      // Final step: Easter egg
      setClicks(prev => prev + 1);
      if (clicks >= config.EASTER_EGG_CLICKS) {
        alert("You found the secret: I love you more than words can say. Forever yours.");
        setClicks(0);
      }
    }
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <motion.div key="step0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center px-6">
            <h1 className="text-2xl md:text-3xl font-serif mb-4">CHI 7AJA ZWIINA JAYA</h1>
            <p className="text-white/60 text-sm mt-4 animate-pulse">CLICKI FI AYA BLASSA</p>
          </motion.div>
        );
      case 1:
        return (
          <motion.div key="step1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center">
            <h2 className="text-xl md:text-2xl animate-pulse font-serif italic text-pink-300">LCADEUX KAYWJAD</h2>
            <p className="text-sm mt-8 text-white/40 tracking-widest uppercase">WARKI FI AYA BLASSA</p>
          </motion.div>
        );
      case 2:
        return (
          <motion.div key="step2" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="text-center px-8">
            <h2 className="text-2xl md:text-4xl font-serif leading-relaxed text-white">
               <TypewriterText text="Hada machi website o saafi ... " speed={config.TYPEWRITER_SPEED} />
            </h2>
          </motion.div>
        );
      case 3:
        return (
          <motion.div key="step3" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="text-center px-4">
            <h1 className="text-4xl md:text-6xl font-serif text-pink-400 font-bold block mb-4 filter drop-shadow-[0_0_15px_rgba(255,126,179,0.5)]">
               <TypewriterText text={`Salam ${config.HER_NAME} ❤️`} speed={config.TYPEWRITER_SPEED + 20} delay={300} />
            </h1>
          </motion.div>
        );
      case 4:
        return (
          <motion.div key="step4" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-center px-8 flex flex-col gap-6 max-w-lg">
            <p className="text-2xl md:text-3xl font-serif text-white/90">
              <TypewriterText text="Lyoma nhaar special" speed={config.TYPEWRITER_SPEED} />
            </p>
            <p className="text-3xl md:text-4xl font-serif text-pink-300 tracking-wide block min-h-[40px]">
              <TypewriterText text="7it lyoma tzaadt l7obino 🎂" speed={config.TYPEWRITER_SPEED} delay={1500} />
            </p>
          </motion.div>
        );
      case 5:
        return (
          <motion.div key="step5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center px-8 flex flex-col gap-8 max-w-lg">
            <p className="text-xl md:text-3xl font-serif leading-relaxed text-white/80">
              <TypewriterText text="Dakchi laach bghit nwajad lik chi cadeaux wakha machi chi 7aja" speed={config.TYPEWRITER_SPEED} />
            </p>
            <p className="text-2xl md:text-4xl font-serif italic text-white block min-h-[40px]">
              <TypewriterText text="Sawabt hadchi bach nfar7k" speed={config.TYPEWRITER_SPEED} delay={2200} />
            </p>
          </motion.div>
        );
      case 6:
        return (
          <motion.div key="step6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full max-w-4xl px-6 flex flex-col gap-8 items-center justify-center">
            <h2 className="text-3xl md:text-4xl font-serif text-center mb-4 text-pink-200">Dikrayat hhhhh</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full justify-center">
              {config.memories.map((m, i) => (
                <motion.div key={m.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + (i * 0.4) }} className="w-full">
                  <MemoryCard {...m} />
                </motion.div>
              ))}
            </div>
            <p className="text-center text-white/40 text-sm mt-8 animate-pulse">(Tap to continue)</p>
          </motion.div>
        );
      case 7:
        return (
          <motion.div key="step7" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 1.5 } }} className="text-center px-6 flex flex-col items-center justify-center h-full max-w-2xl mx-auto">
            <p className="text-xl md:text-2xl font-serif mb-6 leading-relaxed text-white/90">
               <TypewriterText text="Ma7adi dev darooori nsawb lik 7aja haka wakha makantch msaali kant ansawb 7aja waaa3ra..." speed={config.TYPEWRITER_SPEED-10} />
            </p>
            <p className="text-2xl md:text-3xl font-serif mb-16 text-white min-h-[40px]">
               <TypewriterText text="Walakin sawabt hadchi liik  ❤️" speed={config.TYPEWRITER_SPEED-10} delay={2500} />
            </p>
            <motion.h1 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 4.5, duration: 1 }}
              className="text-4xl md:text-6xl font-serif text-pink-400 mb-12 z-10 filter drop-shadow-[0_0_10px_rgba(255,126,179,0.8)]"
            >
              Happy Birthday 🎂
            </motion.h1>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20, scale: 0.5 }} 
              animate={{ opacity: 1, y: 0, scale: 1 }} 
              transition={{ delay: 6, duration: 2, ease: "easeOut" }}
              className="text-6xl md:text-8xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-br from-pink-300 via-purple-300 to-pink-500 py-4 filter drop-shadow-xl"
            >
              I love you
            </motion.h2>

            {/* Hidden YouTube Audio Player for the last page */}
            <iframe
              width="0"
              height="0"
              src="https://www.youtube.com/embed/O6p-_SY5DfM?autoplay=1"
              allow="autoplay"
              style={{ display: 'none' }}
            ></iframe>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center cursor-pointer select-none overflow-hidden" onClick={handleNext}>
      <AnimatePresence mode="wait">
        {renderStep()}
      </AnimatePresence>
      
      {/* Progress Indicator */}
      {step > 0 && step < 7 && (
        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-3">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className={`h-1.5 rounded-full transition-all duration-700 ease-in-out ${step >= i ? 'bg-pink-400 w-6 shadow-[0_0_8px_rgba(255,126,179,0.8)]' : 'bg-white/10 w-2'}`} />
          ))}
        </div>
      )}
    </div>
  );
}
