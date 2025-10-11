import { getAllPosts } from '../../lib/posts';
import Link from 'next/link';

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="font-sans min-h-screen">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="mb-16">
          <h1 className="text-4xl font-bold mb-4 text-white">Craft</h1>
          <p className="text-xl text-gray-400">
            Exploration on design, development, and the creative process.
          </p>
        </div>

        <div className="space-y-8">
          {posts.map((post) => (
            <article key={post.slug} className=" rounded-lg">
              <div className="mb-4">
                <time className="text-sm text-gray-500">
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </time>
              </div>
              
              <h2 className="text-2xl font-bold mb-3 text-white">
                <Link href={`/blog/${post.slug}`} className="hover:text-gray-300 transition-colors">
                  {post.title}
                </Link>
              </h2>
              
              <p className="text-gray-400 mb-4">
                {post.excerpt}
              </p>
              
              <Link 
                href={`/blog/${post.slug}`}
                className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors"
              >
                Read more →
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link 
            href="/"
            className="inline-flex items-center text-gray-400 hover:text-gray-200 transition-colors"
          >
            ← Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
