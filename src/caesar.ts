export type AlphabetName = 'latin' | 'cyrillic' | 'greek' | 'unknown';

interface AlphabetSpec {
  name: AlphabetName;
  upper: string;
  lower: string;
}

const ALPHABETS: AlphabetSpec[] = [
  {
    name: 'latin',
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lower: 'abcdefghijklmnopqrstuvwxyz',
  },
  {
    name: 'cyrillic',
    upper: 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ',
    lower: 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя',
  },
  {
    name: 'greek',
    upper: 'ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ',
    lower: 'αβγδεζηθικλμνξοπρστυφχψω',
  },
];

export function detectAlphabet(text: string): AlphabetName {
  const scores = new Map<AlphabetName, number>();
  for (const spec of ALPHABETS) {
    scores.set(spec.name, 0);
  }
  for (const char of text) {
    for (const spec of ALPHABETS) {
      if (spec.upper.includes(char) || spec.lower.includes(char)) {
        scores.set(spec.name, (scores.get(spec.name) ?? 0) + 1);
        break;
      }
    }
  }
  let best: AlphabetName = 'unknown';
  let bestScore = 0;
  for (const [name, score] of scores) {
    if (score > bestScore) {
      best = name;
      bestScore = score;
    }
  }
  return best;
}

function findAlphabet(name: AlphabetName): AlphabetSpec | undefined {
  return ALPHABETS.find((spec) => spec.name === name);
}

function normalizeShift(shift: number, size: number): number {
  const remainder = shift % size;
  return remainder < 0 ? remainder + size : remainder;
}

function shiftChar(char: string, shift: number, spec: AlphabetSpec): string {
  const upperIndex = spec.upper.indexOf(char);
  if (upperIndex >= 0) {
    return spec.upper[(upperIndex + shift) % spec.upper.length];
  }
  const lowerIndex = spec.lower.indexOf(char);
  if (lowerIndex >= 0) {
    return spec.lower[(lowerIndex + shift) % spec.lower.length];
  }
  return char;
}

export function shiftText(text: string, shift: number, decode = false): string {
  const alphabet = detectAlphabet(text);
  const spec = findAlphabet(alphabet);
  if (!spec) {
    return text;
  }
  const amount = normalizeShift(decode ? -shift : shift, spec.upper.length);
  let result = '';
  for (const char of text) {
    result += shiftChar(char, amount, spec);
  }
  return result;
}

export function encodeCaesar(text: string, shift: number): string {
  return shiftText(text, shift, false);
}

export function decodeCaesar(text: string, shift: number): string {
  return shiftText(text, shift, true);
}
