import type { Metadata } from 'next'
import { Fraunces } from 'next/font/google'
import './globals.css'

function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  return 'http://localhost:3000'
}

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const siteUrl = getSiteUrl()

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Cerne — A central de operações do planejador financeiro',
  description:
    'O Cerne transforma suas reuniões em um mapa vivo do que cada cliente precisa, e mostra quem precisa de você hoje. Entre na lista de espera.',
  openGraph: {
    title: 'Cerne — A central de operações do planejador financeiro',
    description:
      'O Cerne transforma suas reuniões em um mapa vivo do que cada cliente precisa, e mostra quem precisa de você hoje.',
    url: siteUrl,
    siteName: 'Cerne',
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cerne — A central de operações do planejador financeiro',
    description:
      'O Cerne transforma suas reuniões em um mapa vivo do que cada cliente precisa, e mostra quem precisa de você hoje.',
  },
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={fraunces.variable}>
      <body className="font-sans text-ink antialiased">
        <a href="#conteudo-principal" className="skip-link">
          Ir para o conteúdo principal
        </a>
        {children}
      </body>
    </html>
  )
}
