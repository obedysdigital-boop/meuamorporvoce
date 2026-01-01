"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Heart } from "lucide-react";
import Section from "./Section";
import MusicPlayer from "./MusicPlayer";
import Timeline from "./Timeline";
import LoveLetters from "./LoveLetters";
import ThingsILove from "./ThingsILove";
import FinalPromise from "./FinalPromise";
import RomanticQuote from "./RomanticQuote";
import { useEasterEggs } from "./EasterEggs";

export default function MainContent() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);
  const { triggerEasterEgg, EasterEggModal } = useEasterEggs();

  return (
    <div className="min-h-screen bg-off-white overflow-hidden relative">
      {/* Partículas discretas no background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {Array.from({ length: 25 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-rose-burned/15 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0.1, 0.3, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 5 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <MusicPlayer />
      <EasterEggModal />
      
      {/* Hero Section */}
      <motion.div 
        className="relative h-screen flex flex-col items-center justify-center text-center px-4"
        style={{ opacity, scale }}
      >
        <div className="absolute inset-0 z-0 overflow-hidden opacity-30">
             <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-rose-burned/20 rounded-full blur-[120px]" />
             <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-gold-matte/10 rounded-full blur-[100px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10"
        >
          <div className="mb-6 flex justify-center">
             <motion.div
               animate={{ scale: [1, 1.1, 1] }}
               transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
             >
                <Heart className="text-rose-burned fill-rose-burned/20" size={48} strokeWidth={1.5} />
             </motion.div>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif text-wine-soft mb-6 tracking-tight">
            Nossa história, <br />
            <span className="italic text-rose-burned">registrada em momentos.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 font-light max-w-2xl mx-auto">
            Cada sorriso, cada fase, cada lembrança.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-400"
        >
          <ChevronDown size={32} />
        </motion.div>
      </motion.div>

      {/* Content Sections */}
      <div className="relative z-10">
        <Section
          title="O começo de tudo"
          subtitle="Quando nossos olhares se cruzaram"
          description="Lembro exatamente de como tudo começou. A timidez, o primeiro sorriso, e aquela sensação de que algo especial estava prestes a acontecer. Foi ali que minha vida mudou para melhor."
          images={[
            "/media/images/WhatsApp Image 2025-12-31 at 22.33.45.jpeg",
            "/media/images/WhatsApp Image 2025-12-31 at 22.33.45 (1).jpeg",
            "/media/images/WhatsApp Image 2025-12-31 at 22.33.45 (2).jpeg",
            "/media/images/WhatsApp Image 2025-12-31 at 22.33.45 (3).jpeg",
            "/media/images/WhatsApp Image 2025-12-31 at 22.33.45 (4).jpeg",
          ]}
          onHeartClick={() => triggerEasterEgg()}
        />

        <RomanticQuote quote="O amor mora nos detalhes." />

        <Section
          title="Nossos primeiros momentos"
          subtitle="Descobrindo o mundo juntos"
          description="Os primeiros encontros, as conversas intermináveis, as risadas que faziam a barriga doer. Cada segundo ao seu lado confirmava o que meu coração já sabia: você é a pessoa certa."
          reverse
          images={[
            "/media/images/WhatsApp Image 2025-12-31 at 22.33.45 (5).jpeg",
            "/media/images/WhatsApp Image 2025-12-31 at 22.33.45 (6).jpeg",
            "/media/images/WhatsApp Image 2025-12-31 at 22.33.45 (7).jpeg",
            "/media/images/WhatsApp Image 2025-12-31 at 22.33.45 (8).jpeg",
            "/media/images/WhatsApp Image 2025-12-31 at 22.33.45d.jpeg",
          ]}
          onHeartClick={() => triggerEasterEgg()}
        />

        <RomanticQuote quote="Com você, o tempo desacelera." />

        {/* Timeline */}
        <Timeline />

        <RomanticQuote quote="Não foi sorte. Foi escolha." />

        <Section
          title="Viagens e descobertas"
          subtitle="Colecionando memórias pelo caminho"
          description="Não importa o destino, desde que eu esteja com você. Cada lugar que visitamos se torna mais bonito com a sua presença. O mundo é gigante, mas meu lugar favorito é ao seu lado."
          images={[
            "/media/images/WhatsApp Image 2025-12-31 at 22.33.45j.jpeg",
            "/media/images/WhatsApp Image 2025-12-31 at 22.33.45k.jpeg",
            "/media/images/WhatsApp Image 2025-12-31 at 22.33.45q.jpeg",
            "/media/images/WhatsApp Image 2025-12-31 at 22.33.45v.jpeg",
            "/media/images/WhatsApp Image 2025-12-31 at 22.46.15.jpeg",
          ]}
          onHeartClick={() => triggerEasterEgg()}
        />

        {/* Cartas Digitais */}
        <LoveLetters />

        <Section
          title="Momentos simples, amor gigante"
          subtitle="A felicidade mora nos detalhes"
          description="É no café da manhã de domingo, no filme no sofá, no abraço depois de um dia cansativo. Nossa rotina é meu refúgio, e nosso amor transforma o comum em extraordinário."
          reverse
          images={[
            "/media/images/WhatsApp Image 2025-12-31 at 22.46.15 (1).jpeg",
            "/media/images/WhatsApp Image 2025-12-31 at 22.46.15 (2).jpeg",
            "/media/images/WhatsApp Image 2025-12-31 at 22.46.15 (3).jpeg",
            "/media/images/WhatsApp Image 2025-12-31 at 22.46.15 (4).jpeg",
            "/media/images/WhatsApp Image 2025-12-31 at 22.46.15 (5).jpeg",
          ]}
          onHeartClick={() => triggerEasterEgg()}
        />

        {/* Coisas que amo em você */}
        <ThingsILove />

        <RomanticQuote quote="Você é minha casa, meu refúgio, minha pessoa favorita." />

        <Section
          title="Hoje e sempre"
          subtitle="O melhor ainda está por vir"
          description="Olhar para trás e ver tudo o que construímos me enche de orgulho. Mas olhar para frente e saber que tenho você para o resto da vida me enche de esperança. Eu te amo, hoje mais do que ontem."
          images={[
            "/media/images/WhatsApp Image 2025-12-31 at 22.46.15 (6).jpeg",
            "/media/images/WhatsApp Image 2025-12-31 at 22.46.15 (7).jpeg",
            "/media/images/WhatsApp Image 2025-12-31 at 22.46.15 (8).jpeg",
            "/media/images/WhatsApp Image 2025-12-31 at 22.46.15 (9).jpeg",
            "/media/images/WhatsApp Image 2025-12-31 at 22.46.15 (10).jpeg",
            "/media/images/WhatsApp Image 2025-12-31 at 22.46.15 (11).jpeg",
          ]}
          onHeartClick={() => triggerEasterEgg()}
        />

        {/* Promessa Final */}
        <FinalPromise />
      </div>
    </div>
  );
}
