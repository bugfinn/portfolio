import Link from 'next/link';
import { formatDate } from '@/lib/format';

export default function WritingList({ posts }) {
  return (
    <div className="group/list flex flex-col space-y-2.5">
      {posts.map((post) => {
        const slug = post.PK.replace('BLOG#', '');
        return (
          <Link
            key={post.PK}
            href={'/blog/' + slug}
            className="row row-between group items-baseline gap-6 transition-opacity duration-200 group-hover/list:opacity-45 hover:!opacity-100"
          >
            <span className="font-normal leading-snug text-[var(--text-1)] transition-transform duration-200 group-hover:translate-x-0.5">
              {post.Title}
            </span>
            <span className="date shrink-0">{formatDate(post.Date)}</span>
          </Link>
        );
      })}
    </div>
  );
}
