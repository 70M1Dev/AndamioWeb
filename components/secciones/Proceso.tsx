import Reveal from '../efectos/Reveal';
import { PROCESO } from '@/lib/datos';

// Los pasos en fila en escritorio y apilados en celular. Sin scroll clavado.
export default function Proceso() {
  return (
    <section id="proceso" className="bg-ink-950 py-24 text-white md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-beam-400">Proceso</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-6xl">Cómo trabajamos.</h2>
        </Reveal>

        <Reveal className="mt-12">
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESO.map((p, i) => (
              <li key={p.titulo} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-beam-500 text-sm font-extrabold text-ink-900">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-5 text-xl font-bold">{p.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{p.texto}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
