'use client'

import { useState } from 'react'

export function WaitlistSection() {
  const [open, setOpen]           = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [name, setName]           = useState('')
  const [email, setEmail]         = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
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
            <form onSubmit={handleSubmit} className="text-left space-y-4 animate-in">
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
    </section>
  )
}
