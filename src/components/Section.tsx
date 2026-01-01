"use client";

import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectFade, Autoplay, Pagination, Navigation } from "swiper/modules";
import Image from "next/image";
import { Heart } from "lucide-react";
import { useState } from "react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import "swiper/css/navigation";

interface SectionProps {
  title: string;
  subtitle: string;
  description?: string;
  images: string[];
  reverse?: boolean;
  onHeartClick?: () => void;
}

export default function Section({ title, subtitle, description, images, reverse = false, onHeartClick }: SectionProps) {
  const [heartClicked, setHeartClicked] = useState(false);
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className={`flex flex-col ${reverse ? "lg:flex-row-reverse" : "lg:flex-row"} items-center gap-12 py-32 px-6 max-w-7xl mx-auto`}
    >
      {/* Text Content */}
      <div className="flex-1 space-y-6 text-center lg:text-left">
        <div className="flex items-center justify-center lg:justify-start gap-4">
          <h2 className="text-4xl lg:text-5xl font-serif text-wine-soft leading-tight">
            {title}
          </h2>
          <motion.div
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              setHeartClicked(true);
              onHeartClick?.();
              setTimeout(() => setHeartClicked(false), 1000);
            }}
            className="cursor-pointer"
          >
            <Heart
              className={`transition-all ${heartClicked ? "text-rose-burned fill-rose-burned" : "text-rose-burned/50"}`}
              size={32}
              strokeWidth={1.5}
            />
          </motion.div>
        </div>
        <h3 className="text-xl text-rose-burned font-medium font-serif italic">
          {subtitle}
        </h3>
        {description && (
          <p className="text-gray-600 leading-relaxed font-sans max-w-lg mx-auto lg:mx-0">
            {description}
          </p>
        )}
      </div>

      {/* Carousel */}
      <div className="flex-1 w-full max-w-xl">
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
          className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden shadow-2xl shadow-rose-burned/30 border-4 border-white/80"
        >
          <Swiper
            modules={[EffectFade, Autoplay, Pagination, Navigation]}
            effect="fade"
            spaceBetween={0}
            slidesPerView={1}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            pagination={{ 
              clickable: true, 
              dynamicBullets: true,
            }}
            loop={true}
            className="w-full h-full"
          >
            {images.map((src, index) => (
              <SwiperSlide key={index} className="relative w-full h-full">
                <Image
                  src={src}
                  alt={`${title} - imagem ${index + 1}`}
                  fill
                  className="object-cover"
                  priority={index === 0}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  quality={90}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </motion.section>
  );
}
