import IconoWhatsApp from '../IconoWhatsApp';
import { WA_BOCETO } from '@/lib/datos';

export default function Cta() {
  return (
    <section className="bg-paper px-4 pb-24 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-3xl bg-beam-500 px-6 py-20 text-center text-ink-900 md:py-24">
        <h2 className="mx-auto max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
          ¿Empezamos a construir tu web?
        </h2>
        <p className="mt-5 text-lg text-ink-800/80">Contanos tu idea y en 48 horas te mostramos un boceto gratis. No pagás nada hasta que tu web esté publicada.</p>
        <a
          href={WA_BOCETO}
          target="_blank"
          rel="noopener"
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-ink-900 px-9 py-5 text-lg font-semibold text-white transition hover:bg-ink-700"
        >
          <IconoWhatsApp className="h-6 w-6" />
          Pedir boceto gratis por WhatsApp
        </a>
      </div>
    </section>
  );
}
