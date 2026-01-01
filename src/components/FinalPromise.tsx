"use client";

import { motion } from "framer-motion";
import { Heart, Infinity as InfinityIcon } from "lucide-react";

export default function FinalPromise() {
  return (
    <section className="py-32 px-6 bg-gradient-to-b from-nude/40 via-rose-burned/5 to-off-white relative overflow-hidden">
      {/* Efeito de luz suave */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-rose-burned/10 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gold-matte/10 rounded-full blur-2xl" />
      </div>

      <div className="max-w-3xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="flex justify-center mb-8"
          >
            <InfinityIcon className="text-rose-burned" size={64} strokeWidth={1.5} />
          </motion.div>

          <h2 className="text-5xl md:text-7xl font-serif text-wine-soft mb-8 leading-tight">
            Hoje, amanhã e sempre
          </h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="space-y-6 text-xl md:text-2xl text-gray-700 font-serif leading-relaxed"
          >
            <p>
              Rebeca, olhar para trás e ver tudo o que vivemos me enche de gratidão.
            </p>
            <p>
              Olhar para o presente e ter você ao meu lado me enche de paz.
            </p>
            <p className="text-rose-burned font-semibold">
              Olhar para o futuro e saber que estaremos juntos me enche de esperança.
            </p>
            <p className="pt-6 text-2xl md:text-3xl text-wine-soft">
              Eu te amo, hoje mais do que ontem, mas menos do que amanhã.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-16 pt-8 border-t border-rose-burned/20"
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <Heart className="text-rose-burned fill-rose-burned" size={32} strokeWidth={1.5} />
            </div>
            <p className="text-2xl md:text-3xl font-serif text-wine-soft">
              Junio & Vitoria Rebeca
            </p>
            <p className="text-xl text-gray-600 font-serif italic mt-2">
              — nossa história continua.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
