# Sealednotes CLI

This package contains the CLI for [Sealednotes](https://sealednotes.pages.dev), an open-source project that aims to provide a simple and secure way to share e2e encrypted notes.

## Getting Started

To install the CLI, run the following command:

### Create a note

```bash
# Basic usage
sealednotes create "Hello, World!"

# Using stdin
cat file.txt | sealednotes create

# With full options
sealednotes create --deleteAfterReading --password "password" --ttl 3600 "Hello, World!"
```

### Configure the sealednotes instance to use

```bash
# By default, the CLI uses the public instance at sealednotes.pages.dev
sealednotes config set instance-url https://sealednotes.pages.dev
```

## Usage

```bash
sealednotes <command> [options]
```

### Create a note

```bash
# Basic usage
sealednotes create "Hello, World!"

# Using stdin
cat file.txt | sealednotes create --stdin
# or
cat file.txt | sealednotes create -s

# To add files as attachments
sealednotes create --file file1.txt --file file2.txt "Hello, World!"

# With full options
sealednotes create --file file1.txt --deleteAfterReading --password "password" --ttl 3600 "Hello, World!"

# Get more information about the command
sealednotes create --help
# or
sealednotes create -h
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
