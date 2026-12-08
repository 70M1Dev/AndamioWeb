import Reveal from '../efectos/Reveal';
import { ASISTENTE_IA, CONDICIONES, INCLUIDO, OTROS_AGREGADOS, PLANES, wa, type Plan } from '@/lib/datos';

// Un ícono por plan, con el mismo trazo que el logo.
const ICONOS: Record<Plan['icono'] | 'ia', string> = {
  landing: 'M4 6.5A1.5 1.5 0 0 1 5.5 5h13A1.5 1.5 0 0 1 20 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5zM4 9h16M8 12.5h5M8 15.5h8',
  tienda: 'M6 8h12l-1 11.5H7zM9 8V7a3 3 0 0 1 6 0v1',
  ia: 'M12 3.5l1.6 4.9 4.9 1.6-4.9 1.6L12 16.5l-1.6-4.9L5.5 10l4.9-1.6zM18.5 15.5l.7 2 2 .8-2 .7-.7 2-.8-2-2-.7 2-.8z',
};

const precio = (n: number) => '$ ' + n.toLocaleString('es-UY');

function Check({ oscuro }: { oscuro?: boolean }) {
  return (
    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${oscuro ? 'bg-beam-500 text-ink-900' : 'bg-ink-900 text-beam-400'}`}>✓</span>
  );
}

function Icono({ d, oscuro }: { d: string; oscuro?: boolean }) {
  return (
    <span className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl ${oscuro ? 'bg-beam-500 text-ink-900' : 'bg-ink-900 text-beam-400'}`}>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
      </svg>
    </span>
  );
}

const BOTON = 'mt-9 flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-center font-semibold transition';

function Tarjeta({ plan }: { plan: Plan }) {
  const d = plan.destacado;
  return (
    <article
      className={`relative flex h-full flex-col rounded-2xl p-8 ${
        d ? 'bg-ink-900 text-white ring-2 ring-beam-500' : 'border border-neutral-200 bg-white text-ink-900'
      }`}
    >
      {d && (
        <span className="absolute -top-3.5 left-8 rounded-full bg-beam-500 px-3 py-1 text-xs font-bold text-ink-900">Más elegido</span>
      )}
      <Icono d={ICONOS[plan.icono]} oscuro={d} />
      <h3 className="text-2xl font-bold">{plan.nombre}</h3>
      <p className={`mt-1 text-sm ${d ? 'text-white/65' : 'text-neutral-600'}`}>{plan.bajada}</p>
      <p className={`mt-6 border-y py-4 ${d ? 'border-white/10' : 'border-neutral-200'}`}>
        <span className={`text-4xl font-extrabold tracking-tight tabular-nums ${d ? 'text-beam-500' : ''}`}>{precio(plan.precio)}</span>
        <span className={`ml-1 text-sm font-medium ${d ? 'text-white/55' : 'text-neutral-500'}`}>/ mes</span>
        <span className={`mt-1 block text-xs ${d ? 'text-white/50' : 'text-neutral-500'}`}>Sin pago inicial</span>
      </p>
      <ul className="mt-6 flex-1 space-y-2.5 text-sm">
        {plan.items.map(item => (
          <li key={item} className="flex gap-2.5">
            <Check oscuro={d} />
            {item}
          </li>
        ))}
      </ul>
      <a
        href={wa(`¡Hola! Me interesa el plan ${plan.nombre} (${precio(plan.precio)} por mes) de Andamio Web. ¿Me preparan el boceto gratis?`)}
        target="_blank"
        rel="noopener"
        className={`${BOTON} ${d ? 'bg-beam-500 text-ink-900 hover:bg-beam-400' : 'bg-ink-900 text-white hover:bg-ink-700'}`}
      >
        Quiero este plan <span aria-hidden="true">→</span>
      </a>
    </article>
  );
}

// Tercera tarjeta: el asistente con IA, que se suma a la Tienda online.
function TarjetaAsistente() {
  const a = ASISTENTE_IA;
  return (
    <article className="relative flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-8 text-ink-900">
      <div className="flex items-start justify-between gap-3">
        <Icono d={ICONOS.ia} />
        {a.proximamente && <span className="rounded-full bg-beam-500 px-3 py-1 text-xs font-bold text-ink-900">Próximamente</span>}
      </div>
      <h3 className="text-2xl font-bold">{a.nombre}</h3>
      <p className="mt-1 text-sm text-neutral-600">{a.bajada}</p>
      <p className="mt-6 border-y border-neutral-200 py-4">
        <span className="text-4xl font-extrabold tracking-tight tabular-nums">+ {precio(a.precio)}</span>
        <span className="ml-1 text-sm font-medium text-neutral-500">/ mes</span>
        <span className="mt-1 block text-xs text-neutral-500">{a.sumadoA}</span>
      </p>
      <ul className="mt-6 flex-1 space-y-2.5 text-sm">
        {a.items.map(item => (
          <li key={item} className="flex gap-2.5">
            <Check />
            {item}
          </li>
        ))}
      </ul>
      <a
        href={wa(
          a.proximamente
            ? `¡Hola! Me interesa el ${a.nombre} (+ ${precio(a.precio)} por mes) de Andamio Web. ¿Me avisan cuando esté disponible?`
            : `¡Hola! Me interesa sumar el ${a.nombre} (+ ${precio(a.precio)} por mes) de Andamio Web. ¿Me cuentan cómo funciona?`,
        )}
        target="_blank"
        rel="noopener"
        className={`${BOTON} bg-ink-900 text-white hover:bg-ink-700`}
      >
        {a.proximamente ? 'Avisame cuando esté' : 'Quiero sumarlo'} <span aria-hidden="true">→</span>
      </a>
    </article>
  );
}

export default function Planes() {
  return (
    <section id="planes" className="bg-paper py-24 text-ink-900 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-beam-600">Planes</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-6xl">Tu web por mes, sin inversión inicial.</h2>
          <p className="mt-4 text-lg text-neutral-600">Como un alquiler: pagás una cuota fija y nosotros nos encargamos del hosting, los cambios y el soporte.</p>
        </Reveal>

        {/* Las condiciones van primero: son la razón para elegirnos */}
        <Reveal className="mb-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CONDICIONES.map((c, i) => (
            <div key={c.titulo} className="rounded-2xl border border-neutral-200 bg-white p-6">
              <span className="text-sm font-bold text-beam-600">0{i + 1}</span>
              <h3 className="mt-1 text-lg font-bold">{c.titulo}</h3>
              <p className="mt-2 text-sm text-neutral-600">{c.texto}</p>
            </div>
          ))}
        </Reveal>

        <Reveal className="grid items-stretch gap-7 md:grid-cols-3">
          {PLANES.map(p => <Tarjeta key={p.nombre} plan={p} />)}
          <TarjetaAsistente />
        </Reveal>

        <p className="mt-8 text-center text-sm text-neutral-500">Precios en pesos uruguayos, IVA incluido. Permanencia mínima de 6 meses.</p>

        {/* Lo que viene en todos los planes */}
        <Reveal className="mt-20 rounded-2xl bg-ink-900 p-8 text-white md:p-10">
          <h3 className="text-2xl font-bold">Incluido en todos los planes</h3>
          <ul className="mt-6 grid gap-3 text-sm text-white/80 sm:grid-cols-2">
            {INCLUIDO.map(item => (
              <li key={item} className="flex gap-2.5">
                <Check oscuro />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-10 rounded-2xl border border-dashed border-neutral-300 bg-white p-8">
          <h3 className="text-lg font-bold">
            Otros agregados <span className="text-sm font-medium text-neutral-500">· consultanos</span>
          </h3>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {OTROS_AGREGADOS.map(a => (
              <li key={a} className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm text-neutral-700">
                + {a}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
