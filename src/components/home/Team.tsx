"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { TeamMemberModal } from "@/components/ui/team-member-modal";

// Sample team data
const teamMembers = [
  {
    id: "1",
    name: "Rohan Mehta",
    position: "Lead Photographer",
    department: "Photography",
    bio: "With a keen eye for detail and a passion for storytelling, Rohan captures the essence of every moment.",
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&h=400&fit=crop&crop=face",
    skills: ["Wedding Photography", "Portraiture", "Candid Shots", "Lighting"],
    experience: "12+ years of professional photography experience.",
    education: "Diploma in Photography from the National Institute of Design.",
    contact: {
      email: "rohan.mehta@photonest.com",
      linkedin: "https://linkedin.com/in/rohanmehta"
    },
    achievements: [
      "Photographer of the Year 2022",
      "Featured in Vogue India"
    ]
  },
  {
    id: "2",
    name: "Priya Sharma",
    position: "Studio Manager",
    department: "Operations",
    bio: "Priya ensures that every client has a seamless and enjoyable experience from start to finish.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
    skills: ["Client Relations", "Project Management", "Scheduling"],
    experience: "8+ years in studio management.",
    education: "MBA from Indian School of Business.",
    contact: {
      email: "priya.sharma@photonest.com",
      linkedin: "https://linkedin.com/in/priyasharma"
    },
    achievements: [
      "Streamlined studio workflow, increasing efficiency by 40%",
      "Maintained a 99% client satisfaction rate"
    ]
  },
  {
    id: "3",
    name: "Saanvi Gupta",
    position: "Photo Editor",
    department: "Post-Production",
    bio: "Saanvi's artistic touch and technical expertise bring out the best in every photograph.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face",
    skills: ["Photo Retouching", "Color Grading", "Album Design"],
    experience: "7+ years in photo editing and post-production.",
    education: "Certificate in Digital Imaging from Shari Academy.",
    contact: {
      email: "saanvi.gupta@photonest.com",
      linkedin: "https://linkedin.com/in/saanvigupta"
    },
    achievements: [
      "Edited over 1000 wedding albums",
      "Known for her signature warm and timeless editing style"
    ]
  }
];

export default function Team() {
  const [selectedMember, setSelectedMember] = useState<typeof teamMembers[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleMemberClick = (member: typeof teamMembers[0]) => {
    setSelectedMember(member);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedMember(null), 300);
  };

  return (
    <section className="py-24 bg-brand-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-cinzel font-bold mb-4 text-brand-text">
            Meet Our Team
          </h2>
          <p className="text-xl text-brand-text/80 max-w-2xl mx-auto font-raleway">
            The passionate individuals dedicated to capturing your memories.
          </p>
        </div>

        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-6 text-center group cursor-pointer"
              onClick={() => handleMemberClick(member)}
            >
              <div className="relative mb-4 inline-block">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={128}
                  height={128}
                  className="rounded-full border-4 border-brand-secondary"
                />
              </div>

              <h3 className="text-xl font-cinzel font-semibold text-brand-text mb-1 group-hover:text-brand-primary transition-colors">
                {member.name}
              </h3>
              <p className="text-brand-primary mb-1 font-raleway">{member.position}</p>
              <p className="text-sm text-brand-text/60 font-raleway">{member.department}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <TeamMemberModal
        member={selectedMember}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </section>
  );
}
