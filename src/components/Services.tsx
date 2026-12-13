import { motion } from 'motion/react';
import { BookOpen, PenTool, BookMarked, GraduationCap } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: <BookOpen className="w-8 h-8 text-brand-rose" />,
      title: "School Tuition (Classes 1–12)",
      desc: "Comprehensive English coaching for all grades up to Class 12, including Class 10 & 12 board exam preparation, unseen passages, writing formats, and literature.",
      tags: ["CBSE", "ICSE & ISC", "IB / IGCSE", "State Boards"]
    },
    {
      icon: <GraduationCap className="w-8 h-8 text-brand-lilac" />,
      title: "BA English Honours",
      desc: "Specialized online college tutoring tailored to your university syllabus. Deep dives into close reading, literary theory, criticism, and high-scoring academic essays.",
      tags: ["All Universities", "Literary Theory", "Academic Essays"]
    },
    {
      icon: <PenTool className="w-8 h-8 text-brand-teal" />,
      title: "Creative Writing & Expression",
      desc: "Unlock your imagination and write with authority. Learn to craft vivid narratives, poetry, speeches, debates, and persuasive essays with rich, natural vocabulary.",
      tags: ["Storytelling", "Vocabulary", "Essay Writing"]
    },
    {
      icon: <BookMarked className="w-8 h-8 text-brand-rose" />,
      title: "Grammar & Comprehension",
      desc: "Build a rock-solid foundation in English syntax, tenses, punctuation, and active reading strategies to boost comprehension speed and exam accuracy.",
      tags: ["Grammar Rules", "Unseen Passages", "Accuracy"]
    }
  ];

  return (
    <section id="services" className="py-24 bg-brand-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-widest text-brand-rose uppercase mb-3"
          >
            Areas of Expertise
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-serif font-medium text-brand-teal mb-6"
          >
            Tailored Learning for Every Stage
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-brand-teal/80"
          >
            From building foundational grammar skills to analyzing complex literary texts, I provide structured, engaging, and results-oriented live online English tuition from the comfort of your home.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-brand-teal/5 hover:shadow-md transition-shadow group"
            >
              <div className="w-16 h-16 rounded-2xl bg-brand-cream flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-2xl font-serif font-medium text-brand-teal mb-4">
                {service.title}
              </h3>
              <p className="text-brand-teal/70 leading-relaxed mb-8">
                {service.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full bg-brand-teal/5 text-brand-teal text-sm font-medium"
                  >
                    {tag}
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
