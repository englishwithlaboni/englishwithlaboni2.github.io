import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Services } from '@/components/Services';
import { WhyMe } from '@/components/WhyMe';
import { BlogPreview } from '@/components/BlogPreview';
import { FAQ } from '@/components/FAQ';
import { Contact } from '@/components/Contact';
import { useSEO } from '@/hooks/useSEO';

export function Home() {
  useSEO({
    title: 'English with Laboni | Online English Tuition for CBSE, ICSE & BA Honours (2027–28)',
    description:
      'Live online English tuition for the 2027–28 session by Laboni (BA English Hons Topper, MA English, B.Ed., CTET). Interactive 1-on-1 & small-group classes for Grades 1–12 (CBSE, ICSE, ISC, IB) and BA English Honours students across Delhi NCR & India.',
    path: '/',
  });

  return (
    <main>
      <Hero />
      <About />
      <Services />
      <WhyMe />
      <BlogPreview />
      <FAQ />
      <Contact />
    </main>
  );
}
