# CLI Guide

The Sealednotes Command-Line Interface (CLI) allows you to create and view encrypted notes directly from your terminal.

::: info Package Publishing Status
`@sealednotes/cli` is not yet published to npm. For now, you can run it directly from source using the steps below.
:::

## Running from Source

1. Clone the repository and install dependencies:

```bash
git clone https://github.com/Shouvikdasprojects/sealednotes.git
cd sealednotes
pnpm install
```

2. Run CLI commands using `pnpm`:

```bash
pnpm --filter @sealednotes/cli dev --help
```

## Creating a Note

### Basic Usage

```bash
pnpm --filter @sealednotes/cli dev create "Hello, World!"
```

This command prints a shareable encrypted note URL.

### Using stdin

```bash
cat file.txt | pnpm --filter @sealednotes/cli dev create --stdin
# or
cat file.txt | pnpm --filter @sealednotes/cli dev create -s
```

### Adding Attachments

```bash
pnpm --filter @sealednotes/cli dev create --file file1.txt --file file2.txt "Hello, World!"
```

### With Full Options

```bash
pnpm --filter @sealednotes/cli dev create --deleteAfterReading --password "mypassword" --ttl 3600 "This is a secure message."
```

### Options Summary

- `--deleteAfterReading`: Enable self-destruction after the note is read.
- `--password <password>`: Protect the note with a password.
- `--ttl <seconds>`: Set the time-to-live (TTL) for the note in seconds.

## Viewing a Note

```bash
pnpm --filter @sealednotes/cli dev view <note-url>
```

If the note is password-protected, the CLI prompts you for the password. You can also pass `--password "mypassword"` directly.

## Configuring the Sealednotes Instance

By default, the CLI targets [sealednotes.pages.dev](https://sealednotes.pages.dev). To use a self-hosted instance:

```bash
pnpm --filter @sealednotes/cli dev config set instance-url https://your-sealednotes-instance.com
```

## Need Help or Found a Bug?

Contact us at [sealednotesfunction@gmail.com](mailto:sealednotesfunction@gmail.com?subject=Sealednotes%20CLI%20Bug%20Report).
