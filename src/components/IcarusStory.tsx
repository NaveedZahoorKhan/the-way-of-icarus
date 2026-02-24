import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, Loader2, Sparkles } from 'lucide-react';
import { generateIcarusFrame } from '../services/gemini';

interface Frame {
  id: number;
  title: string;
  prompt: string;
  caption: string;
  image: string | null;
}

const STORY_FRAMES: Omit<Frame, 'image'>[] = [
  {
    id: 0,
    title: "The Call",
    prompt: "Icarus standing on a jagged Mediterranean cliff at dawn, looking up at a distant, ethereal sun. His father Daedalus is a shadow in the background. Minimalist charcoal and gold.",
    caption: "The source is not a destination, but a direction. We listen to the call before we understand the song."
  },
  {
    id: 1,
    title: "The Craft",
    prompt: "Close up of intricate wings made of feathers and golden wax. A single drop of wax is falling. Rick Rubin aesthetic, high detail, minimalist background.",
    caption: "To create is to build a bridge between the seen and the unseen. The tools are secondary to the intent."
  },
  {
    id: 2,
    title: "Ascension",
    prompt: "Icarus soaring high above a minimalist, geometric ocean. Clouds are like brushstrokes. He is moving towards a brilliant gold light. Sense of immense scale.",
    caption: "Gravity is a suggestion until we decide to leave the earth. In the air, we find our true weight."
  },
  {
    id: 3,
    title: "The Zenith",
    prompt: "Icarus almost touching a massive, textured golden sun. His wings are glowing, wax beginning to melt into liquid gold. Blinding light, dramatic contrast.",
    caption: "The heat of the sun is the price of the view. We burn to see what others only dream of."
  },
  {
    id: 4,
    title: "The Descent",
    prompt: "Icarus falling vertically through a dark, starless sky. Golden feathers are trailing behind him like embers. A sense of tragic beauty and speed.",
    caption: "The fall is as much a part of the flight as the rise. Failure is just the earth reclaiming its own."
  },
  {
    id: 5,
    title: "The Return",
    prompt: "A single golden feather floating on the surface of a dark, calm sea. The sun is setting on the horizon, a thin gold line. Peace, finality, minimalist.",
    caption: "Everything returns to the source. The art remains in the ripples we left behind."
  }
];

export const IcarusStory: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [frames, setFrames] = useState<Frame[]>(STORY_FRAMES.map(f => ({ ...f, image: null })));
  const [loading, setLoading] = useState(false);

  const currentFrame = frames[currentIndex];

  const loadFrameImage = async (index: number) => {
    if (frames[index].image) return;

    setLoading(true);
    const imageUrl = await generateIcarusFrame(frames[index].prompt);
    if (imageUrl) {
      setFrames(prev => prev.map((f, i) => i === index ? { ...f, image: imageUrl } : f));
    }
    setLoading(false);
  };

  useEffect(() => {
    loadFrameImage(currentIndex);
  }, [currentIndex]);

  const nextFrame = () => {
    if (currentIndex < frames.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevFrame = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#050505]">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-20 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]" />
      
      {/* Navigation Progress */}
      <div className="absolute top-12 left-0 w-full px-12 flex justify-between items-center z-50">
        <div className="flex gap-2">
          {frames.map((_, i) => (
            <div 
              key={i}
              className={`h-1 transition-all duration-500 rounded-full ${i === currentIndex ? 'w-12 bg-amber-500' : 'w-4 bg-white/20'}`}
            />
          ))}
        </div>
        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
          Frame {currentIndex + 1} / {frames.length}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-6xl px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Image Section */}
          <div className="lg:col-span-7 relative aspect-[16/9] group">
            <div className="absolute -inset-4 bg-amber-500/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            
            <div className="relative w-full h-full overflow-hidden rounded-sm border border-white/10 glass-panel shadow-2xl">
              {loading && !currentFrame.image ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/40">
                  <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
                  <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">Visualizing the myth...</p>
                </div>
              ) : currentFrame.image ? (
                <motion.img
                  initial={{ scale: 1.1, filter: 'blur(10px)' }}
                  animate={{ scale: 1, filter: 'blur(0px)' }}
                  transition={{ duration: 1.5 }}
                  src={currentFrame.image}
                  alt={currentFrame.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                   <Sparkles className="w-8 h-8 text-white/10" />
                   <button 
                    onClick={() => loadFrameImage(currentIndex)}
                    className="font-mono text-[10px] uppercase tracking-widest text-white/40 hover:text-amber-500 transition-colors"
                   >
                     Initialize Vision
                   </button>
                </div>
              )}
            </div>
          </div>

          {/* Text Section */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-8">
            <div className="space-y-2">
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="font-mono text-[11px] uppercase tracking-[0.4em] text-amber-500/80"
              >
                {currentFrame.title}
              </motion.span>
              <motion.h1 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-5xl md:text-7xl font-serif italic font-light tracking-tight text-white leading-[0.9]"
              >
                The Way of <br />
                <span className="not-italic font-bold text-amber-500">Icarus.</span>
              </motion.h1>
            </div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-xl md:text-2xl font-serif text-white/70 leading-relaxed italic border-l-2 border-amber-500/30 pl-8 py-2"
            >
              "{currentFrame.caption}"
            </motion.p>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex items-center gap-8 pt-4"
            >
              <button
                onClick={prevFrame}
                disabled={currentIndex === 0 || loading}
                className="p-4 rounded-full border border-white/10 hover:bg-white/5 disabled:opacity-20 disabled:cursor-not-allowed transition-all group"
              >
                <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
              </button>
              <button
                onClick={nextFrame}
                disabled={currentIndex === frames.length - 1 || loading}
                className="flex-1 py-4 px-8 rounded-full bg-white text-black font-mono text-xs uppercase tracking-[0.2em] font-bold hover:bg-amber-500 hover:text-white transition-all flex items-center justify-center gap-2 group"
              >
                Next Chapter
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Footer Branding */}
      <div className="absolute bottom-12 left-0 w-full px-12 flex justify-between items-end pointer-events-none">
        <div className="space-y-1">
          <div className="font-mono text-[9px] uppercase tracking-[0.5em] text-white/20">A Visual Meditation</div>
          <div className="font-serif italic text-sm text-white/40">Inspired by the Creative Act</div>
        </div>
        <div className="font-mono text-[9px] uppercase tracking-[0.5em] text-white/20">MMXXVI</div>
      </div>

      {/* Depth Elements */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-amber-500/5 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-amber-500/5 blur-[150px] rounded-full animate-pulse delay-700" />
    </div>
  );
};
