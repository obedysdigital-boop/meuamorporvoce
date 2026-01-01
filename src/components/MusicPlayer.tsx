"use client";

import { useState, useRef, useEffect } from "react";
import { Play, Pause, Music } from "lucide-react";
import { motion } from "framer-motion";

const songs = [
  { src: "/media/music/0003  Melim - Meu Abrigo.mp3", name: "Meu Abrigo - Melim" },
  { src: "/media/music/John Legend - All of Me (Official Video)_256k.mp3", name: "All of Me - John Legend" },
];

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSongEnd = () => {
    setCurrentSongIndex((prev) => (prev + 1) % songs.length);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.addEventListener("ended", handleSongEnd);
      return () => {
        audioRef.current?.removeEventListener("ended", handleSongEnd);
      };
    }
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play();
      }
    }
  }, [currentSongIndex]);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1 }}
      className="fixed bottom-6 left-6 z-50"
    >
      <audio ref={audioRef} loop={false}>
        <source src={songs[currentSongIndex].src} type="audio/mp3" />
      </audio>

      <button
        onClick={togglePlay}
        className="flex items-center gap-3 bg-white/90 backdrop-blur-md px-4 py-3 rounded-full shadow-xl border border-white/50 hover:bg-white transition-all group hover:shadow-2xl hover:shadow-rose-burned/20"
      >
        <div className="relative">
          <div className={`absolute inset-0 bg-rose-burned/20 rounded-full animate-ping ${isPlaying ? "opacity-100" : "opacity-0"}`} />
          <div className="relative z-10 w-10 h-10 bg-rose-burned rounded-full flex items-center justify-center text-white shadow-lg">
            {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-1" />}
          </div>
        </div>
        <div className="pr-2">
          <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Trilha Sonora</p>
          <p className="text-sm text-wine-soft font-serif italic">{songs[currentSongIndex].name}</p>
        </div>
      </button>
    </motion.div>
  );
}
