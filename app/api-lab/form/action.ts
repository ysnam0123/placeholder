'use server';

import { redirect } from 'next/navigation';

export type State = { error: string | null };
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function createPost(
  prev: State,
  formData: FormData,
): Promise<State> {
  const title = (formData.get('title') as string).trim();

  if (title.length === 0) {
    return { error: '제목을 입력하세요' };
  }

  await sleep(1500);
  console.log('서버에서 받은 제목:', title);
  redirect('/about');
}
