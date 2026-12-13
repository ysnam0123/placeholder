import { cache } from 'react';

export const instant = false;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// async function getUser() {
//   console.log('getUser 실행!');
//   await sleep(1000);
//   return '홍길동';
// }

const getUser = cache(async () => {
  console.log('getUser 실행!');
  await sleep(1000);
  return '홍길동';
});

async function Header() {
  const user = await getUser();
  return <header>헤더: {user}</header>;
}

async function Profile() {
  const user = await getUser();
  return <section>프로필: {user}</section>;
}

export default function page() {
  return (
    <>
      <Header />
      <Profile />
    </>
  );
}
