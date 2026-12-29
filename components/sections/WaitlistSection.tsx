'use client'

import { useEffect, useRef, useState } from 'react'

const TOAST_MS = 2000
const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function WaitlistSection() {
  const [open, setOpen]           = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [name, setName]           = useState('')
  const [email, setEmail]         = useState('')

  // Permite que outras seções (ex.: Contato) abram o formulário
  useEffect(() => {
    function abrir() {
      setOpen(true)
      setTimeout(() => document.getElementById('proto-name')?.focus({ preventScroll: true }), 50)
    }
    window.addEventListener('cerne:abrir-lista', abrir)
    return () => window.removeEventListener('cerne:abrir-lista', abrir)
  }, [])

  // Aviso de erro: aparece por TOAST_MS e some sozinho
  const [toast, setToast] = useState<{ msg: string; id: number; leaving: boolean } | null>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => {
    const t = timers.current
    return () => t.forEach(clearTimeout)
  }, [])

  function showToast(msg: string) {
    timers.current.forEach(clearTimeout)
    const id = Date.now()
    setToast({ msg, id, leaving: false })
    timers.current = [
      setTimeout(() => setToast((c) => (c ? { ...c, leaving: true } : c)), TOAST_MS),
      setTimeout(() => setToast(null), TOAST_MS + 300),
    ]
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const n = name.trim()
    const m = email.trim()
    if (!n && !m) return showToast('Preencha seu nome e seu e-mail.')
    if (!n) return showToast('Preencha seu nome.')
    if (!m) return showToast('Preencha seu e-mail.')
    if (!EMAIL_OK.test(m)) return showToast('Confira o e-mail: ele precisa ter um @.')
    setSubmitted(true)
  }

  return (
    <section id="lista-de-espera" className="bg-forest py-20 lg:py-28 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-lg mx-auto text-center">
          <h2 className="font-heading text-4xl sm:text-5xl text-offwhite leading-tight mb-4">
            Quer testar o Cerne?
          </h2>
          <p className="text-offwhite/65 text-base leading-relaxed mb-8">
            Deixe seu contato e avisamos quando abrirmos o acesso.
          </p>

          {submitted ? (
            <p className="text-offwhite/80 text-base leading-relaxed bg-offwhite/10 rounded-xl px-6 py-5">
              Obrigado pelo interesse. Este é um protótipo e ainda não estamos coletando cadastros.
            </p>
          ) : !open ? (
            <button
              onClick={() => setOpen(true)}
              className="inline-flex items-center justify-center px-8 py-3.5 bg-radar-green text-forest font-semibold rounded-lg text-sm hover:bg-radar-green/90 btn-glow-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-radar-green focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
            >
              Quero testar
            </button>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="text-left space-y-4 animate-in">
              <div>
                <label htmlFor="proto-name" className="block text-sm text-offwhite/80 mb-1.5">
                  Nome
                </label>
                <input
                  id="proto-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-offwhite/10 border border-offwhite/20 text-offwhite placeholder:text-offwhite/35 focus:outline-none focus:ring-2 focus:ring-radar-green text-sm"
                  placeholder="Seu nome"
                />
              </div>
              <div>
                <label htmlFor="proto-email" className="block text-sm text-offwhite/80 mb-1.5">
                  E-mail
                </label>
                <input
                  id="proto-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-offwhite/10 border border-offwhite/20 text-offwhite placeholder:text-offwhite/35 focus:outline-none focus:ring-2 focus:ring-radar-green text-sm"
                  placeholder="seu@email.com"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center px-7 py-3.5 bg-radar-green text-forest font-medium rounded-lg text-sm hover:bg-radar-green/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-radar-green focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
              >
                Enviar
              </button>
            </form>
          )}
        </div>
      </div>

      {toast && (
        <div
          key={toast.id}
          role="alert"
          data-testid="toast-erro"
          className={`${toast.leaving ? 'toast-out' : 'toast-in'} fixed top-20 left-1/2 z-[60] w-[calc(100%-2rem)] max-w-sm overflow-hidden rounded-xl bg-offwhite text-ink shadow-lg shadow-forest/30 border border-terracotta/30`}
        >
          <p className="px-4 py-3 text-sm leading-snug text-center">{toast.msg}</p>
          <div className="h-1 bg-terracotta/15" aria-hidden="true">
            <div
              data-testid="toast-barra"
              className="toast-bar h-full w-full bg-terracotta/70"
              style={{ animationDuration: `${TOAST_MS}ms` }}
            />
          </div>
        </div>
      )}
    </section>
  )
}
