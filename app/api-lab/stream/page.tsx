import { Suspense } from 'react';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function Recommendations() {
  await sleep(3000);
  return (
    <>
      <p>추천: 글1, 글2, 글3</p>
    </>
  );
}

export default function page() {
  return (
    <>
      <h1>스트리밍 연습</h1>
      <Suspense fallback={<p>추천 불러오는 중...</p>}>
        <Recommendations />
      </Suspense>
    </>
  );
}
