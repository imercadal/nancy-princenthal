import { config, collection, fields } from '@keystatic/core'

export default config({
  storage: process.env.KEYSTATIC_GITHUB_CLIENT_ID
    ? {
        kind: 'github' as const,
        repo: {
          owner: process.env.GITHUB_REPO_OWNER!,
          name: process.env.GITHUB_REPO_NAME!,
        },
      }
    : { kind: 'local' as const },

  ui: {
    brand: { name: 'Nancy Princenthal' },
  },

  collections: {
    books: collection({
      label: 'Books',
      slugField: 'title',
      path: 'content/books/*',
      format: { data: 'yaml' },
      schema: {
        // ── Identity ──────────────────────────────────────────────────────────
        title: fields.slug({ name: { label: 'Book Title' } }),
        subtitle: fields.text({ label: 'Subtitle (optional)' }),
        publishYear: fields.integer({ label: 'Publication Year (e.g. 2019)' }),
        publisher: fields.text({ label: 'Publisher' }),
        amazonUrl: fields.url({ label: 'Buy Link (Amazon or other)' }),

        /**
         * When true, this book gets its own microsite at /books/[slug]/.
         * When false, it appears in the nav as an external link to amazonUrl.
         */
        hasMicrosite: fields.checkbox({
          label: 'Has a microsite on this site',
          defaultValue: false,
        }),

        metaDescription: fields.text({
          label: 'Meta Description (for SEO)',
          multiline: true,
        }),

        // ── Cover Image ───────────────────────────────────────────────────────
        coverImage: fields.image({
          label: 'Book Cover Image',
          directory: 'public/books',
          publicPath: '/books/',
        }),
        coverImageAlt: fields.text({ label: 'Cover Image Alt Text' }),

        // ── Home Page ─────────────────────────────────────────────────────────
        introText: fields.text({
          label: 'Intro Paragraph (shown above slider on book home page)',
          multiline: true,
        }),
        introLinkLabel: fields.text({
          label: 'Intro Link Label (optional — text that becomes a hyperlink)',
        }),
        introLinkUrl: fields.url({ label: 'Intro Link URL (optional)' }),

        // ── Hero Slides ───────────────────────────────────────────────────────
        slides: fields.array(
          fields.conditional(
            fields.select({
              label: 'Slide Type',
              options: [
                { label: 'Quote', value: 'quote' },
                { label: 'Book Cover Image', value: 'image' },
              ],
              defaultValue: 'quote',
            }),
            {
              quote: fields.object({
                quoteText: fields.text({
                  label: 'Quote Text',
                  multiline: true,
                }),
                attribution: fields.text({ label: 'Attribution' }),
                ctaLabel: fields.text({
                  label: 'Button Label (optional, e.g. "Buy on Amazon")',
                }),
                ctaUrl: fields.url({ label: 'Button URL (optional)' }),
              }),
              image: fields.object({
                caption: fields.text({
                  label: 'Caption (optional)',
                }),
              }),
            }
          ),
          {
            label: 'Hero Slides',
            itemLabel: (props) => {
              if (props.discriminant === 'quote') {
                return props.value.fields.attribution.value || 'Quote slide'
              }
              return 'Book cover image'
            },
          }
        ),

        // ── Synopsis ──────────────────────────────────────────────────────────
        synopsis: fields.text({
          label: 'Synopsis',
          multiline: true,
          description:
            'Use *text* for italics. Separate paragraphs with a blank line.',
        }),

        // ── Advance Praise ────────────────────────────────────────────────────
        advancePraise: fields.array(
          fields.object({
            quote: fields.text({ label: 'Quote', multiline: true }),
            attribution: fields.text({ label: 'Attribution' }),
          }),
          {
            label: 'Advance Praise',
            itemLabel: (props) => props.fields.attribution.value || 'Quote',
          }
        ),

        // ── On-site Reviews ───────────────────────────────────────────────────
        internalReviews: fields.array(
          fields.object({
            source: fields.text({ label: 'Source Name (e.g. KIRKUS)' }),
            subtitle: fields.text({ label: 'Subtitle / Pull Quote' }),
            body: fields.text({
              label: 'Review Body',
              multiline: true,
              description:
                'Use *text* for italics. Separate paragraphs with a blank line.',
            }),
          }),
          {
            label: 'Reviews (hosted on this site)',
            itemLabel: (props) => props.fields.source.value || 'Review',
          }
        ),

        // ── External Reviews (nav dropdown links) ─────────────────────────────
        externalReviews: fields.array(
          fields.object({
            label: fields.text({ label: 'Nav Label (e.g. "The New Republic")' }),
            url: fields.url({ label: 'URL' }),
          }),
          {
            label: 'External Reviews (appear in Reviews nav dropdown)',
            itemLabel: (props) => props.fields.label.value || 'Review',
          }
        ),

        // ── External Excerpts (nav dropdown links) ────────────────────────────
        externalExcerpts: fields.array(
          fields.object({
            label: fields.text({ label: 'Nav Label (e.g. "Art In America")' }),
            url: fields.url({ label: 'URL' }),
          }),
          {
            label: 'External Excerpts (appear in Excerpts nav dropdown)',
            itemLabel: (props) => props.fields.label.value || 'Excerpt',
          }
        ),

        // ── Events ────────────────────────────────────────────────────────────
        eventsEnabled: fields.checkbox({
          label: 'Show Events in navigation',
          defaultValue: false,
        }),
      },
    }),
  },
})
