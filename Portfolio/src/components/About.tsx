"use client";

import { motion } from "framer-motion";
import { aboutText } from "@/data/personal";
import { useInView } from "react-intersection-observer";

export default function About() {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="space-y-12"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Section Header */}
          <motion.div className="space-y-4" variants={itemVariants}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              About Me
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#6B9AC4] to-[#2C5F8D] rounded-full" />
          </motion.div>

          {/* Main Content */}
          <motion.div className="grid md:grid-cols-2 gap-12" variants={itemVariants}>
            {/* Text Content */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  How I Build Products
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {aboutText.philosophy}
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Current Role
                </h3>
                <p className="text-lg font-semibold text-[#6B9AC4]">
                  {aboutText.currentRole}
                </p>
                <p className="text-gray-600 mt-2">
                  Specializing in AI-led learning products, internal tools, and
                  growth analytics.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Focus Areas
                </h3>
                <div className="flex flex-wrap gap-2">
                  {aboutText.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="px-4 py-2 bg-[#E8EEF2] text-[#2C5F8D] rounded-full font-semibold text-sm"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Wins */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Key Achievements
              </h3>

              {[
                {
                  title: "AI Learning Solutions",
                  description:
                    "Built Assignment AI and Conversational AI systems for English speaking practice",
                },
                {
                  title: "Process Automation",
                  description:
                    "Reduced manual processes by 50% through intelligent internal tools",
                },
                {
                  title: "Product-Led Growth",
                  description:
                    "Owned end-to-end lifecycle for Tekie platform and educational products",
                },
                {
                  title: "Engagement Growth",
                  description:
                    "Increased classroom engagement by 25% through data-driven features",
                },
              ].map((achievement, index) => (
                <motion.div
                  key={index}
                  className="p-4 rounded-lg bg-white border-l-4 border-[#6B9AC4] shadow-sm hover:shadow-md transition-shadow"
                  variants={itemVariants}
                >
                  <h4 className="font-bold text-gray-900">{achievement.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    {achievement.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
