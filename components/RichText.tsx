import { splitParagraphs, parseInlineMarkdown } from '@/lib/books'
import React from 'react'

type Props = { text: string }

export default function RichText({ text }: Props) {
  const paragraphs = splitParagraphs(text)
  return (
    <>
      {paragraphs.map((para, i) => {
        const segments = parseInlineMarkdown(para)
        return (
          <p key={i}>
            {segments.map((seg, j) =>
              seg.italic ? <em key={j}>{seg.text}</em> : seg.text
            )}
          </p>
        )
      })}
    </>
  )
}
