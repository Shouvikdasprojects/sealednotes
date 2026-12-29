### Sealednotes lib

This package contains the core functionalities of [Sealednotes](https://sealednotes.pages.dev/), an open-source project that aims to provide a simple and secure way to share e2e encrypted notes.

## Installation

```bash
# with npm
npm install @sealednotes/lib

# with yarn
yarn add @sealednotes/lib

# with pnpm
pnpm add @sealednotes/lib
```

## Usage

```javascript
import { createNote } from '@sealednotes/lib';

const { noteUrl } = await createNote({
  content: 'Hello, World!',
  password: 'password',
  ttlInSeconds: 3600,
  deleteAfterReading: true,
});

console.log(noteUrl);
```
