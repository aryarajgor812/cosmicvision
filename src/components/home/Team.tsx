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
    name: "Arjun Verma",
    position: "Cinematographer",
    department: "Videography",
    bio: "Arjun creates stunning wedding films that are both cinematic and deeply personal.",
    image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=400&h=400&fit=crop&crop=face",
    skills: ["Cinematography", "Storytelling", "Video Editing", "Drone Operation"],
    experience: "10+ years in wedding cinematography.",
    education: "M.A. in Film and Video Production from Jamia Millia Islamia.",
    contact: {
      email: "arjun.verma@photonest.com",
      linkedin: "https://linkedin.com/in/arjunverma"
    },
    achievements: [
      "Best Wedding Film at the Great Indian Wedding Awards",
      "Over 5 million views on YouTube"
    ]
  },
  {
    id: "4",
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
    <section className="py-24 bg-gradient-to-b from-cosmic-dark to-cosmic-midnight relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 right-10 w-96 h-96 rounded-full bg-cosmic-purple/5 blur-3xl" />
        <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full bg-cosmic-cyan/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-space-grotesk font-bold mb-4">
              Meet Our <span className="text-gradient">Cosmic Team</span>
            </h2>
            <p className="text-xl text-cosmic-light/70 max-w-2xl mx-auto">
              Talented individuals united by a passion for creating extraordinary digital experiences that push the boundaries of what's possible.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="cosmic-card p-6 interactive-element group"
              onClick={() => handleMemberClick(member)}
            >
              <div className="relative mb-4">
                <div className="w-full aspect-square rounded-xl overflow-hidden border border-white/10">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={300}
                    height={300}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-cosmic-emerald rounded-full border-2 border-cosmic-dark" />
              </div>

              <div className="text-center">
                <h3 className="text-xl font-space-grotesk font-semibold text-cosmic-light mb-1 group-hover:text-cosmic-purple transition-colors">
                  {member.name}
                </h3>
                <p className="text-cosmic-purple mb-1">{member.position}</p>
                <p className="text-sm text-cosmic-light/60">{member.department}</p>
              </div>

              <div className="mt-4 pt-4 border-t border-white/10">
                <p className="text-sm text-cosmic-light/70 line-clamp-3">
                  {member.bio}
                </p>
              </div>

              <div className="mt-4 text-center">
                <span className="text-sm text-cosmic-cyan group-hover:text-cosmic-violet transition-colors">
                  Click to view profile →
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Team Member Modal */}
      <TeamMemberModal
        member={selectedMember}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </section>
  );
}
