import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Search, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { blogPosts } from '@/data/blogPosts';
import { useSEO } from '@/hooks/useSEO';

const CATEGORIES = ['All', 'Study Tips', 'Writing', 'Literature', 'Grammar', 'Exam Prep'] as const;

export function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useSEO({
    title: 'English Study Blog & Exam Guides | English with Laboni',
    description:
      'Read expert English study tips, CBSE & ICSE board exam guides, grammar lessons, creative writing techniques, and BA English Honours literature essays by Laboni.',
    path: '/blog',
  });

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory;
      const matchesQuery =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query) ||
        post.keywords.some((k) => k.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <main className="pt-32 pb-24 min-h-screen bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl lg:text-6xl font-serif font-medium text-brand-teal mb-6"
          >
            Insights & <span className="text-brand-rose italic">Inspiration</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-brand-teal/80 mb-10"
          >
            Practical guides on English grammar, CBSE & ICSE board preparation, creative writing, and BA Honours literature analysis to help you master the language.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative max-w-xl mx-auto mb-8"
          >
            <label htmlFor="blog-search" className="sr-only">
              Search English study articles
            </label>
            <input
              id="blog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles (e.g., grammar, CBSE, BA Honours, writing)..."
              className="w-full pl-12 pr-4 py-4 rounded-full bg-white border border-brand-teal/10 focus:border-brand-rose focus:ring-2 focus:ring-brand-rose/20 outline-none shadow-sm transition-all"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-teal/40" />
          </motion.div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-brand-teal text-brand-cream'
                      : 'bg-white text-brand-teal/80 border border-brand-teal/10 hover:border-brand-rose hover:text-brand-rose'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-brand-teal/5">
            <p className="text-xl font-serif text-brand-teal mb-2">No matching articles found</p>
            <p className="text-brand-teal/70 mb-6">
              Try a different keyword or browse all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="px-6 py-2.5 rounded-full bg-brand-teal text-brand-cream text-sm font-medium hover:bg-brand-teal/90 transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="group flex flex-col h-full bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-brand-teal/5"
              >
                <Link to={`/blog/${post.slug}`} className="flex flex-col h-full">
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img
                      src={post.image}
                      alt={post.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-brand-teal text-xs font-bold uppercase tracking-wider">
                      {post.category}
                    </div>
                  </div>
                  <div className="p-8 flex-1 flex flex-col">
                    <div className="flex items-center justify-between text-sm text-brand-teal/60 mb-3">
                      <time dateTime={post.isoDate}>{post.date}</time>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="text-2xl font-serif font-medium text-brand-teal mb-4 group-hover:text-brand-rose transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="text-brand-teal/70 line-clamp-3 mb-8 flex-1 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="inline-flex items-center gap-2 text-brand-rose font-medium text-sm mt-auto">
                      Read Article
                      <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
