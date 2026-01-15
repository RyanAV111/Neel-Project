"use client";

import { useEffect, useRef, useState } from "react";

interface Skill {
  name: string;
  level: number;
  category: string;
}

const skills: Skill[] = [
  { name: "Artificial Intelligence", level: 95, category: "AI/ML" },
  { name: "Machine Learning", level: 90, category: "AI/ML" },
  { name: "Operations Management", level: 92, category: "Operations" },
  { name: "Data Analysis", level: 88, category: "Data" },
  { name: "Python", level: 90, category: "Programming" },
  { name: "Process Automation", level: 85, category: "Operations" },
  { name: "Team Leadership", level: 88, category: "Leadership" },
  { name: "Strategic Planning", level: 85, category: "Leadership" },
];

const categories = ["All", "AI/ML", "Operations", "Data", "Programming", "Leadership"];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">
          Skills & Expertise
        </h2>
        <p className="text-center text-gray-600 mb-8">
          Technologies and competencies I work with
        </p>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                activeCategory === category
                  ? "bg-primary text-white shadow-lg"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredSkills.map((skill, index) => (
            <div
              key={skill.name}
              className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold text-gray-800">{skill.name}</h3>
                <span className="text-primary font-bold">{skill.level}%</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: isVisible ? `${skill.level}%` : "0%",
                    transitionDelay: `${index * 100}ms`,
                  }}
                />
              </div>
              <span className="text-sm text-gray-500 mt-2 inline-block">
                {skill.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
