<p align="center">
<picture>
    <source srcset="./.github/icon-dark.png" media="(prefers-color-scheme: light)">
    <source srcset="./.github/icon-light.png" media="(prefers-color-scheme: dark)">
    <img src="./.github/icon-dark.png" alt="Header banner">
</picture>
</p>

<h1 align="center">
  Sealednotes - Send private and secure notes
</h1>
<p align="center">
  Minimalistic web application designed for sending end-to-end encrypted notes and files.
</p>

<p align="center">
  <a href="https://sealednotes.pages.dev">Demo</a>
  <span>&nbsp;&nbsp;•&nbsp;&nbsp;</span>
  <a href="https://sealednotes-docs.pages.dev">Docs</a>
  <span>&nbsp;&nbsp;•&nbsp;&nbsp;</span>
  <a href="https://www.npmjs.com/package/@sealednotes/cli">CLI</a>
  <span>&nbsp;&nbsp;•&nbsp;&nbsp;</span>
  <a href="https://sealednotes-docs.pages.dev/self-hosting/docker">Self-hosting</a>
</p>

## Introduction

**Sealednotes** is a minimalistic web application designed for sending private and secure notes.

All notes are end-to-end encrypted, ensuring that the server and storage have zero knowledge of the content. Users can set a password, define an expiration period (TTL), and choose to have the note self-destruct after being read.

A live instance is available at [sealednotes.pages.dev](https://sealednotes.pages.dev).

[![Sealednotes](./.github/sealednotes-mockup.png)](https://sealednotes.pages.dev)

## Features

- **End-to-End Encryption**: Your notes are encrypted on the client side, using AES-GCM with a 256-bit key derived using PBKDF2.
- **File Attachments**: Share files securely with your notes.
- **Zero Knowledge**: The server does not have access to the content of the notes or files.
- **Configurable Security Options**: Set a password, expiration time, and choose self-destruction after the note is read.
- **Minimalistic UI**: Simple and intuitive user interface for quick note sharing.
- **i18n Support**: Available in multiple languages.
- **Authentication**: Optional email/password authentication to create notes.
- **Dark Mode**: A dark theme for late-night note sharing.
- **Responsive Design**: Works on all devices, from desktops to mobile phones.
- **Self-Hostable**: Run your instance of Sealednotes for private note sharing.
- **CLI**: A command-line interface for creating notes from the terminal.
- **Very low environmental impact**: the app and the docs is rated A+ on websitecarbon.com (see [here](https://www.websitecarbon.com/website/sealednotes-cc/) and [here](https://www.websitecarbon.com/website/docs-sealednotes-cc/)).

## Self host

### Try it with Docker

You can quickly run the application using Docker.

```bash
docker run -d --name sealednotes --restart unless-stopped -p 8787:8787 shouvikdasprojects/sealednotes
```

Docker images support AMD64 (`linux/amd64`) and ARM64 (`linux/arm64`). **v1.16.1 is the last release supporting ARMv7 (`linux/arm/v7`)**. See [supported architectures](https://sealednotes-docs.pages.dev/self-hosting/docker#supported-architectures) for details.

### To go further

Please refer to the [self-hosting documentation](https://sealednotes-docs.pages.dev/self-hosting/docker) for more information on how to configure and run the application.
For example:

- [Setup persistent storage](https://sealednotes-docs.pages.dev/self-hosting/docker#docker-with-volume-persistence)
- [Use rootless image](https://sealednotes-docs.pages.dev/self-hosting/docker#rootless-and-non-rootless-docker-images)
- [Use Docker Compose](https://sealednotes-docs.pages.dev/self-hosting/docker-compose)

### Configuration

You can refer to the [configuration documentation](https://sealednotes-docs.pages.dev/self-hosting/configuration) for more information on how to configure the application.

## How It Works

1. **Note Creation**: A user creates a note with some content and optionally sets a password.
2. **Key Generation**: A **base key** is generated on the client side to ensure encryption, even if no password is set.
3. **Master Key Derivation**: A **master key** is derived from the base key and the optional password using **PBKDF2 with SHA-256**.
4. **Note Encryption**: The note is encrypted using the master key with **AES-GCM** encryption.
5. **Sending to Server**: The encrypted note is sent to the server along with some metadata (ttl, is the note password-protected, should it self-destruct after reading).
6. **Storage and ID Assignment**: The server stores the encrypted note and provides an **ID** for it.
7. **Link Generation**: A **link** is generated that includes the note ID and the base key (included as a URL hash fragment to maximize security since hashes are not sent to the server).
8. **Link Sharing**: The link is shared with the intended recipient.
9. **Note Retrieval**: The recipient opens the link, and the app fetches the encrypted note and metadata from the server using the note ID.
10. **Key Extraction**: The base key is extracted from the URL hash fragment.
11. **Password Prompt (If Applicable)**: If the note is password-protected, the recipient is prompted to enter the password.
12. **Master Key Derivation**: The master key is derived from the base key and the entered password using **PBKDF2 with SHA-256**.
13. **Note Decryption**: The note is decrypted using the master key with **AES-GCM** and can now be read by the recipient.

This ensures that the note remains securely encrypted during transmission and storage, with decryption only possible by those with the correct link and (if applicable) password.

## CLI

The Sealednotes CLI allows you to create notes from the terminal. You can install it globally using npm, yarn, or pnpm.

### Installation

```bash
# with npm
npm install -g @sealednotes/cli

# with yarn
yarn global add @sealednotes/cli

# with pnpm
pnpm add -g @sealednotes/cli
```

### Create a note

```bash
# Basic usage
sealednotes create "Hello, World!"

# Using stdin
cat file.txt | sealednotes create

# With full options
sealednotes create --deleteAfterReading --password "password" --ttl 3600 "Hello, World!"
```

### View a note

```bash
# The password will be prompted if the note is password-protected
sealednotes view <note-url>

# Or you can provide the password directly
sealednotes view --password "password" <note-url>
```

### Configure the sealednotes instance to use

```bash
# By default, the CLI uses the public instance at sealednotes.pages.dev
sealednotes config set instance-url https://sealednotes.pages.dev
```

## Project Structure

This project is organized as a monorepo using `pnpm` workspaces. The structure is as follows:

- **[packages/app-client](./packages/app-client/)**: Frontend application built with SolidJS.
- **[packages/app-server](./packages/app-server/)**: Backend application using HonoJS.
- **[packages/deploy-cloudflare](./packages/deploy-cloudflare/)**: Cloudflare Pages build scripts and configuration.
- **[packages/lib](./packages/lib/)**: Core functionalities of Sealednotes.
- **[packages/cli](./packages/cli/)**: Command-line interface for Sealednotes.

## Contributing

Contributions are welcome! Please refer to the [`CONTRIBUTING.md`](./CONTRIBUTING.md) file for guidelines on how to get started, report issues, and submit pull requests.
You can find easy-to-pick-up tasks with the [`good first issue` label](https://github.com/Shouvikdasprojects/sealednotes/issues?q=sort%3Aupdated-desc+is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22).

### Stack

Sealednotes would not have been possible without the following open-source projects:

- **Frontend**
  - **[SolidJS](https://www.solidjs.com)**: A declarative JavaScript library for building user interfaces.
  - **[Shadcn Solid](https://shadcn-solid.com/)**: UI components library for SolidJS based on Shadcn designs.
  - **[UnoCSS](https://unocss.dev/)**: An instant on-demand atomic CSS engine.
  - **[Tabler Icons](https://tablericons.com/)**: A set of open-source icons.
  - And other dependencies listed in the **[client package.json](./packages/app-client/package.json)**
- **Backend**
  - **[HonoJS](https://hono.dev/)**: A small, fast, and lightweight web framework for building APIs.
  - **[Unstorage](https://unstorage.unjs.io/)**: An unified key-value storage API.
  - **[Zod](https://github.com/colinhacks/zod)**: A TypeScript-first schema declaration and validation library.
  - And other dependencies listed in the **[server package.json](./packages/app-server/package.json)**

### Hosting

The [live instance](https://sealednotes.pages.dev) of Sealednotes is hosted on [Cloudflare Pages](https://pages.cloudflare.com/) using [Cloudflare KV](https://developers.cloudflare.com/kv/) for storage.

### Inspiration

- **[PrivateBin](https://github.com/PrivateBin/PrivateBin)**: A minimalist, open-source online pastebin where the server has zero knowledge of pasted data.
- **[Bitwarden Send](https://bitwarden.com/products/send/)**: A secure and ephemeral way to share sensitive information.
- The **[shadcn playground example](https://ui.shadcn.com/examples/playground)** for the ui

## Contact Information

Please use the issue tracker on GitHub for any questions or feedback.
