import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SkipForward, Volume2, VolumeX, Play } from 'lucide-react';
import { SSLogoSeal } from './BrandSeals';

export default function IntroVideoOverlay({ open, onFinish }) {
  const videoRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [muted, setMuted] = useState(true);
  const [needsTap, setNeedsTap] = useState(false);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setProgress(0);
    setMuted(true);
    setNeedsTap(false);

    const v = videoRef.current;
    if (v) {
      v.muted = true;
      v.defaultMuted = true;
      v.currentTime = 0;
      const playPromise = v.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Instead of silently skipping, let the user tap Play cleanly
          setNeedsTap(true);
        });
      }
    }

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const handleManualPlay = () => {
    const v = videoRef.current;
    if (v) {
      v.muted = true;
      v.play()
        .then(() => setNeedsTap(false))
        .catch(onFinish);
    }
  };

  const handleTimeUpdate = () => {
    const v = videoRef.current;
    if (v && v.duration) {
      setProgress(Math.min(100, (v.currentTime / v.duration) * 100));
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (v) {
      v.muted = !v.muted;
      setMuted(v.muted);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="ss-intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: 'easeInOut' }}
          className="fixed inset-0 z-[120] bg-[#0B0707] flex items-center justify-center overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="SS Hyderabad Biryani Intro Video"
        >
          {/* Fullscreen Clean Watermark-Free Video (plays once, no loop) */}
          <video
            ref={videoRef}
            src="./videos/ss-intro.mp4"
            autoPlay
            muted
            playsInline
            preload="auto"
            onTimeUpdate={handleTimeUpdate}
            onEnded={onFinish}
            onError={onFinish}
            className="w-full h-full object-cover"
          />

          {/* Subtle dark corner vignettes for crisp button contrast */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/65 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 to-transparent" />

          {/* Optional Tap-to-Play fallback if browser blocks autoplay */}
          {needsTap && (
            <button
              type="button"
              onClick={handleManualPlay}
              className="btn-gold-metallic absolute inline-flex items-center gap-2 font-extrabold text-base px-8 py-4 rounded-full shadow-2xl cursor-pointer"
            >
              <Play className="w-5 h-5 fill-current" />
              Play Intro
            </button>
          )}

          {/* Top-Left Brand Stamp */}
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-2.5">
            <SSLogoSeal className="w-10 h-10 sm:w-12 sm:h-12 drop-shadow-lg" />
            <div className="leading-tight hidden sm:block">
              <div className="font-display font-bold text-white text-base drop-shadow">
                SS Hyderabad Biryani®
              </div>
              <div className="text-[10px] font-bold tracking-[0.2em] text-[#F5C518] uppercase">
                Taste The Love Of Sharing
              </div>
            </div>
          </div>

          {/* Bottom Controls: Sound Toggle + Skip Intro */}
          <div className="absolute bottom-6 right-4 sm:bottom-8 sm:right-8 flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute intro' : 'Mute intro'}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/55 hover:bg-black/80 border border-white/25 text-white flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
            >
              {muted ? <VolumeX className="w-4.5 h-4.5" /> : <Volume2 className="w-4.5 h-4.5 text-[#F5C518]" />}
            </button>

            <button
              type="button"
              onClick={onFinish}
              className="btn-gold-metallic inline-flex items-center gap-2 font-extrabold text-xs sm:text-sm px-5 py-2.5 sm:py-3 rounded-full transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              Skip Intro
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

          {/* Sleek Gold Progress Bar Along Bottom Edge */}
          <div className="absolute bottom-0 inset-x-0 h-1.5 bg-white/15">
            <div
              className="h-full bg-gradient-to-r from-[#B81422] via-[#F5C518] to-[#FDE047] transition-[width] duration-150 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
