async function getTime() {
  'use cache';
  console.log('getTime 실행!');
  return new Date().toLocaleDateString('ko-KR');
}

export default async function page() {
  const time = await getTime();
  return (
    <>
      <p>캐시된 시간: {time}</p>
    </>
  );
}
