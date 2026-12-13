import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, MessageCircle, CheckCircle2 } from 'lucide-react';

const GRADE_LABELS: Record<string, string> = {
  primary: 'Primary School (Classes 1–5)',
  middle: 'Middle School (Classes 6–8)',
  high: 'High School (Classes 9–10)',
  senior: 'Senior Secondary (Classes 11–12)',
  college: 'BA English Honours',
  creative: 'Creative Writing / Grammar Foundation',
  other: 'Other',
};

export function Contact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [grade, setGrade] = useState('');
  const [message, setMessage] = useState('');
  const [submittedVia, setSubmittedVia] = useState<'whatsapp' | 'email' | null>(null);

  const buildInquiryText = () => {
    const gradeLabel = grade ? GRADE_LABELS[grade] ?? grade : 'Not specified';
    return [
      'Hello Laboni, I would like to enquire about English tuition classes.',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Grade / Requirement: ${gradeLabel}`,
      message.trim() ? `Message: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleWhatsAppSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    const text = encodeURIComponent(buildInquiryText());
    window.open(`https://wa.me/919599663831?text=${text}`, '_blank', 'noopener,noreferrer');
    setSubmittedVia('whatsapp');
  };

  const handleEmailFallback = () => {
    const subject = encodeURIComponent(
      `English Tuition Enquiry${name.trim() ? ` - ${name.trim()}` : ''}`
    );
    const body = encodeURIComponent(buildInquiryText());
    window.location.href = `mailto:laboniatwork@gmail.com?subject=${subject}&body=${body}`;
    setSubmittedVia('email');
  };

  return (
    <section id="contact" className="py-24 bg-brand-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm font-bold tracking-widest text-brand-rose uppercase mb-3">
              Get in Touch
            </p>
            <h2 className="text-4xl lg:text-5xl font-serif font-medium text-brand-teal mb-6">
              Start Your English Journey Today
            </h2>
            <p className="text-lg text-brand-teal/80 leading-relaxed mb-10">
              Whether you're looking for live online CBSE/ICSE school tuition, BA English Honours guidance, or creative writing classes for the 2027–28 session, I'm here to help you achieve your goals from anywhere.
            </p>

            <div className="space-y-8">
              <a href="tel:+919599663831" className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-brand-rose/10 flex items-center justify-center group-hover:bg-brand-rose/20 transition-colors shrink-0">
                  <Phone className="w-6 h-6 text-brand-rose" />
                </div>
                <div>
                  <p className="text-sm font-medium text-brand-teal/60 mb-1">Call or WhatsApp</p>
                  <p className="text-2xl font-serif font-medium text-brand-teal group-hover:text-brand-rose transition-colors">
                    +91 95996 63831
                  </p>
                </div>
              </a>

              <a href="mailto:laboniatwork@gmail.com" className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-brand-lilac/20 flex items-center justify-center group-hover:bg-brand-lilac/30 transition-colors shrink-0">
                  <Mail className="w-6 h-6 text-brand-teal" />
                </div>
                <div>
                  <p className="text-sm font-medium text-brand-teal/60 mb-1">Email Me</p>
                  <p className="text-xl font-serif font-medium text-brand-teal group-hover:text-brand-rose transition-colors break-all">
                    laboniatwork@gmail.com
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-brand-teal/5 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-brand-teal" />
                </div>
                <div>
                  <p className="text-sm font-medium text-brand-teal/60 mb-1">Mode of Classes</p>
                  <p className="text-xl font-serif font-medium text-brand-teal">
                    Live Online (India &amp; Delhi NCR)
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-brand-teal/5 relative"
          >
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-brand-rose-light rounded-full -z-10 blur-xl opacity-60" />

            <h3 className="text-2xl font-serif font-medium text-brand-teal mb-2">
              Book a Trial Class
            </h3>
            <p className="text-sm text-brand-teal/65 mb-8">
              Share your details below to connect directly on WhatsApp or Email.
            </p>

            {submittedVia && (
              <div
                role="status"
                className="mb-6 p-4 rounded-xl bg-brand-teal/5 border border-brand-teal/15 flex items-start gap-3 text-sm text-brand-teal"
              >
                <CheckCircle2 className="w-5 h-5 text-brand-rose shrink-0 mt-0.5" />
                <span>
                  {submittedVia === 'whatsapp'
                    ? 'WhatsApp has been opened with your pre-filled enquiry. Send the message to connect with Laboni!'
                    : 'Your email app has been opened with your pre-filled enquiry.'}
                </span>
              </div>
            )}

            <form className="space-y-6" onSubmit={handleWhatsAppSubmit}>
              <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2 sm:col-span-1">
                  <label htmlFor="name" className="block text-sm font-medium text-brand-teal mb-2">
                    Name <span className="text-brand-rose">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-brand-cream border border-brand-teal/10 focus:border-brand-rose focus:ring-2 focus:ring-brand-rose/20 outline-none transition-all"
                    placeholder="Parent or student name"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label htmlFor="phone" className="block text-sm font-medium text-brand-teal mb-2">
                    Phone <span className="text-brand-rose">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-brand-cream border border-brand-teal/10 focus:border-brand-rose focus:ring-2 focus:ring-brand-rose/20 outline-none transition-all"
                    placeholder="10-digit mobile number"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="grade" className="block text-sm font-medium text-brand-teal mb-2">
                  Grade / Requirement
                </label>
                <select
                  id="grade"
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-brand-cream border border-brand-teal/10 focus:border-brand-rose focus:ring-2 focus:ring-brand-rose/20 outline-none transition-all"
                >
                  <option value="">Select an option</option>
                  <option value="primary">Primary School (Classes 1–5)</option>
                  <option value="middle">Middle School (Classes 6–8)</option>
                  <option value="high">High School (Classes 9–10)</option>
                  <option value="senior">Senior Secondary (Classes 11–12)</option>
                  <option value="college">BA English Honours</option>
                  <option value="creative">Creative Writing / Grammar Foundation</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-brand-teal mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-brand-cream border border-brand-teal/10 focus:border-brand-rose focus:ring-2 focus:ring-brand-rose/20 outline-none transition-all resize-none"
                  placeholder="Mention school board (CBSE/ICSE/IB), preferred timings, or goals..."
                ></textarea>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 py-4 px-6 rounded-xl bg-brand-teal text-brand-cream font-medium hover:bg-brand-teal/90 transition-colors flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send via WhatsApp
                  <Send className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  type="button"
                  onClick={handleEmailFallback}
                  className="py-4 px-6 rounded-xl bg-brand-cream border border-brand-teal/15 text-brand-teal font-medium hover:border-brand-rose hover:text-brand-rose transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  Email Instead
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
