import { getAllPosts, getPostBySlug } from '../../../lib/posts';
import { MDXRemote } from 'next-mdx-remote/rsc';
import Link from 'next/link';
import Showcase from '../../../components/Showcase';
import InteractiveButton from '../../../components/InteractiveButton';
import Calendar from '../../../components/Calendar';

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPost({ params }) {
  const post = getPostBySlug(params.slug);
  
  if (!post) {
    return (
      <div className="font-sans min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4 text-white">Post not found</h1>
          <Link href="/blog" className="text-blue-400 hover:text-blue-300">
            Back to blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="font-sans min-h-screen">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <article className=" ">
          <header className="mb-8">
            <h1 className="text-4xl font-bold mb-4 text-white">{post.title}</h1>
            <div className="flex items-center text-gray-400 text-sm">
              <time>
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </time>
            </div>
          </header>

          <div className="prose prose-lg max-w-none">
            <MDXRemote 
              source={post.content} 
              components={{
                Showcase,
                InteractiveButton,
                Calendar,
              }}
            />
          </div>
        </article>
      </div>
    </div>
  );
}
