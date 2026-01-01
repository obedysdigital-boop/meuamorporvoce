"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, X } from "lucide-react";

const easterEggMessages = [
  "Você é a melhor parte do meu dia ❤️",
  "Eu te amo mais do que as palavras podem expressar 💕",
  "Você é minha pessoa favorita no mundo inteiro 🌟",
  "Cada dia ao seu lado é um presente 🎁",
  "Você me completa de uma forma que nunca imaginei possível 💖",
  "Obrigado por ser exatamente quem você é ✨",
];

export function useEasterEggs() {
  const [showMessage, setShowMessage] = useState(false);
  const [currentMessage, setCurrentMessage] = useState("");

  const triggerEasterEgg = (message?: string) => {
    const msg = message || easterEggMessages[Math.floor(Math.random() * easterEggMessages.length)];
    setCurrentMessage(msg);
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 4000);
  };

  useEffect(() => {
    // Easter egg no scroll até o fim
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      const clientHeight = document.documentElement.clientHeight;
      
      if (scrollTop + clientHeight >= scrollHeight - 100) {
        // Só mostra uma vez
        const shown = sessionStorage.getItem("scrollEasterEgg");
        if (!shown) {
          triggerEasterEgg("Você chegou ao fim... mas nossa história continua para sempre 💕");
          sessionStorage.setItem("scrollEasterEgg", "true");
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const EasterEggModal = () => (
    <AnimatePresence>
      {showMessage && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          className="fixed bottom-6 right-6 z-50 max-w-sm"
        >
          <motion.div
            className="bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-2xl border border-rose-burned/30 relative"
            whileHover={{ scale: 1.02 }}
          >
            <button
              onClick={() => setShowMessage(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-wine-soft transition-colors"
            >
              <X size={20} />
            </button>
            <div className="flex items-start gap-3">
              <Heart className="text-rose-burned fill-rose-burned flex-shrink-0 mt-1" size={24} />
              <p className="text-gray-700 font-serif text-lg">{currentMessage}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return { triggerEasterEgg, EasterEggModal };
}
