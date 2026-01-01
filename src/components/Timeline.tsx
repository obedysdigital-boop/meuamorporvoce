"use client";

import { motion } from "framer-motion";
import { Heart, MessageCircle, MapPin, Plane, Sparkles, Infinity as InfinityIcon } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

interface TimelineEvent {
  icon: React.ReactNode;
  title: string;
  date?: string;
  description: string;
  image?: string;
}

const timelineEvents: TimelineEvent[] = [
  {
    icon: <MessageCircle className="text-rose-burned" size={24} />,
    title: "Primeira conversa",
    description: "Aquele primeiro 'oi' que mudou tudo. O começo de algo que eu nem sabia que estava esperando.",
  },
  {
    icon: <MapPin className="text-wine-soft" size={24} />,
    title: "Primeiro encontro",
    description: "Nervosismo, expectativa e aquela certeza de que algo especial estava prestes a acontecer.",
  },
  {
    icon: <Heart className="text-rose-burned fill-rose-burned" size={24} />,
    title: "Primeiro 'eu te amo'",
    description: "Três palavras que nunca foram ditas com tanto significado. O momento em que tudo fez sentido.",
  },
  {
    icon: <Plane className="text-gold-matte" size={24} />,
    title: "Primeira viagem",
    description: "Descobrir o mundo ao seu lado. Cada lugar se torna especial quando você está presente.",
  },
  {
    icon: <Sparkles className="text-rose-burned" size={24} />,
    title: "Momentos marcantes",
    description: "Aqueles segundos que ficam gravados para sempre. A felicidade em sua forma mais pura.",
  },
  {
    icon: <InfinityIcon className="text-wine-soft" size={24} />,
    title: "Hoje e o que ainda vem",
    description: "O presente é perfeito, mas o futuro é ainda mais promissor. Sempre juntos, sempre crescendo.",
  },
];

export default function Timeline() {
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null);

  return (
    <section className="py-32 px-6 bg-gradient-to-b from-off-white to-nude/30 relative overflow-hidden">
      {/* Partículas de fundo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-rose-burned/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-serif text-wine-soft mb-4">
            Nossa linha do tempo
          </h2>
          <p className="text-xl text-gray-600 font-serif italic">
            Momentos que marcaram nossa história
          </p>
        </motion.div>

        <div className="relative">
          {/* Linha vertical */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-rose-burned/30 via-rose-burned/50 to-rose-burned/30 transform md:-translate-x-1/2" />

          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Ícone no centro */}
                <div className="relative z-10 flex-shrink-0">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-rose-burned/30 cursor-pointer"
                    onClick={() => setSelectedEvent(selectedEvent === index ? null : index)}
                  >
                    {event.icon}
                  </motion.div>
                  <div className="absolute inset-0 bg-rose-burned/20 rounded-full blur-xl -z-10" />
                </div>

                {/* Conteúdo */}
                <motion.div
                  className={`flex-1 bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-rose-burned/20 ${
                    index % 2 === 0 ? "md:mr-auto md:max-w-md" : "md:ml-auto md:max-w-md"
                  }`}
                  whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(214, 140, 152, 0.2)" }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-2xl font-serif text-wine-soft mb-2">{event.title}</h3>
                  {event.date && (
                    <p className="text-sm text-gray-500 mb-3 font-sans">{event.date}</p>
                  )}
                  <p className="text-gray-600 leading-relaxed font-sans">{event.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal para eventos selecionados (futuro) */}
      {selectedEvent !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedEvent(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl p-8 max-w-md shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-3xl font-serif text-wine-soft mb-4">
              {timelineEvents[selectedEvent].title}
            </h3>
            <p className="text-gray-600 leading-relaxed font-sans">
              {timelineEvents[selectedEvent].description}
            </p>
            <button
              onClick={() => setSelectedEvent(null)}
              className="mt-6 text-rose-burned font-medium hover:underline"
            >
              Fechar
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
