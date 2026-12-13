'use client';

import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';

export function Tabs() {
  const searchParams = useSearchParams();
  const { postId } = useParams<{ postId: string }>();
  const tab = searchParams.get('tab') ?? 'info';

  return (
    <nav className="flex items-center gap-4">
      <p>글번호: {postId}</p>
      <Link
        href={`/blog/posts/${postId}?tab=info`}
        className={tab === 'info' ? 'font-bold text-blue-600' : 'font-normal'}
      >
        정보
      </Link>
      <Link
        href={`/blog/posts/${postId}?tab=comments`}
        className={
          tab === 'comments' ? 'font-bold text-blue-600' : 'font-normal'
        }
      >
        댓글
      </Link>
    </nav>
  );
}
