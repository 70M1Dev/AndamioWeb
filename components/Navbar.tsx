'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type MouseEvent } from 'react';
import { Logo } from './Logo';
import { NAV, WA_CONSULTA } from '@/lib/datos';
import { irA } from '@/lib/scroll';

// Barra fija y sólida. Al bajar se le marca el borde de abajo.
export default function Navbar() {
  const enHome = usePathname() === '/';
  const [bajo, setBajo] = useState(false);
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    const medir = () => setBajo(scrollY > 20);
    medir();
    addEventListener('scroll', medir, { passive: true });
    return () => removeEventListener('scroll', medir);
  }, []);

  const click = (e: MouseEvent, href: string) => {
    setAbierto(false);
    if (enHome && href.startsWith('/#') && irA(href.slice(2))) e.preventDefault();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-ink-950 text-white transition-colors ${bajo || abierto ? 'border-b border-white/10' : 'border-b border-transparent'}`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" onClick={e => click(e, '/#top')}>
          <Logo />
        </Link>

        <div className="hidden items-center gap-1 text-sm text-white/75 md:flex">
          {NAV.map(n => (
            <Link
              key={n.href}
              href={n.href}
              onClick={e => click(e, n.href)}
              className="rounded-full px-3.5 py-2 transition hover:text-white"
            >
              {n.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={WA_CONSULTA}
            target="_blank"
            rel="noopener"
            className="block rounded-full bg-beam-500 px-4 py-2 text-sm font-semibold text-ink-900 transition hover:bg-beam-400"
          >
            Hablemos
          </a>
          <button
            type="button"
            className="relative h-10 w-10 rounded-full border border-white/15 md:hidden"
            aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={abierto}
            onClick={() => setAbierto(a => !a)}
          >
            <span className={`absolute left-3 right-3 h-0.5 rounded bg-white transition-transform ${abierto ? 'top-[19px] rotate-45' : 'top-[15px]'}`} />
            <span className={`absolute left-3 right-3 h-0.5 rounded bg-white transition-transform ${abierto ? 'top-[19px] -rotate-45' : 'top-[23px]'}`} />
          </button>
        </div>
      </nav>

      {abierto && (
        <div className="border-t border-white/10 px-4 pb-4 pt-2 md:hidden">
          {NAV.map(n => (
            <Link key={n.href} href={n.href} onClick={e => click(e, n.href)} className="block rounded-xl px-3 py-3 text-lg font-semibold text-white hover:bg-white/5">
              {n.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
