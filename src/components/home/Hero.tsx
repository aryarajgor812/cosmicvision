"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useAnimation } from "@/context/AnimationContext";

export default function Hero() {
  const { hasHeroAnimationPlayed, setHeroAnimationPlayed } = useAnimation();
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["end end", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  useEffect(() => {
    if (!hasHeroAnimationPlayed) {
      setHeroAnimationPlayed(true);
    }
  }, [hasHeroAnimationPlayed, setHeroAnimationPlayed]);

  const text = "PhotoNest Studio";
  const colors = ["#B91C1C", "#FBBF24", "#EC4899"];

  return (
    <motion.section
      ref={targetRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-background"
      style={{ opacity }}
    >
      <motion.div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1592214388339-add969234857?q=80&w=2070&auto=format&fit=crop')",
          y,
          scale,
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </motion.div>

      <div className="container relative z-10 px-4 py-32 mx-auto flex flex-col items-center text-center">
        <motion.h1
          className="text-4xl md:text-6xl lg:text-8xl font-cinzel font-bold leading-tight md:leading-tight mb-8 text-white"
          initial="hidden"
          animate={!hasHeroAnimationPlayed ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >
          {text.split("").map((char, index) => (
            <motion.span
              key={index}
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: {
                  opacity: 1,
                  y: 0,
                  color: colors[index % colors.length],
                },
              }}
            >
              {char}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto mb-12 leading-relaxed font-raleway"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            ease: [0.23, 1, 0.32, 1],
            delay: !hasHeroAnimationPlayed ? text.length * 0.1 + 0.5 : 0,
          }}
        >
          Capturing life's most precious moments with elegance and artistry.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            ease: [0.23, 1, 0.32, 1],
            delay: !hasHeroAnimationPlayed ? text.length * 0.1 + 1 : 0,
          }}
        >
          <Button
            className="text-lg font-semibold px-10 py-6 group bg-brand-primary text-white hover:bg-brand-dark"
            asChild
          >
            <Link href="/portfolio">
              View Portfolio
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button
            variant="outline"
            className="px-10 py-6 text-lg font-semibold bg-transparent text-white border-white hover:bg-white/10"
            asChild
          >
            <Link href="/contact-us">
              Contact Us
            </Link>
          </Button>
        </motion.div>
      </div>
    </motion.section>
  );
}
