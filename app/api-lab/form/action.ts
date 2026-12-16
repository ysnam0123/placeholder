'use server';

import { redirect } from 'next/navigation';

export async function createPost(formData: FormData) {
  const title = formData.get('title') as string;
  console.log('서버에서 받은 제목:', title);
  redirect('/about');
}
