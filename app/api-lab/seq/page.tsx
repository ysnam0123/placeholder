export const instant = false;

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
  console.time('순차');
  const user = await getUser();
  const posts = await getPosts();
  console.timeEnd('순차');

  return (
    <p>
      {user}: {posts.join(', ')}
    </p>
  );
}
