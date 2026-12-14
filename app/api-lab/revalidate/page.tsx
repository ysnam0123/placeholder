import { cacheTag, updateTag } from 'next/cache';

async function getTime() {
  'use cache';
  cacheTag('time');
  console.log('getTime 실행!');
  return new Date().toLocaleDateString('ko-KR');
}

async function refresh() {
  'use server';
  updateTag('time');
}

export default async function page() {
  const time = await getTime();
  return (
    <>
      <p>캐시된 시간: {time}</p>
      <form action={refresh}>
        <button>갱신</button>
      </form>
    </>
  );
}
