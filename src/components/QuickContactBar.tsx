import { Phone, MessageCircle } from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/919599663831?text=' +
  encodeURIComponent(
    'Hello Laboni, I am interested in live online English tuition for the 2027–28 session. Could you please share details about a trial class?'
  );

export function QuickContactBar() {
  return (
    <>
      {/* Mobile Sticky Bottom Contact Bar */}
      <div
        role="region"
        aria-label="Quick Contact Actions"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-brand-cream/95 backdrop-blur-md border-t border-brand-teal/15 shadow-[0_-4px_20px_rgba(45,74,78,0.1)] px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]"
      >
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          <a
            href="tel:+919599663831"
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-brand-teal text-brand-cream font-medium text-sm active:scale-[0.98] transition-transform shadow-sm"
          >
            <Phone className="w-4 h-4 shrink-0" />
            Call Now
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-brand-rose text-brand-cream font-medium text-sm active:scale-[0.98] transition-transform shadow-sm"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            WhatsApp
          </a>
        </div>
      </div>

      {/* Desktop Floating Quick Contact Pill */}
      <div
        role="region"
        aria-label="Quick Contact"
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2"
      >
        <a
          href="tel:+919599663831"
          aria-label="Call Laboni at +91 95996 63831"
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white text-brand-teal border border-brand-teal/15 shadow-lg hover:border-brand-rose hover:text-brand-rose transition-all text-sm font-medium"
        >
          <Phone className="w-4 h-4 text-brand-rose" />
          +91 95996 63831
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Laboni"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-brand-teal text-brand-cream shadow-lg hover:bg-brand-teal/90 transition-all text-sm font-medium"
        >
          <MessageCircle className="w-4 h-4 text-brand-rose-light" />
          WhatsApp
        </a>
      </div>
    </>
  );
}
