'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const navLinks = [
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Radar',         href: '#radar' },
  { label: 'Para quem é',   href: '#para-quem' },
  { label: 'Planos',        href: '#planos' },
  { label: 'Perguntas',     href: '#perguntas' },
]

export function Navbar() {
  const [scrolled, setScrolled]     = useState(false)
  const [menuOpen, setMenuOpen]     = useState(false)
  const menuRef                     = useRef<HTMLDivElement>(null)
  const toggleRef                   = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menu on outside click or Escape
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-forest/95 backdrop-blur-sm shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Navegação principal"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16"
      >
        {/* Wordmark */}
        <Link
          href="/"
          className="font-heading text-offwhite text-2xl tracking-tight select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-radar-green rounded"
          aria-label="Cerne — ir para o início"
        >
          cerne
          <span
            className="inline-block w-[6px] h-[6px] rounded-full bg-radar-green align-middle ml-[2px] mb-1"
            aria-hidden="true"
          />
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-offwhite/70 hover:text-offwhite transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-radar-green rounded"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#lista-de-espera"
            className="ml-4 inline-flex items-center px-5 py-2 text-sm font-semibold bg-radar-green text-forest rounded-lg hover:bg-radar-green/90 btn-glow-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-radar-green focus-visible:ring-offset-2 focus-visible:ring-offset-forest"
          >
            Quero testar
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          ref={toggleRef}
          className="md:hidden p-2 text-offwhite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-radar-green rounded"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? (
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <line x1="4" y1="4" x2="18" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <line x1="18" y1="4" x2="4"  y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <line x1="3" y1="6"  x2="19" y2="6"  stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <line x1="3" y1="11" x2="19" y2="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <line x1="3" y1="16" x2="19" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        aria-hidden={!menuOpen}
        className={`md:hidden bg-forest/95 backdrop-blur-sm border-t border-offwhite/10 overflow-hidden transition-all duration-200 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="py-3 px-2 text-offwhite/80 hover:text-offwhite text-base rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-radar-green"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#lista-de-espera"
            onClick={closeMenu}
            className="mt-3 inline-flex items-center justify-center px-5 py-3 text-sm font-semibold bg-radar-green text-forest rounded-lg hover:bg-radar-green/90 btn-glow-green"
          >
            Quero testar
          </a>
        </div>
      </div>
    </header>
  )
}
