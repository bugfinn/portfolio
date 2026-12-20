'use client';

import { useCallback, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Writing' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

// ── Dark mode (unchanged logic: toggles .dark on <html>, saved in localStorage) ──
function getDocumentDarkMode() {
  if (typeof document === 'undefined') return false;
  return document.documentElement.classList.contains('dark');
}

function subscribeToDarkModeChange(onStoreChange) {
  if (typeof document === 'undefined') return () => {};
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });
  return () => observer.disconnect();
}

function useDarkMode() {
  const isDark = useSyncExternalStore(
    subscribeToDarkModeChange,
    getDocumentDarkMode,
    () => false,
  );

  const toggle = useCallback(() => {
    const html = document.documentElement;
    const newDark = !html.classList.contains('dark');
    html.classList.toggle('dark', newDark);
    localStorage.setItem('theme', newDark ? 'dark' : 'light');
  }, []);

  return { isDark, toggle };
}

export default function Navbar() {
  const { isDark, toggle } = useDarkMode();
  const pathname = usePathname();

  // "Writing" stays active on /blog/some-post too
  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');

  return (
    <header>
      <div className="relative h-10 w-10 overflow-hidden rounded-full bg-[var(--border)]">
        <Image
          src="/images/portfolio.jpeg"
          alt="Affan Naveed"
          fill
          sizes="40px"
          priority
          className="object-cover"
        />
      </div>

      <p className="mt-3.5 text-lg font-normal leading-tight tracking-tight">
        Affan Naveed <span className="it font-normal">aka</span> @bugfinn
      </p>

      <div className="mt-2.5 mb-7 flex items-center justify-between">
        <nav aria-label="Main" className="flex flex-wrap gap-x-3.5">
          {navLinks.map(({ href, label }) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={
                  'transition-colors hover:text-[var(--text-1)] ' +
                  (active ? 'font-medium text-[var(--text-1)]' : 'text-[var(--text-3)]')
                }
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={toggle}
          aria-label="Toggle light and dark mode"
          className="cursor-pointer select-none px-1.5 py-1 text-base text-[var(--text-3)] transition-colors hover:text-[var(--text-1)]"
        >
          {isDark ? '☀' : '☾'}
        </button>
      </div>
    </header>
  );
}
