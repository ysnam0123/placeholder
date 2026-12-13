'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ComponentProps, ReactNode } from 'react';

export default function NavButton({
  href,
  children,
}: {
  href: ComponentProps<typeof Link>['href'];
  children: ReactNode;
}) {
  const pathname = usePathname();
  const isActive = pathname === href;
  return (
    <>
      <Link
        href={href}
        className={isActive ? 'font-bold text-blue-500' : 'font-normal'}
      >
        {children}
      </Link>
    </>
  );
}
