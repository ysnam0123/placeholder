'use client';

import { useRouter } from 'next/navigation';

export default function GoButtons() {
  const router = useRouter();

  return (
    <div className="flex gap-2">
      <button
        className="cursor-pointer hover:text-blue-600"
        onClick={() => router.push('/about')}
      >
        소개로 이동 (push)
      </button>
      <button
        className="cursor-pointer hover:text-blue-600"
        onClick={() => router.replace('/about')}
      >
        소개로 이동 (replace)
      </button>
      <button
        className="cursor-pointer hover:text-blue-600"
        onClick={() => router.back()}
      >
        뒤로 가기
      </button>
    </div>
  );
}
