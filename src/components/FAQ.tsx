import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export const faqItems = [
  {
    question: 'Which school boards and grades does Laboni teach?',
    answer:
      'English with Laboni offers structured tuition for all school grades from Primary (Classes 1–5) through Middle School (Classes 6–8), High School (Classes 9–10), and Senior Secondary (Classes 11–12) across CBSE, ICSE, ISC, IB, IGCSE, and State Boards, as well as specialized college mentoring for BA English Honours students.',
  },
  {
    question: 'How are the online English classes conducted for the 2027–28 session?',
    answer:
      'For the 2027–28 academic session, classes are conducted primarily in live, interactive online mode—making it easy for students across Delhi NCR and India to learn from home without commute stress. Sessions include screen-shared literary texts, structured digital worksheets, live writing reviews, and personalized feedback in 1-on-1 or small batches.',
  },
  {
    question: 'Do you offer specialized online coaching for BA English Honours students?',
    answer:
      'Absolutely. As a BA English Honours college topper and MA English graduate from Calcutta University, Laboni provides dedicated online undergraduate tutoring covering close reading, literary criticism and theory, paper-wise syllabus planning, and high-scoring academic essay structure tailored to your university syllabus.',
  },
  {
    question: 'How do your classes help CBSE and ICSE Class 10 & 12 board exam students score 95+?',
    answer:
      'Board preparation focuses on three pillars: weekly timed unseen passages and grammar drills, strict mastery of CBSE/ICSE writing formats (letters, notices, reports, articles, essays), and line-by-line literature analysis with regular full-length mock papers and individualized feedback.',
  },
  {
    question: 'My child struggles with English grammar and creative writing. Can we start from the basics?',
    answer:
      'Yes. Every student begins with a gentle diagnostic assessment so we can build a rock-solid foundation in grammar, sentence construction, vocabulary, reading comprehension, and creative expression at a comfortable, stress-free pace.',
  },
  {
    question: 'How can I book a trial English class with Laboni?',
    answer:
      'You can book a trial class by calling or messaging on WhatsApp at +91 9599663831, emailing laboniatwork@gmail.com, or filling out the contact form below with your grade and learning goals.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-widest text-brand-rose uppercase mb-3"
          >
            Common Questions
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-serif font-medium text-brand-teal mb-6"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-brand-teal/80"
          >
            Everything parents and students want to know about live online English tuition for the 2027–28 session.
          </motion.p>
        </div>

        <div className="space-y-4">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-brand-teal/10 bg-brand-cream/60 overflow-hidden transition-colors hover:border-brand-rose/30"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <h3 className="text-lg sm:text-xl font-serif font-medium text-brand-teal">
                    {item.question}
                  </h3>
                  <ChevronDown
                    className={`w-5 h-5 text-brand-rose shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-brand-teal/80 leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
