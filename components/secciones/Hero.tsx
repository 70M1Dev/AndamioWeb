import Celular from '../Celular';
import IconoWhatsApp from '../IconoWhatsApp';
import { CASOS, WA_BOCETO } from '@/lib/datos';

const GARANTIAS = ['Sin pago inicial', 'Desde $ 990 por mes', 'Dominio a tu nombre'];

// La portada muestra un trabajo real: la tienda de Lupa Ecoart en una ventana
// de navegador, con el celular por delante. Solo en pantallas medianas para
// arriba: en celular manda la velocidad de carga.
const vitrina = CASOS[0];
const captura = vitrina.capturas[0];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink-950 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-32 sm:px-6 md:grid-cols-[1.05fr_1fr] md:pb-28 md:pt-40">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-beam-500" />
            Webs y tiendas con cuota mensual
          </p>

          <h1 className="text-5xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
            Tu Web <span className="text-beam-500">sin costo inicial</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg text-white/70 md:text-xl">
            Páginas y tiendas online por una cuota fija al mes, con hosting, cambios y soporte incluidos. Empezás a pagar recién cuando tu web está publicada.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={WA_BOCETO}
              target="_blank"
              rel="noopener"
              className="flex items-center justify-center gap-2.5 rounded-full bg-beam-500 px-8 py-4 font-semibold text-ink-900 transition hover:bg-beam-400"
            >
              <IconoWhatsApp className="h-5 w-5" />
              Pedir boceto gratis en 48 h
            </a>
            <a
              href="#planes"
              className="block rounded-full border border-white/25 px-8 py-4 text-center font-semibold transition hover:border-white/60 hover:bg-white/5"
            >
              Ver planes y precios
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/60">
            {GARANTIAS.map(g => (
              <li key={g} className="flex items-center gap-1.5">
                <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 text-beam-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3.5 8.5l3 3 6-7" />
                </svg>
                {g}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative hidden md:block">
          <div className="relative mr-[12%] overflow-hidden rounded-xl bg-white ring-1 ring-white/10">
            <div aria-hidden="true" className="flex h-8 items-center gap-1.5 bg-ink-800 px-3">
              {['#F87171', '#F5B400', '#4ADE80'].map(c => (
                <span key={c} className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c }} />
              ))}
              <span className="ml-3 flex-1 truncate rounded-full bg-white/10 px-3 py-1 text-[11px] leading-none text-white/60">{vitrina.barra}</span>
            </div>
            <img
              src={captura.src}
              alt={captura.alt}
              width={1280}
              height={672}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
              style={{ aspectRatio: vitrina.proporcion }}
            />
          </div>
          <div className="absolute -bottom-8 right-0 w-[26%]">
            <Celular
              pantallas={[{ src: captura.movil, barra: captura.barraMovil }]}
              activa={0}
              etiqueta={`${captura.nombre} de ${vitrina.nombre}, en un celular`}
            />
          </div>
          <p className="mt-12 text-sm text-white/45">{vitrina.nombre}: una tienda hecha por Andamio Web.</p>
        </div>
      </div>
    </section>
  );
}
