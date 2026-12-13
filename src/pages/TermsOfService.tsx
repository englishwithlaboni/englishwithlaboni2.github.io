import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useSEO } from '@/hooks/useSEO';

export function TermsOfService() {
  useSEO({
    title: 'Terms of Service | English with Laboni',
    description:
      'Terms of Service for English with Laboni tuition classes, scheduling, study materials, and website usage.',
    path: '/terms-of-service',
  });

  return (
    <main className="pt-32 pb-24 min-h-screen bg-brand-cream">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-brand-rose hover:underline mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-brand-teal/5 space-y-8">
          <header>
            <h1 className="text-4xl font-serif font-medium text-brand-teal mb-3">
              Terms of Service
            </h1>
            <p className="text-sm text-brand-teal/60">Last updated: December 2026</p>
          </header>

          <section className="space-y-3 text-brand-teal/80 leading-relaxed">
            <h2 className="text-2xl font-serif font-medium text-brand-teal">
              1. Tutoring Services
            </h2>
            <p>
              English with Laboni provides personalized live online English language and literature tuition for school students (Classes 1–12 across CBSE, ICSE, ISC, IB, IGCSE, and State Boards) and BA English Honours college students. Specific batch schedules, curriculum plans, and fee structures are discussed and confirmed directly with parents or students prior to enrollment.
            </p>
          </section>

          <section className="space-y-3 text-brand-teal/80 leading-relaxed">
            <h2 className="text-2xl font-serif font-medium text-brand-teal">
              2. Attendance & Rescheduling
            </h2>
            <p>
              Students are encouraged to attend classes regularly for consistent academic progress. If a student needs to reschedule a one-on-one session, advance notice of at least 12 hours is appreciated so an alternate slot can be arranged.
            </p>
          </section>

          <section className="space-y-3 text-brand-teal/80 leading-relaxed">
            <h2 className="text-2xl font-serif font-medium text-brand-teal">
              3. Intellectual Property & Study Material
            </h2>
            <p>
              All articles, worksheets, notes, and study guides published on this website or shared during classes are the original educational work of English with Laboni and are intended strictly for personal student learning. Reproduction or commercial redistribution without written permission is prohibited.
            </p>
          </section>

          <section className="space-y-3 text-brand-teal/80 leading-relaxed">
            <h2 className="text-2xl font-serif font-medium text-brand-teal">
              4. Contact
            </h2>
            <p>
              For any questions regarding enrollment or these terms, please contact Laboni at{' '}
              <a href="mailto:laboniatwork@gmail.com" className="text-brand-rose hover:underline">
                laboniatwork@gmail.com
              </a>{' '}
              or{' '}
              <a href="tel:+919599663831" className="text-brand-rose hover:underline">
                +91 9599663831
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
