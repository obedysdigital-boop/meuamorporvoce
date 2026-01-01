"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

interface RomanticQuoteProps {
  quote: string;
}

export default function RomanticQuote({ quote }: RomanticQuoteProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="py-20 px-6 text-center"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="flex justify-center mb-6"
        >
          <Quote className="text-rose-burned/40" size={48} />
        </motion.div>
        <p className="text-2xl md:text-3xl font-serif italic text-gray-700 leading-relaxed">
          {quote}
        </p>
      </div>
    </motion.div>
  );
}
