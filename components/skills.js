import React from "react";
import { motion } from "framer-motion";

const skills = [
  { category: "Frontend", items: ["JavaScript", "React", "Next.js", "Tailwind CSS", "Bootstrap", "HTML"] },
  { category: "Backend", items: ["Node.js", "Express", "Prisma"] },
  { category: "Database", items: ["PostgreSQL", "SQLite", "Supabase"] },
  { category: "Tools & Dev", items: ["Vite", "Git", "Figma"] },
  { category: "Marketing & Operations", items: ["Excel", "Google Analytics", "Google Ads", "HubSpot", "Mailchimp", "SEMRush", "WordPress", "Canva"] },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative min-h-screen flex flex-col justify-center items-center py-20 px-6"
      style={{ 
        background: 'linear-gradient(to bottom, #0a0a1a 0%, #1a0a2e 50%, #16213e 100%)'
      }}
    >
      {/* Subtle star background */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center text-white mb-4"
        >
          Technical Arsenal
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-center text-gray-400 mb-16 max-w-2xl mx-auto"
        >
          Crafting digital experiences with cutting-edge technologies
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skillGroup, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-gray-900/40 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-500/60 transition"
            >
              <h3 className="text-xl font-bold text-cyan-400 mb-4">{skillGroup.category}</h3>
              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((skill, j) => (
                  <span
                    key={j}
                    className="px-3 py-1 bg-cyan-900/30 text-cyan-300 rounded-lg text-sm border border-cyan-500/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}