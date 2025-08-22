"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Camera, Heart, Film, Users, Sun } from "lucide-react";

const services = [
  {
    id: "wedding-photography",
    title: "Wedding Photography",
    icon: <Camera className="h-6 w-6 text-brand-primary" />,
    description: "Comprehensive coverage of your special day, from the ceremony to the reception.",
    features: [
      "Full-Day Coverage",
      "Candid & Posed Shots",
      "High-Resolution Images",
      "Online Gallery"
    ],
    link: "/services/wedding-photography"
  },
  {
    id: "pre-wedding-shoot",
    title: "Pre-Wedding Shoot",
    icon: <Heart className="h-6 w-6 text-brand-primary" />,
    description: "A relaxed and fun photoshoot to celebrate your engagement and create beautiful memories.",
    features: [
      "Outdoor Locations",
      "Creative Concepts",
      "Styled Shoots",
      "Save-the-Date Photos"
    ],
    link: "/services/pre-wedding-shoot"
  },
  {
    id: "cinematography",
    title: "Cinematic Films",
    icon: <Film className="h-6 w-6 text-brand-primary" />,
    description: "A beautifully crafted film that tells the story of your wedding day.",
    features: [
      "Highlight Reel",
      "Full-Length Film",
      "Drone Footage",
      "Professional Editing"
    ],
    link: "/services/cinematography"
  },
  {
    id: "portrait-photography",
    title: "Portrait Photography",
    icon: <Users className="h-6 w-6 text-brand-primary" />,
    description: "Stunning portraits for individuals, couples, and families.",
    features: [
      "Studio or Outdoor",
      "Professional Lighting",
      "Artistic Direction",
      "Fine Art Prints"
    ],
    link: "/services/portrait-photography"
  },
  {
    id: "destination-weddings",
    title: "Destination Weddings",
    icon: <Sun className="h-6 w-6 text-brand-primary" />,
    description: "We travel with you to capture your dream wedding in any location.",
    features: [
      "Worldwide Coverage",
      "Scouting & Planning",
      "Multi-Day Events",
      "Travel & Accommodation"
    ],
    link: "/services/destination-weddings"
  }
];

export default function Services() {
  const [activeService, setActiveService] = useState(services[0].id);

  return (
    <section className="py-24 bg-brand-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-cinzel font-bold mb-4 text-brand-text">
            Our Services
          </h2>
          <p className="text-xl text-brand-text/80 max-w-2xl mx-auto font-raleway">
            We offer a range of services to capture your most precious moments with artistry and care.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/3">
            <div className="space-y-2 sticky top-24">
              {services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => setActiveService(service.id)}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-300 flex items-center gap-3 group
                    ${activeService === service.id
                      ? 'bg-brand-secondary/50 shadow-lg'
                      : 'bg-brand-light hover:bg-brand-secondary/30'}`}
                >
                  <div className={`p-2 rounded-md transition-all duration-300
                    ${activeService === service.id
                      ? 'bg-brand-background'
                      : 'bg-brand-secondary/20'}`}>
                    {service.icon}
                  </div>
                  <span className={`font-medium transition-colors font-raleway ${
                    activeService === service.id
                      ? 'text-brand-text'
                      : 'text-brand-text/80'
                  }`}>
                    {service.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="md:w-2/3">
            <AnimatePresence mode="wait">
              {services.map((service) => (
                activeService === service.id && (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="bg-brand-light p-8 rounded-xl shadow-lg"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-3 rounded-md bg-brand-secondary/20">
                        {service.icon}
                      </div>
                      <h3 className="text-2xl font-cinzel font-bold text-brand-text">
                        {service.title}
                      </h3>
                    </div>

                    <p className="text-brand-text/80 mb-6 font-raleway">
                      {service.description}
                    </p>

                    <ul className="space-y-3 mb-8">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <div className="h-6 w-6 flex-shrink-0 flex items-center justify-center rounded-full bg-brand-primary/20 text-brand-primary">
                            <span className="text-xs">✓</span>
                          </div>
                          <span className="text-brand-text/80 font-raleway">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={service.link}
                      className="inline-flex items-center text-brand-primary hover:text-brand-dark font-semibold group"
                    >
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
