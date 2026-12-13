'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';

export default function Panel({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setOpen(!open)}>{open ? '닫기' : '열기'}</button>
      {open && <div>{children}</div>}
    </div>
  );
}
