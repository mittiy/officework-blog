"use client";

import Link from "next/link";
import { useRef } from "react";

// JSが動かなくても開閉できるように<details>を使い、移動後に閉じる処理だけJSで足す
export default function MobileMenu({ links }: { links: { href: string; label: string }[] }) {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details ref={ref}>
      <summary className="cursor-pointer list-none px-2 py-2.5 -mr-2 text-[13px] text-gray-700 [&::-webkit-details-marker]:hidden">
        メニュー
      </summary>
      <nav
        aria-label="メニュー"
        className="absolute inset-x-0 top-full border-y border-gray-200 bg-white px-4 py-2 shadow-lg"
      >
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            onClick={() => ref.current?.removeAttribute("open")}
            className="flex items-center justify-between border-b border-gray-100 py-3 text-[15px] text-gray-900 last:border-b-0"
          >
            {label}
            <span aria-hidden className="text-lg leading-none text-indigo-700">
              ›
            </span>
          </Link>
        ))}
      </nav>
    </details>
  );
}
