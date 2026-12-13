import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, Clock, Lightbulb, BookOpen } from 'lucide-react';
import { blogPosts, getBlogPostBySlug } from '@/data/blogPosts';
import { useSEO } from '@/hooks/useSEO';

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPostBySlug(slug) : undefined;

  const jsonLd = useMemo(() => {
    if (!post) return undefined;
    return {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.metaDescription,
      image: post.image,
      datePublished: post.isoDate,
      dateModified: post.isoDate,
      author: {
        '@type': 'Person',
        name: 'Laboni',
        jobTitle: 'English Educator & Tutor',
        url: 'https://englishwithlaboni.github.io/#about',
      },
      publisher: {
        '@type': 'EducationalOrganization',
        name: 'English with Laboni',
        url: 'https://englishwithlaboni.github.io/',
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `https://englishwithlaboni.github.io/blog/${post.slug}`,
      },
      keywords: post.keywords.join(', '),
    };
  }, [post]);

  useSEO({
    title: post
      ? `${post.title} | English with Laboni`
      : 'Article Not Found | English with Laboni',
    description: post
      ? post.metaDescription
      : 'Explore expert English study guides, grammar tips, and literature analysis by Laboni.',
    path: post ? `/blog/${post.slug}` : '/blog',
    type: post ? 'article' : 'website',
    image: post?.image,
    jsonLd,
  });

  if (!post) {
    return (
      <main className="pt-36 pb-24 min-h-screen bg-brand-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl font-serif font-medium text-brand-teal mb-4">
            Article Not Found
          </h1>
          <p className="text-brand-teal/70 mb-8">
            The article you are looking for may have moved. Browse all our English learning guides below.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-teal text-brand-cream font-medium hover:bg-brand-teal/90 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
        </div>
      </main>
    );
  }

  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main className="pt-32 pb-24 min-h-screen bg-brand-cream">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-brand-teal/60 flex items-center gap-2 flex-wrap">
          <Link to="/" className="hover:text-brand-rose transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to="/blog" className="hover:text-brand-rose transition-colors">
            Blog
          </Link>
          <span>/</span>
          <span className="text-brand-teal font-medium line-clamp-1">{post.title}</span>
        </nav>

        <header className="mb-10 animate-fade-up">
          <div className="flex flex-wrap items-center gap-4 mb-5">
            <span className="px-3.5 py-1 rounded-full bg-brand-rose/15 text-brand-rose text-xs font-bold uppercase tracking-wider">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm text-brand-teal/65">
              <Calendar className="w-4 h-4" />
              <time dateTime={post.isoDate}>{post.date}</time>
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm text-brand-teal/65">
              <Clock className="w-4 h-4" />
              {post.readTime}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-serif font-medium text-brand-teal leading-tight mb-6">
            {post.title}
          </h1>

          <p className="text-xl text-brand-teal/80 leading-relaxed">
            {post.intro}
          </p>
        </header>

        <div className="aspect-[16/9] rounded-3xl overflow-hidden shadow-lg mb-12 bg-white">
          <img
            src={post.image}
            alt={post.imageAlt}
            width={720}
            height={405}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Article Body */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-brand-teal/5 space-y-10">
          {post.sections.map((section, idx) => (
            <section key={idx} className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-serif font-medium text-brand-teal">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-lg text-brand-teal/80 leading-relaxed">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-3 pt-2">
                  {section.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3 text-brand-teal/80 leading-relaxed">
                      <span className="w-2 h-2 rounded-full bg-brand-rose mt-2.5 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
              {section.tip && (
                <div className="mt-4 p-5 rounded-2xl bg-brand-cream border border-brand-rose/25 flex items-start gap-4">
                  <Lightbulb className="w-6 h-6 text-brand-rose shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold uppercase tracking-wider text-brand-rose mb-1">
                      Laboni’s Pro Tip
                    </p>
                    <p className="text-brand-teal/85 leading-relaxed">{section.tip}</p>
                  </div>
                </div>
              )}
            </section>
          ))}

          <section className="pt-6 border-t border-brand-teal/10">
            <h2 className="text-2xl font-serif font-medium text-brand-teal mb-3">
              Final Thoughts
            </h2>
            <p className="text-lg text-brand-teal/80 leading-relaxed">
              {post.conclusion}
            </p>
          </section>

          {/* Author & CTA Box */}
          <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-brand-teal text-brand-cream flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-rose/20 flex items-center justify-center shrink-0">
                <BookOpen className="w-6 h-6 text-brand-rose" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-brand-rose font-bold mb-1">
                  Written by Laboni
                </p>
                <p className="font-serif text-xl font-medium mb-1">
                  Need Personalized Guidance in English?
                </p>
                <p className="text-sm text-brand-cream/75">
                  BA English Hons (Topper) • MA English (Calcutta Univ.) • B.Ed. &amp; CTET • 7+ Years Experience
                </p>
              </div>
            </div>
            <Link
              to="/#contact"
              className="px-6 py-3 rounded-full bg-brand-rose text-brand-cream font-medium hover:bg-brand-rose/90 transition-colors shrink-0 inline-flex items-center gap-2"
            >
              Book a Trial Class
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Related Articles */}
        <section className="mt-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-serif font-medium text-brand-teal">
              Continue Reading
            </h2>
            <Link
              to="/blog"
              className="text-sm font-medium text-brand-rose hover:underline inline-flex items-center gap-1"
            >
              All Articles
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                to={`/blog/${rel.slug}`}
                className="group bg-white rounded-2xl overflow-hidden border border-brand-teal/5 shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-brand-cream">
                  <img
                    src={rel.image}
                    alt={rel.imageAlt}
                    width={720}
                    height={450}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-rose mb-2">
                    {rel.category}
                  </span>
                  <h3 className="text-lg font-serif font-medium text-brand-teal group-hover:text-brand-rose transition-colors line-clamp-2 mb-2">
                    {rel.title}
                  </h3>
                  <span className="text-xs text-brand-teal/60 mt-auto">{rel.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
