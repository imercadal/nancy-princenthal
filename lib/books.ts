import { createReader } from '@keystatic/core/reader'
import keystaticConfig from '../keystatic.config'

const reader = createReader(process.cwd(), keystaticConfig)

export async function getAllBooks() {
  return reader.collections.books.all()
}

export async function getBookBySlug(slug: string) {
  return reader.collections.books.read(slug)
}

export async function getAllBookSlugs() {
  return reader.collections.books.list()
}

/**
 * Splits a multi-paragraph text field (stored with blank-line separators)
 * into an array of paragraph strings. Supports *text* → em conversion.
 */
export function splitParagraphs(text: string): string[] {
  return text
    .split(/\n{2,}/)
    .map((p) => p.replace(/\n/g, ' ').trim())
    .filter(Boolean)
}

/**
 * Parses *text* markdown into segments for rendering with <em> tags.
 * Returns an array of { text, italic } segments.
 */
export function parseInlineMarkdown(
  text: string
): Array<{ text: string; italic: boolean }> {
  const segments: Array<{ text: string; italic: boolean }> = []
  const re = /\*([^*]+)\*/g
  let last = 0
  let match: RegExpExecArray | null
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) {
      segments.push({ text: text.slice(last, match.index), italic: false })
    }
    segments.push({ text: match[1], italic: true })
    last = match.index + match[0].length
  }
  if (last < text.length) {
    segments.push({ text: text.slice(last), italic: false })
  }
  return segments
}
