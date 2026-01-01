"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface LoginScreenProps {
  onLogin: () => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "EuTeAmoPraSempre") {
      onLogin();
    } else {
      setError(true);
      setPassword("");
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-nude via-off-white to-rose-burned/20 overflow-hidden px-4">
      {/* Background decoration */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-rose-burned/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-wine-soft/5 rounded-full blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-md bg-white/50 backdrop-blur-xl border border-white/60 p-10 rounded-3xl shadow-2xl shadow-rose-burned/10 z-10 text-center"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <p className="text-wine-soft font-serif italic text-lg mb-6 opacity-80">
            "Algumas histórias merecem ser protegidas."
          </p>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError(false);
              }}
              placeholder="Digite a senha..."
              className={cn(
                "w-full px-5 py-4 bg-white/70 border rounded-xl outline-none transition-all duration-300 text-center font-serif placeholder:font-sans placeholder:text-gray-400 text-wine-soft text-lg",
                error
                  ? "border-red-300 focus:border-red-400 shadow-[0_0_0_4px_rgba(252,165,165,0.2)]"
                  : "border-white/70 focus:border-rose-burned/60 focus:shadow-[0_0_0_4px_rgba(214,140,152,0.15)]"
              )}
            />
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute left-0 right-0 -bottom-6 text-xs text-rose-burned font-medium mt-1"
              >
                Senha incorreta, meu amor. Tente de novo.
              </motion.p>
            )}
          </div>

          <motion.button
            whileHover={{ scale: 1.02, backgroundColor: "rgba(140, 58, 72, 0.95)", boxShadow: "0 10px 30px rgba(140, 58, 72, 0.3)" }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full py-4 bg-wine-soft text-white font-medium rounded-xl shadow-xl shadow-wine-soft/30 transition-all duration-300 text-lg font-serif"
          >
            Entrar na nossa história
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
