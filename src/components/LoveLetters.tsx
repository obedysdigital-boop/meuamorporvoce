"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Heart, Quote } from "lucide-react";
import { useState, useRef } from "react";

interface Letter {
  id: number;
  title: string;
  content: string;
  date?: string;
}

const letters: Letter[] = [
  {
    id: 1,
    title: "Sobre você",
    content: "Rebeca, não consigo explicar o que sinto quando penso em você. É uma mistura de paz, felicidade e uma vontade infinita de estar ao seu lado. Você é minha casa, meu refúgio, minha pessoa favorita no mundo inteiro.",
  },
  {
    id: 2,
    title: "Sobre nós",
    content: "Cada momento ao seu lado é um presente que eu guardo com carinho. Os risos, os silêncios, as conversas até tarde da noite. Tudo ganha um sentido especial quando é com você. Somos dois, mas funcionamos como um só.",
  },
  {
    id: 3,
    title: "Sobre o futuro",
    content: "Não sei o que o futuro nos reserva, mas sei que quero enfrentá-lo ao seu lado. Cada sonho, cada projeto, cada desafio. Quero ser sua companhia em todas as aventuras que a vida nos oferecer. Com você, tudo faz sentido.",
  },
  {
    id: 4,
    title: "Sobre o amor",
    content: "Amo o jeito que você me olha. Amo como você me faz rir. Amo sua paciência, sua inteligência, sua gentileza. Amo quem sou quando estou com você. Você me torna uma versão melhor de mim mesmo.",
  },
];

export default function LoveLetters() {
  const [revealedLetters, setRevealedLetters] = useState<number[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="py-32 px-6 bg-gradient-to-b from-nude/30 to-off-white relative overflow-hidden">
      {/* Textura de papel sutil */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      <motion.div style={{ opacity }} className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-4">
            <Heart className="text-rose-burned fill-rose-burned" size={48} strokeWidth={1.5} />
          </div>
          <h2 className="text-5xl md:text-6xl font-serif text-wine-soft mb-4">
            Cartas que nunca envelhecem
          </h2>
          <p className="text-xl text-gray-600 font-serif italic">
            Palavras escritas do coração
          </p>
        </motion.div>

        <div className="space-y-8">
          {letters.map((letter, index) => {
            const isRevealed = revealedLetters.includes(letter.id);
            
            return (
              <motion.div
                key={letter.id}
                initial={{ opacity: 0, y: 50, rotateY: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="relative"
              >
                {/* Papel com textura */}
                <motion.div
                  className="bg-gradient-to-br from-white to-nude/30 rounded-2xl p-8 md:p-12 shadow-2xl border border-rose-burned/20 relative overflow-hidden"
                  whileHover={{ scale: 1.02, boxShadow: "0 30px 60px rgba(214, 140, 152, 0.3)" }}
                  transition={{ duration: 0.3 }}
                  onClick={() => {
                    if (!isRevealed) {
                      setRevealedLetters([...revealedLetters, letter.id]);
                    }
                  }}
                  style={{ cursor: isRevealed ? "default" : "pointer" }}
                >
                  {/* Linhas sutis como papel */}
                  <div className="absolute inset-0 opacity-5" style={{
                    backgroundImage: `repeating-linear-gradient(transparent, transparent 31px, #000 31px, #000 32px)`,
                  }} />

                  <div className="relative z-10">
                    <div className="flex items-start gap-4 mb-6">
                      <Quote className="text-rose-burned/40" size={32} />
                      <h3 className="text-3xl font-serif text-wine-soft">{letter.title}</h3>
                    </div>

                    {isRevealed ? (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <p className="text-gray-700 leading-relaxed font-serif text-lg mb-6 whitespace-pre-line">
                          {letter.content}
                        </p>
                        <p className="text-right text-wine-soft font-serif italic text-lg">
                          — Junio
                        </p>
                      </motion.div>
                    ) : (
                      <motion.p
                        className="text-gray-400 font-serif italic cursor-pointer hover:text-gray-600 transition-colors"
                        whileHover={{ scale: 1.05 }}
                      >
                        Clique para ler...
                      </motion.p>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
