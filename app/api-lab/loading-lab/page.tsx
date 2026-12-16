import { Suspense } from 'react';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function Widget() {
  await sleep(2000);
  return <p>느린 위젯 완성!</p>;
}

export default function page() {
  return (
    <>
      <h1>빠른 제목</h1>
      <Suspense fallback={<p>위젯 로딩 중...</p>}>
        <Widget />
      </Suspense>
    </>
  );
}
