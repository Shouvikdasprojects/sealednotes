import { cn } from '@/modules/shared/style/cn';
import { Button } from '@/modules/ui/components/button';
import { Card, CardContent } from '@/modules/ui/components/card';
import { A, useParams } from '@solidjs/router';
import { type Component, Match, Show, Switch } from 'solid-js';

type DocSection = 'overview' | 'security' | 'deletion' | 'cli' | 'faq';

const sections: { id: DocSection; label: string; icon: string; path: string }[] = [
  { id: 'overview', label: 'Getting Started', icon: 'i-tabler-book-2', path: '/docs' },
  { id: 'security', label: 'Security & Encryption', icon: 'i-tabler-shield-lock', path: '/docs/security' },
  { id: 'deletion', label: 'Auto-Deletion & Storage', icon: 'i-tabler-flame', path: '/docs/deletion' },
  { id: 'cli', label: 'CLI Guide', icon: 'i-tabler-terminal-2', path: '/docs/cli' },
  { id: 'faq', label: 'FAQ & Contact', icon: 'i-tabler-help-circle', path: '/docs/faq' },
];

function CodeBlock(props: { code: string; label?: string }) {
  return (
    <div class="rounded-lg border border-border/80 bg-zinc-950 text-zinc-100 overflow-hidden my-3">
      <Show when={props.label}>
        <div class="px-3.5 py-1.5 text-[11px] font-mono text-zinc-400 border-b border-zinc-800 bg-zinc-900/70">
          {props.label}
        </div>
      </Show>
      <pre class="p-3.5 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed">
        <code>{props.code}</code>
      </pre>
    </div>
  );
}

const OverviewSection: Component = () => (
  <div class="space-y-6">
    <div>
      <span class="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 mb-3">
        <span class="i-tabler-sparkles text-xs"></span>
        Documentation
      </span>
      <h1 class="text-2xl sm:text-3xl font-semibold tracking-tight">Getting Started with Sealednotes</h1>
      <p class="text-muted-foreground mt-2 text-sm sm:text-base leading-relaxed">
        Sealednotes is a free, minimalist web application for sharing confidential notes and files with true zero-knowledge, end-to-end encryption. Everything is encrypted inside your browser before it ever touches the network.
      </p>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Card class="sealed-surface border-border/80 rounded-xl p-5">
        <div class="size-9 rounded-lg border border-border/80 bg-muted/40 flex items-center justify-center mb-3">
          <span class="i-tabler-send text-lg text-emerald-600 dark:text-emerald-400"></span>
        </div>
        <h2 class="font-semibold text-base mb-2">Sending a Note</h2>
        <ol class="text-sm text-muted-foreground space-y-1.5 list-decimal list-inside leading-relaxed">
          <li>Open the home page and type your secret message.</li>
          <li>Optionally attach one or multiple files.</li>
          <li>Set a custom or generated password if desired.</li>
          <li>Choose an expiration delay (1h, 1d, 1w, or 1m).</li>
          <li>
            Toggle
            <strong class="text-foreground">Delete after reading</strong>
            {' '}
            for one-time viewing.
          </li>
          <li>
            Click
            <strong class="text-foreground">Create note</strong>
            {' '}
            and share the generated link or QR code.
          </li>
        </ol>
      </Card>

      <Card class="sealed-surface border-border/80 rounded-xl p-5">
        <div class="size-9 rounded-lg border border-border/80 bg-muted/40 flex items-center justify-center mb-3">
          <span class="i-tabler-lock-open text-lg text-emerald-600 dark:text-emerald-400"></span>
        </div>
        <h2 class="font-semibold text-base mb-2">Opening a Note</h2>
        <ol class="text-sm text-muted-foreground space-y-1.5 list-decimal list-inside leading-relaxed">
          <li>Open the shared URL in any modern browser.</li>
          <li>If self-destruct is enabled, confirm the warning prompt before revealing.</li>
          <li>
            The note is NOT deleted until you click
            <strong class="text-foreground">I understand, show me the note</strong>
            .
          </li>
          <li>Enter the password if the sender enabled password protection.</li>
          <li>Your browser decrypts the text and attached files locally.</li>
        </ol>
      </Card>
    </div>

    <Card class="sealed-surface border-border/80 rounded-xl p-5">
      <h2 class="font-semibold text-base mb-2 flex items-center gap-2">
        <span class="i-tabler-qrcode text-emerald-600 dark:text-emerald-400"></span>
        QR Code & File Attachments
      </h2>
      <p class="text-sm text-muted-foreground leading-relaxed">
        After creating a note, a scannable QR code is generated entirely in your browser (using no third-party services, so your encryption key is never leaked). You can download the QR code as a
        {' '}
        <strong class="text-foreground">PNG</strong>
        {' '}
        or
        {' '}
        <strong class="text-foreground">SVG</strong>
        , or copy the SVG markup. Recipients with multiple attached files can download them individually or together as a single
        {' '}
        <code class="px-1.5 py-0.5 rounded bg-muted text-xs font-mono">note-files.zip</code>
        {' '}
        archive.
      </p>
    </Card>
  </div>
);

const SecuritySection: Component = () => (
  <div class="space-y-6">
    <div>
      <span class="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 mb-3">
        <span class="i-tabler-shield-lock text-xs"></span>
        Cryptography
      </span>
      <h1 class="text-2xl sm:text-3xl font-semibold tracking-tight">Security & Encryption</h1>
      <p class="text-muted-foreground mt-2 text-sm sm:text-base leading-relaxed">
        Sealednotes follows a strict zero-knowledge model. Neither the server nor the storage provider (Cloudflare KV) can decrypt your notes or files.
      </p>
    </div>

    <Card class="sealed-surface border-border/80 rounded-xl p-5 space-y-4">
      <h2 class="font-semibold text-base">Client-Side Encryption Pipeline</h2>
      <ol class="text-sm text-muted-foreground space-y-2.5 list-decimal list-inside leading-relaxed">
        <li>
          <strong class="text-foreground">Base Key Generation:</strong>
          {' '}
          A random 32-byte key is generated in your browser via
          <code class="px-1.5 py-0.5 rounded bg-muted text-xs font-mono">crypto.getRandomValues</code>
          .
        </li>
        <li>
          <strong class="text-foreground">Key Derivation:</strong>
          {' '}
          The base key and optional UTF-8 password are combined and passed through
          <strong class="text-foreground">PBKDF2 (SHA-256, 100,000 iterations)</strong>
          {' '}
          to derive a 256-bit AES-GCM master key.
        </li>
        <li>
          <strong class="text-foreground">Serialization:</strong>
          {' '}
          Note text and attached files are packed into a compact binary
          <code class="px-1.5 py-0.5 rounded bg-muted text-xs font-mono">cbor-array</code>
          {' '}
          buffer.
        </li>
        <li>
          <strong class="text-foreground">Authenticated Encryption:</strong>
          {' '}
          The buffer is encrypted using
          <strong class="text-foreground">AES-256-GCM</strong>
          {' '}
          with a fresh random 12-byte IV, producing
          <code class="px-1.5 py-0.5 rounded bg-muted text-xs font-mono">base64url(iv):base64url(ciphertext)</code>
          .
        </li>
        <li>
          <strong class="text-foreground">Zero-Knowledge Upload:</strong>
          {' '}
          Only the encrypted string and minimal lifecycle metadata (expiration delay and delete-after-reading flag) are sent to the server.
        </li>
      </ol>
    </Card>

    <Card class="sealed-surface border-border/80 rounded-xl p-5 space-y-3">
      <h2 class="font-semibold text-base">How URL Hash Fragments Protect Your Key</h2>
      <p class="text-sm text-muted-foreground leading-relaxed">
        Web browsers
        {' '}
        <strong class="text-foreground">never</strong>
        {' '}
        send anything after the
        {' '}
        <code class="px-1.5 py-0.5 rounded bg-muted text-xs font-mono">#</code>
        {' '}
        symbol to the server. Sealednotes stores the decryption key and display flags strictly inside this hash fragment:
      </p>
      <CodeBlock
        label="Shareable URL formats"
        code={`Standard note:            https://sealednotes.pages.dev/<noteId>#<encryptionKey>
Password protected:       https://sealednotes.pages.dev/<noteId>#pw:<encryptionKey>
Delete after reading:     https://sealednotes.pages.dev/<noteId>#dar:<encryptionKey>
Password + self-destruct: https://sealednotes.pages.dev/<noteId>#pw:dar:<encryptionKey>`}
      />
    </Card>
  </div>
);

const DeletionSection: Component = () => (
  <div class="space-y-6">
    <div>
      <span class="inline-flex items-center gap-1.5 rounded-full border border-warning/40 bg-warning/10 px-2.5 py-0.5 text-[11px] font-medium text-warning mb-3">
        <span class="i-tabler-flame text-xs"></span>
        Data Lifecycle
      </span>
      <h1 class="text-2xl sm:text-3xl font-semibold tracking-tight">Auto-Deletion & Storage</h1>
      <p class="text-muted-foreground mt-2 text-sm sm:text-base leading-relaxed">
        Sealednotes does not hide expired notes behind a 404 page while keeping them stored. Notes are genuinely purged from storage when they expire or after being read.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-4">
      <Card class="sealed-surface border-border/80 rounded-xl p-5 space-y-2">
        <h2 class="font-semibold text-base flex items-center gap-2">
          <span class="i-tabler-eye-off text-warning"></span>
          1. Delete After Reading (Self-Destruct)
        </h2>
        <p class="text-sm text-muted-foreground leading-relaxed">
          When a recipient clicks
          {' '}
          <strong class="text-foreground">I understand, show me the note</strong>
          , the server fetches the encrypted payload and immediately removes the key and its metadata from Cloudflare KV using
          {' '}
          <code class="px-1.5 py-0.5 rounded bg-muted text-xs font-mono">removeItem(noteId, &#123; removeMeta: true &#125;)</code>
          . Any subsequent visit or refresh returns
          {' '}
          <strong class="text-foreground">Note not found</strong>
          .
        </p>
      </Card>

      <Card class="sealed-surface border-border/80 rounded-xl p-5 space-y-2">
        <h2 class="font-semibold text-base flex items-center gap-2">
          <span class="i-tabler-clock text-emerald-600 dark:text-emerald-400"></span>
          2. Automatic Expiration (TTL)
        </h2>
        <p class="text-sm text-muted-foreground leading-relaxed">
          Every note created in the web UI requires an expiration window:
          {' '}
          <strong class="text-foreground">1 hour</strong>
          ,
          {' '}
          <strong class="text-foreground">1 day</strong>
          ,
          {' '}
          <strong class="text-foreground">1 week</strong>
          , or
          {' '}
          <strong class="text-foreground">1 month</strong>
          {' '}
          (API range: 10 minutes to 30 days). The server writes notes to Cloudflare KV with the native
          {' '}
          <code class="px-1.5 py-0.5 rounded bg-muted text-xs font-mono">expirationTtl</code>
          {' '}
          option, so Cloudflare automatically deletes the record once the timer expires — even if nobody ever opens the link.
        </p>
      </Card>

      <Card class="sealed-surface border-border/80 rounded-xl p-5 space-y-2">
        <h2 class="font-semibold text-base flex items-center gap-2">
          <span class="i-tabler-shield-check text-emerald-600 dark:text-emerald-400"></span>
          3. Read-Time Expiry Safeguard
        </h2>
        <p class="text-sm text-muted-foreground leading-relaxed">
          Before serving any note, the server checks its expiration timestamp. If a note has expired, the server deletes it immediately and returns
          {' '}
          <code class="px-1.5 py-0.5 rounded bg-muted text-xs font-mono">404 Note not found</code>
          . Because Cloudflare KV is globally distributed, edge cache eviction in distant regions can rarely take a few seconds after deletion, though the underlying record is removed immediately.
        </p>
      </Card>
    </div>
  </div>
);

const CliSection: Component = () => (
  <div class="space-y-6">
    <div>
      <span class="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground mb-3">
        <span class="i-tabler-terminal-2 text-xs"></span>
        Command Line
      </span>
      <h1 class="text-2xl sm:text-3xl font-semibold tracking-tight">Sealednotes CLI Guide</h1>
      <p class="text-muted-foreground mt-2 text-sm sm:text-base leading-relaxed">
        Create and view end-to-end encrypted notes directly from your terminal using the same zero-knowledge encryption pipeline as the web app.
      </p>
    </div>

    <div class="rounded-lg border border-border/80 bg-muted/30 p-3.5 text-xs sm:text-sm text-muted-foreground">
      <strong class="text-foreground">Note:</strong>
      {' '}
      The
      <code class="px-1.5 py-0.5 rounded bg-muted font-mono text-xs">@sealednotes/cli</code>
      {' '}
      package is not yet published to npm. Run it directly from source using the steps below.
    </div>

    <Card class="sealed-surface border-border/80 rounded-xl p-5 space-y-2">
      <h2 class="font-semibold text-base">1. Setup from Source</h2>
      <CodeBlock
        label="Terminal"
        code={`git clone https://github.com/Shouvikdasprojects/sealednotes.git
cd sealednotes
pnpm install`}
      />
    </Card>

    <Card class="sealed-surface border-border/80 rounded-xl p-5 space-y-3">
      <h2 class="font-semibold text-base">2. Create a Note</h2>
      <CodeBlock
        label="Basic note"
        code="pnpm --filter @sealednotes/cli dev create &quot;Hello, World!&quot;"
      />
      <CodeBlock
        label="From stdin or with file attachments"
        code={`cat secret.txt | pnpm --filter @sealednotes/cli dev create --stdin
pnpm --filter @sealednotes/cli dev create --file doc.pdf "Confidential file"`}
      />
      <CodeBlock
        label="Full security options"
        code={`pnpm --filter @sealednotes/cli dev create --deleteAfterReading --password "strongpass" --ttl 3600 "Secret message"`}
      />
      <ul class="text-xs sm:text-sm text-muted-foreground space-y-1 pt-1">
        <li>
          <code class="font-mono text-foreground">--deleteAfterReading</code>
          {' '}
          — self-destruct after one view
        </li>
        <li>
          <code class="font-mono text-foreground">--password &lt;password&gt;</code>
          {' '}
          — add password protection
        </li>
        <li>
          <code class="font-mono text-foreground">--ttl &lt;seconds&gt;</code>
          {' '}
          — expiration duration (600 to 2592000 seconds)
        </li>
      </ul>
    </Card>

    <Card class="sealed-surface border-border/80 rounded-xl p-5 space-y-3">
      <h2 class="font-semibold text-base">3. View a Note & Configure Instance</h2>
      <CodeBlock
        label="View & configure"
        code={`# View a note (prompts for password if protected)
pnpm --filter @sealednotes/cli dev view <note-url>

# Point CLI to a custom self-hosted instance
pnpm --filter @sealednotes/cli dev config set instance-url https://sealednotes.pages.dev`}
      />
    </Card>
  </div>
);

const FaqSection: Component = () => (
  <div class="space-y-6">
    <div>
      <span class="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 mb-3">
        <span class="i-tabler-help-circle text-xs"></span>
        Help & Legal
      </span>
      <h1 class="text-2xl sm:text-3xl font-semibold tracking-tight">FAQ & Contact</h1>
      <p class="text-muted-foreground mt-2 text-sm sm:text-base leading-relaxed">
        Common questions, bug reporting contact, and licensing details for Sealednotes.
      </p>
    </div>

    <div class="space-y-3">
      <Card class="sealed-surface border-border/80 rounded-xl p-5">
        <h2 class="font-semibold text-sm sm:text-base">Can Sealednotes read my messages?</h2>
        <p class="text-sm text-muted-foreground mt-1.5 leading-relaxed">
          No. Encryption and decryption happen exclusively in your browser. The decryption key stays in the URL hash fragment (
          <code class="font-mono text-xs">#...</code>
          ), which is never sent to the server.
        </p>
      </Card>

      <Card class="sealed-surface border-border/80 rounded-xl p-5">
        <h2 class="font-semibold text-sm sm:text-base">What happens if I lose the link or password?</h2>
        <p class="text-sm text-muted-foreground mt-1.5 leading-relaxed">
          It cannot be recovered. Because Sealednotes has zero knowledge of your encryption key or password, there is no recovery mechanism by design.
        </p>
      </Card>

      <Card class="sealed-surface border-border/80 rounded-xl p-5">
        <h2 class="font-semibold text-sm sm:text-base">Are deleted notes still stored anywhere?</h2>
        <p class="text-sm text-muted-foreground mt-1.5 leading-relaxed">
          No. Read-once notes are deleted immediately upon reveal, and expiring notes use Cloudflare KV native
          {' '}
          <code class="font-mono text-xs">expirationTtl</code>
          {' '}
          for automatic removal.
        </p>
      </Card>

      <Card class="sealed-surface border-border/80 rounded-xl p-5">
        <h2 class="font-semibold text-sm sm:text-base">License</h2>
        <p class="text-sm text-muted-foreground mt-1.5 leading-relaxed">
          Sealednotes is dual-licensed under your choice of the
          {' '}
          <strong class="text-foreground">MIT License</strong>
          {' '}
          or the
          {' '}
          <strong class="text-foreground">Apache License, Version 2.0</strong>
          . Copyright © 2026 Shouvik Das.
        </p>
      </Card>

      <Card class="sealed-surface border-emerald-500/30 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 class="font-semibold text-base">Found a bug or need help?</h2>
          <p class="text-sm text-muted-foreground mt-1">
            Email us directly at
            {' '}
            <strong class="text-foreground">sealednotesfunction@gmail.com</strong>
          </p>
        </div>
        <Button as="a" href="mailto:sealednotesfunction@gmail.com?subject=Sealednotes%20Bug%20Report" class="rounded-lg flex-shrink-0">
          <span class="i-tabler-mail mr-2 text-base"></span>
          Send Email
        </Button>
      </Card>
    </div>
  </div>
);

export const DocsPage: Component = () => {
  const params = useParams<{ section?: string }>();
  const activeSection = (): DocSection => {
    const raw = params.section;
    if (raw === 'security' || raw === 'deletion' || raw === 'cli' || raw === 'faq') {
      return raw;
    }
    return 'overview';
  };

  return (
    <div class="mx-auto max-w-1200px px-4 sm:px-6 pt-6 sm:pt-8">
      <div class="flex flex-col lg:flex-row gap-6 items-start">
        <aside class="w-full lg:w-260px flex-shrink-0 lg:sticky lg:top-20">
          <Card class="sealed-surface border-border/80 rounded-xl p-2">
            <nav class="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible" aria-label="Documentation navigation">
              {sections.map(item => (
                <A
                  href={item.path}
                  class={cn(
                    'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors',
                    activeSection() === item.id
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/60',
                  )}
                >
                  <span class={cn(item.icon, 'text-base flex-shrink-0')}></span>
                  <span>{item.label}</span>
                </A>
              ))}
            </nav>
          </Card>

          <div class="hidden lg:block mt-4 px-2">
            <Button as={A} href="/" variant="secondary" class="w-full rounded-lg">
              <span class="i-tabler-arrow-left mr-2 text-base"></span>
              Back to app
            </Button>
          </div>
        </aside>

        <article class="flex-1 min-w-0 w-full">
          <Card class="sealed-surface border-border/80 rounded-xl shadow-sm p-5 sm:p-8">
            <CardContent class="p-0">
              <Switch>
                <Match when={activeSection() === 'overview'}>
                  <OverviewSection />
                </Match>
                <Match when={activeSection() === 'security'}>
                  <SecuritySection />
                </Match>
                <Match when={activeSection() === 'deletion'}>
                  <DeletionSection />
                </Match>
                <Match when={activeSection() === 'cli'}>
                  <CliSection />
                </Match>
                <Match when={activeSection() === 'faq'}>
                  <FaqSection />
                </Match>
              </Switch>
            </CardContent>
          </Card>
        </article>
      </div>
    </div>
  );
};
