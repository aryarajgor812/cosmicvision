import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutUs() {
  return (
    <div className="bg-brand-background min-h-screen">
      <div className="container mx-auto px-4 py-24 pt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-cinzel font-bold text-center text-brand-text mb-8">
            About PhotoNest Studio
          </h1>
          <p className="text-xl text-center text-brand-text/80 max-w-3xl mx-auto font-raleway mb-12">
            We are a team of passionate photographers and storytellers dedicated to capturing the beauty and emotion of your most precious moments.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Image
              src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1887&auto=format&fit=crop"
              alt="PhotoNest Studio Team"
              width={600}
              height={800}
              className="rounded-xl shadow-lg"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-cinzel font-bold text-brand-text mb-6">Our Philosophy</h2>
            <p className="text-lg text-brand-text/80 font-raleway mb-6">
              At PhotoNest Studio, we believe that every photo should tell a story. We strive to create images that are not only beautiful but also authentic and full of life. We work closely with our clients to understand their vision and bring it to life with our creative expertise.
            </p>
            <p className="text-lg text-brand-text/80 font-raleway mb-8">
              Our style is a blend of fine art and photojournalism. We love to capture candid moments as they unfold, but we also take the time to create stunning portraits that you will cherish for a lifetime.
            </p>
            <Button asChild className="bg-brand-primary text-white hover:bg-brand-dark">
              <Link href="/contact" className="flex items-center">
                Get in Touch <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
