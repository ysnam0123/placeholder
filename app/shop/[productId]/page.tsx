export async function generateStaticParams() {
  return [{ productId: '1' }, { productId: '2' }, { productId: '3' }];
}

export default async function page({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;
  return (
    <>
      <h1>상품 {productId}</h1>
    </>
  );
}
