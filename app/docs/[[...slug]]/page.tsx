export const instant = false;

export default async function page({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  return (
    <>
      <h1>slug: {slug?.join(' / ') ?? '문서 홈'}</h1>
    </>
  );
}
