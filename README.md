<p align="center">
  <picture>
    <source srcset="./.github/icon-dark.png" media="(prefers-color-scheme: light)">
    <source srcset="./.github/icon-light.png" media="(prefers-color-scheme: dark)">
    <img src="./.github/icon-dark.png" alt="Sealednotes logo" width="80" height="80">
  </picture>
</p>

<h1 align="center">Sealednotes</h1>
<p align="center">
  <strong>Send private, zero-knowledge, end-to-end encrypted notes & files.</strong>
</p>

<p align="center">
  <a href="https://sealednotes.pages.dev">Live App</a>
  <span>&nbsp;&nbsp;•&nbsp;&nbsp;</span>
  <a href="https://sealednotes-docs.pages.dev">Documentation</a>
  <span>&nbsp;&nbsp;•&nbsp;&nbsp;</span>
  <a href="mailto:sealednotesfunction@gmail.com?subject=Sealednotes%20Bug%20Report">Report a Bug</a>
</p>

<p align="center">
  <a href="https://sealednotes.pages.dev">
    <img src="./.github/sealednotes-mockup.png" alt="Sealednotes — Send private and secure notes">
  </a>
</p>

---

## What is Sealednotes?

**Sealednotes** is a minimalist web app for sharing sensitive information — passwords, API keys, private messages, and confidential files — safely over a single link.

Everything is encrypted **inside your browser before it leaves your device**. The server only stores unreadable ciphertext and never sees your note, your password, or your decryption key.

---

## Key Features

- **End-to-End Encryption (AES-256-GCM):** Keys are derived locally using **PBKDF2 (SHA-256)** in your browser.
- **Zero-Knowledge Architecture:** The decryption key lives only in the URL hash fragment (`#...`), which browsers never send to the server.
- **File Attachments:** Attach one or multiple confidential files (download individually or all together as a ZIP).
- **Optional Password Protection:** Add an extra password layer (or generate a random one with a click).
- **Auto-Expiring Notes:** Choose **1 hour**, **1 day**, **1 week**, or **1 month**.
- **Delete After Reading:** Automatically destroy a note the moment it is opened.
- **Instant QR Code Sharing:** Generate, scan, copy, or download (PNG/SVG) a QR code right in your browser — no third-party QR services.
- **Dark & Light Mode + 16+ Languages:** Clean, responsive interface for desktop and mobile.

---

## How to Use Sealednotes

### Sending a Note

1. Open **[sealednotes.pages.dev](https://sealednotes.pages.dev)**.
2. Type your secret note and/or click **Attach files** to add files.
3. Choose your security settings:
   - **Note password** *(optional)* — require a password in addition to the link.
   - **Expiration delay** — pick `1 hour`, `1 day`, `1 week`, or `1 month`.
   - **Delete after reading** — enable to make the note self-destruct after one view.
4. Click **Create note**.
5. Share the generated link (or scan/export the **QR code**).

### Opening a Note

1. Open the link you received in your browser.
2. If **Delete after reading** is enabled, you will see a warning first — the note is **not** deleted until you click **"I understand, show me the note"**.
3. If the note is password-protected, enter the password to unlock it.
4. Your browser decrypts the note and files locally so only you can read them.

---

## How Messages Are Deleted

Sealednotes guarantees expired and read-once notes are actually removed from storage:

1. **Delete After Reading (Self-Destruct):**
   - As soon as the recipient confirms and fetches the note, the server immediately deletes the note and its metadata from storage (`Cloudflare KV`).
   - Refreshing or revisiting the link afterwards returns **Note not found**.
2. **Expiration Time (TTL):**
   - Every note stores a native expiration TTL (`expirationTtl`) in Cloudflare KV, so Cloudflare automatically deletes the note when the timer runs out — **even if nobody ever opens the link**.
   - As an extra safeguard, any attempt to open an expired note triggers an immediate delete before returning **Note not found**.
3. **Permanent Removal:**
   - Notes do **not** remain stored behind a 404 page; once deleted or expired, the encrypted payload is purged from the database.

---

## Report a Bug or Contact

Facing an issue, bug, or have a suggestion? Send an email directly to:

- **Bug Reports & Support:** [sealednotesfunction@gmail.com](mailto:sealednotesfunction@gmail.com?subject=Sealednotes%20Bug%20Report)

---

## Author

**Shouvik Das**

- **Portfolio:** [shouvikdasportfolio.vercel.app](https://shouvikdasportfolio.vercel.app/)
- **Email:** [shouvikdaswork@gmail.com](mailto:shouvikdaswork@gmail.com)
- **GitHub:** [@Shouvikdasprojects](https://github.com/Shouvikdasprojects)

---

## License

This project is dual-licensed under either of the following, at your option:

- **[MIT License](./LICENSE-MIT)**
- **[Apache License, Version 2.0](./LICENSE-APACHE)**

Copyright © 2026 Shouvik Das.
