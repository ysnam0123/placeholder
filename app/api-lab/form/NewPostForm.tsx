'use client';

import { useState } from 'react';
import { createPost } from './action';

export default function NewPostForm() {
  const [title, setTitle] = useState('');

  return (
    <form action={createPost}>
      <input
        name="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="제목"
        className="border"
      />
      <p>{title.length}글자</p>
      <button type="submit">작성</button>
    </form>
  );
}
