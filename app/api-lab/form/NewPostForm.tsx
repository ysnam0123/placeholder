'use client';

import { useActionState } from 'react';
import { createPost } from './action';

export default function NewPostForm() {
  const [state, formAction, isPending] = useActionState(createPost, {
    error: null,
  });

  return (
    <form action={formAction}>
      <input name="title" placeholder="제목" className="border" />
      {state.error && <p className="text-red-500">{state.error}</p>}
      <button type="submit" disabled={isPending}>
        {isPending ? '저장 중...' : '작성'}
      </button>
    </form>
  );
}
