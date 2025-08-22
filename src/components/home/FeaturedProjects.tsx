"use client";

import { useState, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const projects = [
  {
    id: "project-1",
    title: "Regal Portraits",
    category: "Portrait Photography",
    description: "Stunning portraits that capture the essence of the couple.",
    image: "https://www.linandjirsa.com/wp-content/uploads/indian-wedding-portraits.jpg",
    link: "/portfolio/regal-portraits"
  },
  {
    id: "project-2",
    title: "The Baraat",
    category: "Event Photography",
    description: "The groom's procession, full of energy and excitement.",
    image: "https://www.linandjirsa.com/wp-content/uploads/0202-RV-Hyatt-Regency-Huntington-Beach-Wedding-Photography.jpg",
    link: "/portfolio/the-baraat"
  },
  {
    id: "project-3",
    title: "Ceremonial Details",
    category: "Detail Photography",
    description: "The intricate details that make the ceremony so beautiful.",
    image: "https://www.linandjirsa.com/wp-content/uploads/1021-MN-Pelican-Hill-Newport-Beach-Wedding-Photos.jpg",
    link: "/portfolio/ceremonial-details"
  },
  {
    id: "project-4",
    title: "Sangeet Celebration",
    category: "Event Photography",
    description: "A vibrant and colorful celebration of music and dance.",
    image: "https://www.linandjirsa.com/wp-content/uploads/0213-MN-Pelican-Hill-Sangeet-Wedding-Photos.jpg",
    link: "/portfolio/sangeet-celebration"
  },
  {
    id: "project-5",
    title: "Reception Glamour",
    category: "Event Photography",
    description: "The grand finale of the wedding celebrations.",
    image: "https://www.linandjirsa.com/wp-content/uploads/indian-wedding-reception-candids.jpg",
    link: "/portfolio/reception-glamour"
  },
];

export default function FeaturedProjects() {
  const [imageErrors, setImageErrors] = useState<Set<string>>(new Set());
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  const handleImageError = useCallback((projectId: string) => {
    setImageErrors(prev => new Set(prev).add(projectId));
  }, []);

  return (
    <section
      ref={targetRef}
      className="py-24 bg-brand-light relative overflow-hidden"
    >
      <motion.div
        className="absolute top-0 left-0 w-full h-full"
        style={{ y }}
      >
        <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-brand-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-brand-secondary/10 rounded-full blur-3xl" />
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-start justify-between mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-cinzel font-bold mb-6 text-brand-text">
              Featured Work
            </h2>
            <p className="text-xl md:text-2xl text-brand-text/80 max-w-2xl leading-relaxed font-raleway">
              A glimpse into the beautiful stories we've had the honor to capture.
            </p>
          </div>
          <Button
            variant="outline"
            className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white"
            asChild
          >
            <Link href="/portfolio" className="group flex items-center">
              View All Projects
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {projects.map((project) => (
              <CarouselItem key={project.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer h-full">
                  <Link href={project.link} className="block h-full">
                    <div className="h-64 overflow-hidden relative">
                      {imageErrors.has(project.id) ? (
                        <div className="w-full h-full flex items-center justify-center bg-brand-light">
                          <p className="text-brand-text/50">Image not available</p>
                        </div>
                      ) : (
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          onError={() => handleImageError(project.id)}
                          loading="lazy"
                        />
                      )}
                    </div>
                    <div className="p-6">
                      <span className="text-sm text-brand-primary mb-2 block font-raleway">
                        {project.category}
                      </span>
                      <h3 className="text-xl font-cinzel font-semibold text-brand-text mb-2 group-hover:text-brand-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-brand-text/70 mb-4 font-raleway">
                        {project.description}
                      </p>
                      <span className="text-brand-primary font-semibold inline-flex items-center">
                        View Project
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </Link>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-end gap-2 mt-8">
            <CarouselPrevious className="position-static bg-white hover:bg-brand-primary/10 border-brand-primary/30" />
            <CarouselNext className="position-static bg-white hover:bg-brand-primary/10 border-brand-primary/30" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
