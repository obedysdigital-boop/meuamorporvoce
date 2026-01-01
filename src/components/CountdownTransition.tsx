"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

interface CountdownTransitionProps {
  onComplete: () => void;
}

const loveMessages = [
  "Rebeca, você é o amor da minha vida",
  "Cada momento ao seu lado é um presente",
  "2026 será ainda mais especial com você",
  "Eu te amo além das palavras",
  "Você é minha felicidade, minha paz, meu tudo",
  "Que 2026 nos traga ainda mais momentos incríveis juntos",
  "Você é a melhor coisa que já me aconteceu",
  "Nosso amor só cresce a cada dia que passa",
  "Obrigado por ser você, meu amor",
  "Feliz 2026, minha vida! Vamos juntos sempre!",
];

export default function CountdownTransition({ onComplete }: CountdownTransitionProps) {
  const [countdown, setCountdown] = useState(10);
  const [showFireworks, setShowFireworks] = useState(false);
  const [currentMessage, setCurrentMessage] = useState(0);
  const [fireworks, setFireworks] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setShowFireworks(true);
      // Criar múltiplos fogos de artifício
      const newFireworks = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 2,
      }));
      setFireworks(newFireworks);
      
      // Atualizar mensagens a cada 1.5 segundos
      const messageInterval = setInterval(() => {
        setCurrentMessage((prev) => (prev + 1) % loveMessages.length);
      }, 1500);

      // Completar após 8 segundos de fogos
      const completeTimer = setTimeout(() => {
        onComplete();
      }, 8000);

      return () => {
        clearInterval(messageInterval);
        clearTimeout(completeTimer);
      };
    }
  }, [countdown, onComplete]);

  // Criar novos fogos periodicamente
  useEffect(() => {
    if (!showFireworks) return;
    
    const interval = setInterval(() => {
      const newFirework = {
        id: Date.now(),
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: 0,
      };
      setFireworks((prev) => [...prev.slice(-15), newFirework]);
    }, 800);

    return () => clearInterval(interval);
  }, [showFireworks]);

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-wine-soft via-rose-burned/90 to-nude overflow-hidden">
      {/* Estrelas de fundo */}
      <div className="absolute inset-0">
        {Array.from({ length: 50 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        {countdown > 0 ? (
          <>
            {/* Contagem regressiva */}
            <motion.div
              key={countdown}
              initial={{ scale: 0, opacity: 0, rotate: -180 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0, opacity: 0, rotate: 180 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-white/20 rounded-full blur-3xl scale-150" />
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10"
              >
                <h1 className="text-9xl md:text-[12rem] font-serif text-white font-bold drop-shadow-2xl">
                  {countdown}
                </h1>
              </motion.div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 text-2xl md:text-3xl text-white/90 font-serif italic"
            >
              A virada está chegando...
            </motion.p>
          </>
        ) : (
          <>
            {/* Tela de fogos e mensagens */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentMessage}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -30, scale: 0.9 }}
                transition={{ duration: 0.6 }}
                className="relative z-20"
              >
                <div className="flex justify-center mb-8">
                  <motion.div
                    animate={{
                      scale: [1, 1.2, 1],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Heart className="text-white fill-white" size={64} strokeWidth={1.5} />
                  </motion.div>
                </div>
                <h2 className="text-4xl md:text-6xl font-serif text-white font-bold mb-4 drop-shadow-2xl">
                  Feliz 2026!
                </h2>
                <p className="text-xl md:text-3xl text-white/95 font-serif italic max-w-3xl mx-auto drop-shadow-lg">
                  {loveMessages[currentMessage]}
                </p>
                <p className="mt-6 text-lg md:text-xl text-white/80 font-sans">
                  — Junio
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Fogos de artifício */}
            {fireworks.map((firework) => (
              <Firework
                key={firework.id}
                x={firework.x}
                y={firework.y}
                delay={firework.delay}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
}

function Firework({ x, y, delay }: { x: number; y: number; delay: number }) {
  const colors = [
    "#FFD700", // dourado
    "#FF6B9D", // rosa
    "#C5A065", // dourado fosco
    "#FFFFFF", // branco
    "#FFB6C1", // rosa claro
    "#D68C98", // rose-burned
  ];

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${x}%`,
        top: `${y}%`,
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{
        scale: [0, 1.5, 0],
        opacity: [0, 1, 0],
      }}
      transition={{
        duration: 2,
        delay,
        ease: "easeOut",
      }}
    >
      {/* Explosão central */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: `radial-gradient(circle, ${colors[Math.floor(Math.random() * colors.length)]}, transparent)`,
          width: "20px",
          height: "20px",
        }}
      />
      
      {/* Partículas */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 360) / 12;
        const distance = 40;
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        return (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: "8px",
              height: "8px",
              background: color,
              left: "50%",
              top: "50%",
            }}
            initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            animate={{
              x: Math.cos((angle * Math.PI) / 180) * distance,
              y: Math.sin((angle * Math.PI) / 180) * distance,
              scale: [1, 0.5, 0],
              opacity: [1, 0.8, 0],
            }}
            transition={{
              duration: 1.5,
              delay: delay + 0.2,
              ease: "easeOut",
            }}
          />
        );
      })}
    </motion.div>
  );
}
