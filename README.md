# caesar-shift-tool

A small Caesar shift tool with automatic alphabet detection for Latin, Cyrillic, and Greek text. It is meant for quick encoding checks, classroom demos, and test fixtures.

## Quick start

Run the CLI directly with Node 22 or newer:

```sh
node --experimental-strip-types src/cli.ts 'Attack at dawn' --shift 3
```

```text
Dwwdfn dw gdzq
```

Decode the same text by adding `--decode`:

```sh
node --experimental-strip-types src/cli.ts 'Dwwdfn dw gdzq' --shift 3 --decode
```

```text
Attack at dawn
```

## How it works

The tool scans the input and picks the alphabet with the most letters: Latin, Cyrillic, or Greek. It then shifts each letter inside that alphabet and leaves spaces, punctuation, and digits unchanged. If no supported letters are found, the input is returned as-is.

Shifts can be positive or negative. Values are normalized by the alphabet length, so a shift of 29 on Latin text is the same as a shift of 3.

## Options

| Option | Default | Meaning |
| --- | --- | --- |
| `--shift N` | `3` | Integer shift amount; negative values move backward |
| `--decode` | off | Reverse the shift instead of encoding |
| `--help` | off | Print usage and exit |

The text argument is required unless `--help` is used. Unknown options and non-integer shifts return exit code `2`.

## Examples

Encode a webhook payload label:

```sh
node --experimental-strip-types src/cli.ts 'payment.succeeded' --shift 5
```

```text
ufdrjsy.xzhhjjiji
```

Decode a short Cyrillic message:

```sh
node --experimental-strip-types src/cli.ts 'Тулезх' --shift 3 --decode
```

```text
Привет
```

## Project layout

- `src/caesar.ts` contains alphabet tables, detection, and shift helpers.
- `src/cli.ts` parses arguments and handles exit codes.
- `tests/` contains Node test runner coverage for the core and CLI.
- `package.json` defines scripts for check and test runs.

## Development and tests

Install nothing; the project uses only Node built-ins.

```sh
npm test
npm run check
```

`npm test` runs the TypeScript tests with `--experimental-strip-types`. `npm run check` syntax-checks the source files with the same flag.

## Limitations and license

Detection uses the dominant alphabet in a single input. Mixed-alphabet strings are shifted only in the winning alphabet. Final Greek sigma and other language-specific variants are preserved as unknown characters.

Released under the MIT license.
