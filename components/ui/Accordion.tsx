'use client'

import { useState } from 'react'

interface AccordionItemProps {
  question: string
  answer:   string
}

function AccordionItem({ question, answer }: AccordionItemProps) {
  const [open, setOpen] = useState(false)

  const toggle = () => setOpen((v) => !v)

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggle()
    }
  }

  return (
    <div className="border-b border-sand last:border-0">
      <button
        type="button"
        aria-expanded={open}
        onClick={toggle}
        onKeyDown={handleKey}
        className="w-full text-left flex items-center justify-between gap-4 py-5 px-1 text-ink font-medium text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-radar-green rounded"
      >
        <span>{question}</span>
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
          className={`flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        >
          <path
            d="M4.5 6.75L9 11.25L13.5 6.75"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* CSS grid trick: animates to actual content height without reading refs during render */}
      <div
        style={{
          display: 'grid',
          gridTemplateRows: open ? '1fr' : '0fr',
          transition: 'grid-template-rows 0.25s ease',
        }}
        aria-hidden={!open}
      >
        <div style={{ overflow: 'hidden' }}>
          <p className="pb-5 px-1 text-ink/70 leading-relaxed text-sm sm:text-base">{answer}</p>
        </div>
      </div>
    </div>
  )
}

interface AccordionProps {
  items: AccordionItemProps[]
}

export function Accordion({ items }: AccordionProps) {
  return (
    <div role="list" className="divide-y-0">
      {items.map((item) => (
        <AccordionItem key={item.question} {...item} />
      ))}
    </div>
  )
}
