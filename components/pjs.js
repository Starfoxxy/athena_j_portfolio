import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const entries = [
  {
    type: "joy",
    title: "Building This Portfolio",
    date: "October 2025",
    content: "Creating this portfolio was an incredible journey in itself. I got to experiment with Framer Motion animations, play with gradient backgrounds, and really dive deep into creating a cohesive design system. The challenge of making it responsive while maintaining the cosmic aesthetic taught me so much about CSS and component composition.",
    tags: ["React", "Framer Motion", "Tailwind CSS", "Design"],
  },
  {
    type: "problem",
    title: "The HubSpot Integration Challenge",
    date: "September 2025",
    content: "While building the TAP Events platform, integrating HubSpot's API was trickier than expected. The documentation was extensive but sometimes unclear about rate limits and webhook handling. After days of debugging, I learned to implement proper error handling and retry logic. The solution involved creating a middleware layer that batched requests and cached responses intelligently.",
    tags: ["Next.js", "HubSpot API", "Problem Solving"],
  },
  {
    type: "joy",
    title: "First Full-Stack Deploy",
    date: "August 2025",
    content: "Deploying my first full-stack application from scratch was exhilarating! Watching the build process complete successfully, seeing the database migrations run, and finally clicking that deployed URL to see my app live was pure magic. All those hours of learning Docker, understanding CI/CD pipelines, and wrestling with environment variables finally clicked.",
    tags: ["Deployment", "Docker", "Full Stack"],
  },
  {
    type: "problem",
    title: "State Management Headaches",
    date: "July 2025",
    content: "Working on Travel Haven, I initially tried to manage all state with useState and quickly realized I'd created prop-drilling hell. Components were re-rendering unnecessarily, and the code became impossible to debug. Learning when to lift state up, when to use Context, and when to just keep it local was a game-changer. Sometimes the simplest solution is the right one.",
    tags: ["React", "State Management", "Debugging"],
  },
  {
    type: "joy",
    title: "Mentoring Fellow Developers",
    date: "June 2025",
    content: "At The Knowledge House, helping other fellows debug their code and explaining concepts in different ways has made me a better developer. There's something special about that 'aha!' moment when someone finally gets it. Teaching forces you to truly understand something yourself, and I've learned so much from the questions people ask.",
    tags: ["Mentorship", "Teaching", "Community"],
  },
  {
    type: "problem",
    title: "Accessibility Wasn't Optional",
    date: "May 2025",
    content: "I built an entire component library before realizing it was barely accessible. No keyboard navigation, poor color contrast, missing ARIA labels. Refactoring everything taught me that accessibility isn't something you add later—it needs to be baked into your workflow from day one. Now I test with screen readers and keyboard-only navigation as I build.",
    tags: ["Accessibility", "Best Practices", "Learning"],
  },
];

export default function ProblemsAndJoys() {
  const [filter, setFilter] = useState("all");

  const filteredEntries = filter === "all" 
    ? entries 
    : entries.filter(entry => entry.type === filter);

  return (
    <section
      id="problems-joys"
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

      <div className="relative z-10 max-w-5xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center text-white mb-4"
        >
          Problems & Joys
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-center text-gray-400 mb-8 max-w-2xl mx-auto"
        >
          Lessons learned, challenges overcome, and victories celebrated along my coding journey
        </motion.p>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex gap-4 justify-center mb-12 flex-wrap"
        >
          <button
            onClick={() => setFilter("all")}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              filter === "all"
                ? "bg-cyan-600 text-white"
                : "bg-gray-800/60 text-gray-400 hover:text-white"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("problem")}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              filter === "problem"
                ? "bg-pink-600 text-white"
                : "bg-gray-800/60 text-gray-400 hover:text-white"
            }`}
          >
            Problems
          </button>
          <button
            onClick={() => setFilter("joy")}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              filter === "joy"
                ? "bg-purple-600 text-white"
                : "bg-gray-800/60 text-gray-400 hover:text-white"
            }`}
          >
            Joys
          </button>
        </motion.div>

        {/* Entries */}
        <div className="space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredEntries.map((entry, i) => (
              <motion.div
                key={entry.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.1 }}
                className={`bg-gray-900/40 border rounded-xl p-6 hover:border-cyan-500/60 transition ${
                  entry.type === "joy" 
                    ? "border-purple-500/30" 
                    : "border-pink-500/30"
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span
                        className={`px-3 py-1 text-xs font-bold rounded-full ${
                          entry.type === "joy"
                            ? "bg-purple-500/20 text-purple-300 border border-purple-500/30"
                            : "bg-pink-500/20 text-pink-300 border border-pink-500/30"
                        }`}
                      >
                        {entry.type === "joy" ? "✨ Joy" : "🔧 Problem"}
                      </span>
                      <span className="text-gray-500 text-sm">{entry.date}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white">{entry.title}</h3>
                  </div>
                </div>

                <p className="text-gray-300 leading-relaxed mb-4">{entry.content}</p>

                <div className="flex flex-wrap gap-2">
                  {entry.tags.map((tag, j) => (
                    <span
                      key={j}
                      className="px-2 py-1 text-xs bg-cyan-900/30 text-cyan-300 rounded border border-cyan-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}