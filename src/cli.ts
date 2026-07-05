import { pathToFileURL } from 'node:url';
import { decodeCaesar, encodeCaesar } from './caesar.ts';

export interface CliOptions {
  text: string;
  shift: number;
  decode: boolean;
  help: boolean;
}

const HELP = `Usage: caesar <text> [--shift N] [--decode]

Options:
  --shift N   Integer shift amount, default 3
  --decode    Reverse the shift
  --help      Show this message`;

export function parseArgs(argv: string[]): CliOptions {
  let text: string | undefined;
  let shift = 3;
  let decode = false;
  let help = false;
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--help' || arg === '-h') {
      help = true;
      continue;
    }
    if (arg === '--decode') {
      decode = true;
      continue;
    }
    if (arg === '--shift' || arg.startsWith('--shift=')) {
      const raw = arg === '--shift' ? argv[index + 1] : arg.slice('--shift='.length);
      if (raw === undefined) {
        throw new Error('--shift needs a value');
      }
      if (arg === '--shift') {
        index += 1;
      }
      const value = Number(raw);
      if (!Number.isInteger(value)) {
        throw new Error('--shift must be an integer');
      }
      shift = value;
      continue;
    }
    if (arg.startsWith('-')) {
      throw new Error(`unknown option: ${arg}`);
    }
    if (text === undefined) {
      text = arg;
    } else {
      throw new Error('only one text argument is supported');
    }
  }
  return { text: text ?? '', shift, decode, help };
}

export function run(argv: string[], write: (line: string) => void = console.log): number {
  try {
    const options = parseArgs(argv);
    if (options.help) {
      write(HELP);
      return 0;
    }
    if (!options.text) {
      write('error: missing text');
      return 2;
    }
    const output = options.decode
      ? decodeCaesar(options.text, options.shift)
      : encodeCaesar(options.text, options.shift);
    write(output);
    return 0;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    write(`error: ${message}`);
    return 2;
  }
}

const entry = process.argv[1];
if (entry && import.meta.url === pathToFileURL(entry).href) {
  process.exitCode = run(process.argv.slice(2));
}
