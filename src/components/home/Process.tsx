"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Users, Camera, Edit3, Gift } from "lucide-react";

const steps = [
  {
    id: "consultation",
    title: "Consultation",
    icon: <Users className="h-6 w-6 text-brand-primary" />,
    description: "We begin with a personal consultation to understand your vision, style, and requirements for your special day.",
  },
  {
    id: "photoshoot",
    title: "The Photoshoot",
    icon: <Camera className="h-6 w-6 text-brand-primary" />,
    description: "On the day of the shoot, we create a comfortable and enjoyable atmosphere, allowing us to capture authentic and beautiful moments.",
  },
  {
    id: "editing",
    title: "Editing & Curation",
    icon: <Edit3 className="h-6 w-6 text-brand-primary" />,
    description: "Our skilled editors carefully curate and enhance your photos, ensuring each one is a work of art.",
  },
  {
    id: "delivery",
    title: "Delivery & Album",
    icon: <Gift className="h-6 w-6 text-brand-primary" />,
    description: "Your final, beautifully edited photos are delivered in a stunning online gallery, and we can create a custom-designed album for you to cherish.",
  }
];

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.3 });

  useEffect(() => {
    if (!isInView) return;

    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <section ref={containerRef} className="py-24 bg-brand-background/80">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-cinzel font-bold mb-4 text-brand-text">
            Our Process
          </h2>
          <p className="text-xl text-brand-text/80 max-w-2xl mx-auto font-raleway">
            A seamless and enjoyable experience from our first meeting to the final delivery.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center md:items-start gap-12">
          <div className="md:w-1/3">
            <div className="space-y-6 relative">
              <div className="absolute left-[22px] top-0 bottom-0 w-0.5 bg-brand-secondary/50" />
              {steps.map((step, index) => (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(index)}
                  className="relative flex items-start gap-4 group text-left w-full"
                >
                  <div className={`relative z-10 flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300
                    ${activeStep === index ? 'bg-brand-primary text-white' : 'bg-brand-light text-brand-primary'}`}>
                    {step.icon}
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className={`text-lg font-cinzel font-semibold transition-colors duration-300 ${activeStep === index ? 'text-brand-primary' : 'text-brand-text'}`}>
                      {step.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="md:w-2/3">
            <motion.div
              key={steps[activeStep].id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-brand-light p-8 rounded-xl shadow-lg h-full"
            >
              <div className="flex items-center gap-6 mb-8">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-brand-primary text-white">
                  {steps[activeStep].icon}
                </div>
                <div>
                  <h3 className="text-3xl font-cinzel font-bold text-brand-text mb-1">
                    {steps[activeStep].title}
                  </h3>
                  <p className="text-brand-primary font-raleway">
                    Step {activeStep + 1}
                  </p>
                </div>
              </div>
              <p className="text-brand-text/90 text-lg leading-relaxed mb-8 font-raleway">
                {steps[activeStep].description}
              </p>
              <div className="flex-grow">
                <div className="h-2 bg-brand-secondary/30 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-primary transition-all duration-700 ease-out rounded-full"
                    style={{ width: `${(activeStep + 1) / steps.length * 100}%` }}
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
