"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function ContactUs() {
  return (
    <div className="bg-brand-background min-h-screen">
      <div className="container mx-auto px-4 py-24 pt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-cinzel font-bold text-center text-brand-text mb-8">
            Contact Us
          </h1>
          <p className="text-xl text-center text-brand-text/80 max-w-3xl mx-auto font-raleway mb-12">
            We would love to hear from you! Please fill out the form below to get in touch.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-brand-text font-raleway">Name</Label>
                <Input id="name" placeholder="Your Name" className="bg-brand-light border-brand-secondary/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-brand-text font-raleway">Email</Label>
                <Input id="email" type="email" placeholder="Your Email" className="bg-brand-light border-brand-secondary/50" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message" className="text-brand-text font-raleway">Message</Label>
              <Textarea id="message" placeholder="Your Message" className="bg-brand-light border-brand-secondary/50" />
            </div>
            <div className="text-center">
              <Button type="submit" className="bg-brand-primary text-white hover:bg-brand-dark px-10 py-6 text-lg">
                Send Message
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
