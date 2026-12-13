import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { blogPosts } from '@/data/blogPosts';

export function BlogPreview() {
  const featuredPosts = blogPosts.slice(0, 3);

  return (
    <section className="py-24 bg-brand-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-widest text-brand-rose uppercase mb-3">
              Latest Insights
            </p>
            <h2 className="text-4xl lg:text-5xl font-serif font-medium text-brand-teal">
              From the Blog
            </h2>
          </div>
          <div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-brand-teal font-medium hover:text-brand-rose transition-colors"
            >
              View all articles
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredPosts.map((post) => (
            <article key={post.slug} className="group flex flex-col h-full">
              <Link to={`/blog/${post.slug}`} className="flex flex-col h-full">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6 relative bg-white">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    width={720}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-brand-teal text-xs font-bold uppercase tracking-wider">
                    {post.category}
                  </div>
                </div>
                <div className="flex-1 flex flex-col">
                  <div className="text-sm text-brand-teal/60 mb-3">
                    <time dateTime={post.isoDate}>{post.date}</time> • {post.readTime}
                  </div>
                  <h3 className="text-2xl font-serif font-medium text-brand-teal mb-3 group-hover:text-brand-rose transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-brand-teal/70 line-clamp-3 mb-6 flex-1">
                    {post.excerpt}
                  </p>
                  <div className="inline-flex items-center gap-2 text-brand-rose font-medium text-sm mt-auto">
                    Read Article
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
