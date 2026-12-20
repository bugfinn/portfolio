import WritingList from '@/components/sections/WritingList';
import { getBlogPosts } from '@/lib/api';

export const metadata = {
  title: 'Writing — Affan',
  description:
    'Articles on cloud infrastructure, AWS, serverless architecture, and frontend engineering.',
};

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const sorted = [...posts].sort((a, b) => new Date(b.Date) - new Date(a.Date));

  return (
    <>
      <h1 className="label">Writing</h1>
      <p className="para mb-7 text-[var(--text-2)]">
        Notes on cloud infrastructure, AWS, serverless architecture and the things I build. Some are
        polished, others are what I was figuring out at the time.
      </p>

      {sorted.length === 0 ? (
        <p className="muted">Posts coming soon. The blog backend is being set up.</p>
      ) : (
        <WritingList posts={sorted} />
      )}
    </>
  );
}
