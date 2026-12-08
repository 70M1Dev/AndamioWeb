import IconoWhatsApp from './IconoWhatsApp';
import { WA_CONSULTA } from '@/lib/datos';

export default function WhatsAppFlotante() {
  return (
    <a
      href={WA_CONSULTA}
      target="_blank"
      rel="noopener"
      aria-label="Escribinos por WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#1FAF38] text-white shadow-lg shadow-black/25 transition hover:bg-[#1a9a31]"
    >
      <IconoWhatsApp className="h-7 w-7" />
      <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-ink-900 opacity-0 shadow-lg transition group-hover:opacity-100">
        ¿Hablamos?
      </span>
    </a>
  );
}
