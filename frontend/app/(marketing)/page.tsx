import type { Metadata } from 'next';
import Link from 'next/link';
import { CodeSnippet } from '@/components/marketing/CodeSnippet';
import { DefinitionRows, type DefinitionRow } from '@/components/marketing/DefinitionRows';
import { MarketingShell } from '@/components/marketing/MarketingShell';
import { CONTAINER, standaloneLinkClasses } from '@/components/marketing/classes';
import { buttonClasses } from '@/components/ui/button';
import { InlineNotice } from '@/components/ui/inline-notice';
import { cn } from '@/components/ui/utils';
import { REPOSITORY_URL, getSiteUrl } from '@/lib/site';

const TITLE = 'Chat9 — AI support chatbot for your docs';
const DESCRIPTION =
  'Chat9 was a support chatbot that answered from a company\'s own documentation and handed off to a person when it could not. The service has shut down; the source code is available.';

const EMBED_SNIPPET = `<script src="https://widget.getchat9.live/widget.js" data-bot-id="YOUR_BOT_PUBLIC_ID"></script>
<script>
  Chat9Widget.start();
</script>`;

const SETUP_ROWS: DefinitionRow[] = [
  {
    title: 'Add the documentation',
    content: (
      <p>
        A company uploaded PDF, Markdown, HTML, Word, plain-text or OpenAPI files, or added its docs site by
        URL. URL sources were re-crawled on a schedule.
      </p>
    ),
  },
  {
    title: 'Paste the snippet',
    content: (
      <>
        <p>One snippet put the widget on the website, in an iframe that could not read the host page.</p>
        <CodeSnippet code={EMBED_SNIPPET} />
      </>
    ),
  },
  {
    title: 'See what visitors ask',
    content: (
      <p>
        Unanswered listed the questions the bot could not answer, with a drafted reply to edit and publish to
        the FAQ.
      </p>
    ),
  },
];

const DESIGN_ROWS: DefinitionRow[] = [
  {
    title: 'OpenAI key',
    content: (
      <p>Answers and document embeddings ran on each company&apos;s own OpenAI API key, stored encrypted.</p>
    ),
  },
  {
    title: 'Languages',
    content: <p>The bot replied in the language the visitor wrote in, and kept it for the rest of the chat.</p>,
  },
  {
    title: 'Personal data',
    content: (
      <p>
        Emails, phone numbers, card numbers, API keys and IP addresses in a visitor&apos;s message were masked
        before the text reached OpenAI.
      </p>
    ),
  },
];

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: `${getSiteUrl()}/`,
    siteName: 'Chat9',
    locale: 'en_US',
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
};

function LandingJsonLd() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'Chat9',
        url: `${siteUrl}/`,
        description: DESCRIPTION,
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: 'Chat9',
        description: DESCRIPTION,
        publisher: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': 'SoftwareApplication',
        name: 'Chat9',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: `${siteUrl}/`,
        description: DESCRIPTION,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

const SECTION_GAP = 'space-y-16 md:space-y-24';

export default function LandingPage() {
  return (
    <MarketingShell>
      <LandingJsonLd />
      <div className={cn(CONTAINER, SECTION_GAP, 'py-12 md:py-16')}>
        <section className="max-w-measure">
          <InlineNotice>Chat9 shut down in December 2026. Registration is closed.</InlineNotice>
          <h1 className="mt-8 text-display text-fg">A support bot that answered from your own documentation</h1>
          <p className="mt-6 text-body text-fg">
            Companies added their docs, pasted one snippet on their website, and the bot answered visitors in the
            language they wrote in. When it could not answer, it handed the conversation to a person.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href={REPOSITORY_URL} className={buttonClasses({ variant: 'primary' })}>
              View the source code
            </a>
            <Link href="/blog/how-chat9-ai-bot-works" className={standaloneLinkClasses}>
              How the bot answered questions
            </Link>
          </div>
        </section>

        <section>
          <h2 className="mb-8 text-h2 text-fg">How setup worked</h2>
          <DefinitionRows list="ol" rows={SETUP_ROWS} />
        </section>

        <section className="max-w-measure">
          <h2 className="text-h2 text-fg">When the bot could not answer, a person took over</h2>
          <p className="mt-4 text-body text-fg">
            If the bot found no confident answer in the documentation, or the visitor asked for a person, Chat9
            opened a ticket, emailed the support address and kept the chat open.
          </p>
          <p className="mt-4 text-body text-fg">
            An operator saw the visitor&apos;s whole history in Inbox and replied there, while the bot stayed
            silent. A reply the visitor had not seen after five minutes went to them by email.
          </p>
          <Link href="/docs/dashboard-features" className={cn(standaloneLinkClasses, 'mt-2')}>
            How Inbox worked
          </Link>
        </section>

        <section>
          <h2 className="mb-8 text-h2 text-fg">How it was built</h2>
          <DefinitionRows list="ul" rows={DESIGN_ROWS} />
        </section>
      </div>
    </MarketingShell>
  );
}
