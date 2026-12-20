import Image from 'next/image';
import { getBlogPost } from '@/lib/api';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import rehypeSlug from 'rehype-slug'; 
import { extractHeadings } from '@/lib/extractHeadings'; 
import TableOfContents from '@/components/ui/TableOfContents'; 

export default async function BlogPostPage({ params }) {
  const resolvedParams = await params;
  const id = resolvedParams.id;
  const post = await getBlogPost(id);

  if (!post) {
    notFound();
  }

  // 2. Format the date to match your blog list page
  const formattedDate = new Date(post.Date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  const headings = extractHeadings(post.Content);
  return (
    <div>
      {/* Back link */}
      <Link href="/blog" className="s-link mb-8 inline-block">
        ← Writing
      </Link>
      {post.CoverImage && (
        <div
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16 / 9',
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            overflow: 'hidden',
            marginBottom: '40px',
          }}
        >
          <Image
            src={post.CoverImage}
            alt={post.Title}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            style={{ objectFit: 'contain' }}
            priority
          />
        </div>
      )}

      {/* Post header */}
      <header
        style={{
          marginBottom: '40px',
          borderBottom: '1px solid var(--border)',
          paddingBottom: '32px',
        }}
      >
        <p
          style={{
            fontSize: '13px',
            color: 'var(--text-3)',
            marginBottom: '12px',
            fontWeight: '500',
          }}
        >
          {/* Added the formatted date, read time, and author */}
          {formattedDate}
          {post.ReadTime ? ' · ' + post.ReadTime : ''} · Affan
        </p>
        <h1
          style={{
            fontSize: '24px',
            fontWeight: '500',
            letterSpacing: '-0.01em',
            lineHeight: '1.25',
            color: 'var(--text-1)',
          }}
        >
          {post.Title}
        </h1>
        {post.Summary && (
          <p
            style={{
              fontSize: '14px',
              color: 'var(--text-2)',
              lineHeight: '1.7',
              marginTop: '16px',
            }}
          >
            {post.Summary}
          </p>
        )}
      </header>
      <TableOfContents headings={headings} />

      {/* Post content */}
      <div
        className="markdown-content"
        style={{
          fontSize: '14px',
          color: 'var(--text-2)',
          lineHeight: '1.75',
        }}
      >
        <ReactMarkdown rehypePlugins={[rehypeSlug]}>
          {post.Content}
        </ReactMarkdown>
      </div>
    </div>
  );
}
