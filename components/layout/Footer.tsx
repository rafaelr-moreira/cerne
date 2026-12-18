import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-forest text-offwhite/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        {/* Wordmark */}
        <Link
          href="/"
          className="font-heading text-offwhite text-xl tracking-tight select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-radar-green rounded"
          aria-label="Cerne — ir para o início"
        >
          cerne
          <span
            className="inline-block w-[5px] h-[5px] rounded-full bg-radar-green align-middle ml-[2px] mb-0.5"
            aria-hidden="true"
          />
        </Link>

        <span className="text-center text-xs sm:text-sm">
          © 2026 Cerne · Protótipo de demonstração; nenhum dado é coletado
        </span>
      </div>
    </footer>
  )
}
