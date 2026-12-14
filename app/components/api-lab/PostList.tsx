import { use } from 'react';

export default function PostList({ posts }: { posts: Promise<string[]> }) {
  const data = use(posts);
  return (
    <>
      <ul>
        {data.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </>
  );
}
