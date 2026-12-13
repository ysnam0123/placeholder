type Post = {
  id: number;
  title: string;
};

export default async function page() {
  const res = await fetch(
    'https://jsonplaceholder.typicode.com/posts?_limit=5',
  );
  const posts: Post[] = await res.json();

  return (
    <>
      <h1>글 목록</h1>
      <ul>
        {posts.map((p) => (
          <li key={p.id}>
            {p.id}. {p.title}
          </li>
        ))}
      </ul>
    </>
  );
}
