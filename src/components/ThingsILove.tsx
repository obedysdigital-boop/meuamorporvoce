"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const thingsILove = [
  "Seu sorriso",
  "Seu jeito de me olhar",
  "Seu cuidado comigo",
  "Seu apoio incondicional",
  "Seu olhar",
  "Sua inteligência",
  "Sua gentileza",
  "Suas risadas",
  "Seus abraços",
  "Seu coração",
  "A forma como você me faz sentir",
  "Cada momento ao seu lado",
];

export default function ThingsILove() {
  return (
    <section className="py-32 px-6 bg-gradient-to-b from-off-white via-white to-nude/20 relative overflow-hidden">
      {/* Partículas sutis */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 bg-rose-burned/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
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
            Coisas que amo em você
          </h2>
          <p className="text-xl text-gray-600 font-serif italic">
            Pequenas e grandes razões para te amar
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {thingsILove.map((thing, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ 
                scale: 1.1, 
                rotate: [0, -2, 2, 0],
                boxShadow: "0 20px 40px rgba(214, 140, 152, 0.3)",
              }}
              className="group relative bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-rose-burned/20 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                >
                  <Heart className="text-rose-burned fill-rose-burned/30" size={24} strokeWidth={1.5} />
                </motion.div>
                <p className="text-lg font-serif text-gray-700 group-hover:text-wine-soft transition-colors">
                  {thing}
                </p>
              </div>

              {/* Efeito hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-rose-burned/10 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                initial={false}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
