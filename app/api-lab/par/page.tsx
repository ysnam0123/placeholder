const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function getUser() {
  await sleep(1000);
  return '홍길동';
}

async function getPosts() {
  await sleep(1000);
  return ['글1', '글2'];
}

export default async function page() {
  console.time('병렬');
  const [user, posts] = await Promise.all([getUser(), getPosts()]);
  console.timeEnd('병렬');

  return (
    <p>
      {user}: {posts.join(', ')}
    </p>
  );
}
