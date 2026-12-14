import PostList from '@/app/components/api-lab/PostList';
import { Suspense } from 'react';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function getPosts() {
  await sleep(2000);
  return ['post1', 'post2', 'post3'];
}

export default function page() {
  const postsPromise = getPosts();
  return (
    <>
      <h1>글 목록</h1>
      <Suspense fallback={<p>글 불러오는중...</p>}>
        <PostList posts={postsPromise} />
      </Suspense>
    </>
  );
}
