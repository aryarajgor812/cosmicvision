"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function CtaSection() {
  return (
    <section className="py-24 bg-brand-background/80 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-brand-light to-transparent z-0" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-cinzel font-bold mb-6 leading-tight text-brand-text">
              Let's Tell Your Story
            </h2>

            <p className="text-xl text-brand-text/80 mb-12 max-w-3xl mx-auto font-raleway">
              Your love story is unique. Let us capture its essence in timeless photographs you'll cherish forever.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Button
                className="text-lg font-semibold px-10 py-6 group bg-brand-primary text-white hover:bg-brand-dark"
                asChild
              >
                <Link href="/contact-us">
                  Book a Consultation
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>

              <Button
                variant="outline"
                className="px-10 py-6 text-lg font-semibold bg-transparent text-brand-text border-brand-primary hover:bg-brand-primary/10"
                asChild
              >
                <Link href="/portfolio">
                  View Our Work
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
