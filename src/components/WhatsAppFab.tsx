"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { EASE } from "./shared";

export default function WhatsAppFab() {
  return (
    <motion.a
      href="https://wa.me/6281290001234?text=Halo%20RasaTani%20Fresh%2C%20saya%20ingin%20bertanya%20tentang%20pemasokan%20buah."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.6, duration: 0.6, ease: EASE }}
      className="group fixed right-5 bottom-5 z-50 flex items-center gap-3 rounded-full bg-pine p-4 text-cream shadow-2xl shadow-pine/40 transition-colors hover:bg-moss md:right-8 md:bottom-8"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-pine/40 [animation-duration:2.4s]" />
      <MessageCircle className="h-5.5 w-5.5" strokeWidth={2} />
      <span className="hidden max-w-0 overflow-hidden text-sm font-bold whitespace-nowrap transition-all duration-500 group-hover:max-w-[10rem] md:block">
        Chat with us
      </span>
    </motion.a>
  );
}
