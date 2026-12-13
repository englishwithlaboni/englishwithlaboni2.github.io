import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useSEO } from '@/hooks/useSEO';

export function PrivacyPolicy() {
  useSEO({
    title: 'Privacy Policy | English with Laboni',
    description:
      'Privacy Policy for English with Laboni, detailing how student and parent inquiry information is handled responsibly.',
    path: '/privacy-policy',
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
              Privacy Policy
            </h1>
            <p className="text-sm text-brand-teal/60">Last updated: December 2026</p>
          </header>

          <section className="space-y-3 text-brand-teal/80 leading-relaxed">
            <h2 className="text-2xl font-serif font-medium text-brand-teal">
              1. Information We Collect
            </h2>
            <p>
              English with Laboni is an informational website for live online English tutoring services for students across India and Delhi NCR. We do not store personal data on any backend server. When you choose to contact us via the inquiry form, WhatsApp, phone, or email, you voluntarily provide details such as your name, phone number, student grade/board, and message.
            </p>
          </section>

          <section className="space-y-3 text-brand-teal/80 leading-relaxed">
            <h2 className="text-2xl font-serif font-medium text-brand-teal">
              2. How We Use Your Information
            </h2>
            <p>
              Any information you share is used solely to respond to your tuition inquiry, schedule trial classes, communicate about student progress, and coordinate lesson timings. We never sell, rent, or share parent or student contact details with third parties for marketing.
            </p>
          </section>

          <section className="space-y-3 text-brand-teal/80 leading-relaxed">
            <h2 className="text-2xl font-serif font-medium text-brand-teal">
              3. Third-Party Services
            </h2>
            <p>
              When you initiate a message through WhatsApp or your email client, your communication is governed by the respective privacy policy of that service provider. Our website may load web fonts from Google Fonts to render typography clearly.
            </p>
          </section>

          <section className="space-y-3 text-brand-teal/80 leading-relaxed">
            <h2 className="text-2xl font-serif font-medium text-brand-teal">
              4. Contact Us
            </h2>
            <p>
              If you have any questions about this Privacy Policy or wish to request deletion of prior correspondence, please email{' '}
              <a href="mailto:laboniatwork@gmail.com" className="text-brand-rose hover:underline">
                laboniatwork@gmail.com
              </a>{' '}
              or call{' '}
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
