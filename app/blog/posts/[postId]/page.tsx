import { Tabs } from './Tabs';
import PostInfoCard from '@/app/components/blog/PostInfoCard';
export const instant = false;

export default async function page({
  params,
  searchParams,
}: {
  params: Promise<{ postId: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { postId } = await params;
  const { tab } = await searchParams;

  const currentTab = tab ?? 'info';
  return (
    <>
      <div className="flex flex-col gap-3">
        <h1>Post {postId} </h1>
        <h2>tab: {currentTab}</h2>
        <Tabs />

        <PostInfoCard />
      </div>
    </>
  );
}
