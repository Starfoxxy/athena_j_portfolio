import React from "react";
import { motion } from "framer-motion";

const experiences = [
  {
    title: "Full Stack Web Developer",
    company: "Prometheus",
    location: "Remote, NY",
    period: "2025 - Present",
    description: "Collaborating with Prometheus and TAP team to design and develop TAP's Events page, implementing dynamic filtering, responsive UI, and API integrations using Next.js, React, and Tailwind CSS.",
    highlights: [
      "Integrating HubSpot to manage event registrations and automate user engagement tracking, improving functionality and CRM data flow",
      "Engineering advanced event filtering and upcoming events functionality, ensuring full cross-browser and mobile compatibility while enhancing event discoverability, responsiveness, and accessibility"
    ]
  },
  {
    title: "Digital Strategy Lead",
    company: "ECHO5 Digital",
    location: "Houston, TX",
    period: "2023 - Present",
    description: "Utilized Google Analytics to track, analyze, and report on website performance, identifying trends and key metrics to inform data-driven marketing strategies for 100+ clients.",
    highlights: [
      "Created and managed Google Ads campaigns, performing in-depth keyword research and bid management, resulting in a 20% increase in ROI within the first quarter",
      "Enhanced on-page SEO, optimizing meta descriptions, page titles, header tags, alt texts, and URL structures, leading to a 35% improvement in search rankings and a 40% increase in organic traffic",
      "Developed and executed targeted email marketing campaigns via Mailchimp and HubSpot, segmenting audiences and optimizing send times, resulting in a 15% increase in email open rates and a 10% boost in conversions"
    ]
  },
  {
    title: "Office Manager",
    company: "Bashir MD PLLC",
    location: "Centereach, NY",
    period: "2021 - 2023",
    description: "Coordinated professional correspondence on behalf of doctor and specialists, negotiating partnership agreements and service contracts with leading medical technology companies, allergy specialists, physical therapy clinics, insurance, and pharmaceutical companies.",
    highlights: [
      "Boosted profits 30% annually by leveraging HEDIS software through partnerships with Catholic Health",
      "Reduced patient wait time, referral processing, records retrieval, and medication and transportation approval time by 75% by designing new systems, streamlining workflows, and improving interdepartmental communication",
      "Processed and reviewed over 1,000 insurance claims using ICD codes, identifying and resolving discrepancies, reducing errors by 20% and improving revenue cycle management",
      "Managed financial operations for a $5M budget, overseeing payables/receivables, invoice submissions, legal documentation, and vendor coordination, improving cash flow efficiency by 60%"
    ]
  },
  {
    title: "Archivist",
    company: "Algonquian Revitalization Project",
    location: "Stony Brook, NY",
    period: "2021 - 2022",
    description: "Supported recovery, preservation, and digitization of 500+ historical texts central to Algonquian language revitalization.",
    highlights: [
      "Recovered, cleaned, and preserved over 400 damaged historical texts, preventing a projected 80% loss of archival materials after environmental damage",
      "Designed and launched a custom digital database cataloging 500+ language and cultural resources, improving retrieval efficiency by 60% for researchers and educators",
      "Contributed directly to a 15% increase in community engagement with the revitalization project by making materials more accessible and searchable"
    ]
  },
  {
    title: "Certified Medication Aide",
    company: "Young Adult Institute",
    location: "Medford, NY",
    period: "2019 - 2021",
    description: "Provided daily care for up to 8 adult residents with developmental and physical disabilities, administering prescribed medications per MAR guidelines, performing routine health assessments.",
    highlights: [
      "Managed seizures using the VNS system and magnet tool, reducing seizure intensity and duration in 90% of cases",
      "Transported residents to medical appointments, documenting diagnoses, treatment plans, and provider recommendations, resulting in 100% accurate medical records",
      "Prepared and served meals tailored to individual dietary restrictions and dysphagia diagnoses, preventing and reducing choking incidents by 25%",
      "Designed and led interactive enrichment activities, increasing resident engagement by 50% and enhancing emotional well-being"
    ]
  },
];

const education = [
  {
    school: "The Knowledge House",
    degree: "Innovation Fellowship - Web Development Track",
    period: "Expected Dec 2025",
    details: "Completing 900+ hours of intensive full-stack training. Building and deploying 5+ applications using JavaScript, React, Express, Node.js, and Tailwind. Collaborating on team projects with Agile methodology and participating in workshops led by industry professionals from Google, Microsoft, and IBM.",
  },
  {
    school: "Stony Brook University",
    degree: "Bachelor of Arts",
    period: "Completed",
    details: "Major: Psychology | Minor: Linguistics",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative min-h-screen flex flex-col justify-center items-center py-20 px-6"
      style={{ 
        background: 'linear-gradient(to bottom, #16213e 0%, #1a0a2e 50%, #0a0a1a 100%)'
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
          Experience & Journey
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-center text-gray-400 mb-16 max-w-2xl mx-auto"
        >
          From digital strategy to full-stack development - my professional journey in tech
        </motion.p>

        {/* Experience Timeline */}
        <div className="space-y-8 mb-20">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative pl-8 border-l-2 border-cyan-500/30"
            >
              {/* Timeline dot */}
              <div className="absolute -left-2 top-0 w-4 h-4 bg-cyan-500 rounded-full"></div>

              <div className="bg-gray-900/40 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-500/60 transition">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                  <span className="text-sm text-cyan-400 font-semibold">{exp.period}</span>
                </div>
                <p className="text-cyan-400 font-semibold mb-1">{exp.company}</p>
                <p className="text-gray-500 text-sm mb-3">{exp.location}</p>
                <p className="text-gray-300 leading-relaxed mb-3">{exp.description}</p>
                
                {/* Highlights */}
                {exp.highlights && (
                  <ul className="space-y-2 mt-3">
                    {exp.highlights.map((highlight, j) => (
                      <li key={j} className="text-gray-300 text-sm flex items-start">
                        <span className="text-cyan-400 mr-2 mt-1 flex-shrink-0">▹</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-white mb-8 text-center">Education</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-900/40 border border-cyan-500/30 rounded-xl p-6 hover:border-cyan-500/60 transition"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-lg font-bold text-white">{edu.school}</h4>
                  <span className="text-sm text-cyan-400 font-semibold">{edu.period}</span>
                </div>
                <p className="text-cyan-400 mb-2">{edu.degree}</p>
                <p className="text-gray-400 text-sm">{edu.details}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}