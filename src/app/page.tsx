"use client";

import { useState, useEffect } from "react";
import LoginScreen from "@/components/LoginScreen";
import CountdownTransition from "@/components/CountdownTransition";
import MainContent from "@/components/MainContent";
import { AnimatePresence, motion } from "framer-motion";

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showCountdown, setShowCountdown] = useState(false);
  const [showMain, setShowMain] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setShowCountdown(true);
  };

  const handleCountdownComplete = () => {
    setShowCountdown(false);
    setShowMain(true);
  };

  if (!mounted) return null;

  return (
    <main className="min-h-screen">
      <AnimatePresence mode="wait">
        {!isLoggedIn ? (
          <motion.div
            key="login"
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 1 }}
            className="fixed inset-0 z-50"
          >
            <LoginScreen onLogin={handleLogin} />
          </motion.div>
        ) : showCountdown ? (
          <motion.div
            key="countdown"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50"
          >
            <CountdownTransition onComplete={handleCountdownComplete} />
          </motion.div>
        ) : showMain ? (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <MainContent />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </main>
  );
}
