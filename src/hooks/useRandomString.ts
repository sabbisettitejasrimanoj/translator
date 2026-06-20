import { useState, useCallback, useEffect } from 'react';
import { StringGeneratorOptions } from '../types';

const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()_+-=[]{}|;:,.<>?';

interface UseRandomStringReturn {
  generatedString: string;
  history: string[];
  options: StringGeneratorOptions;
  setOptions: React.Dispatch<React.SetStateAction<StringGeneratorOptions>>;
  generate: () => void;
  clearHistory: () => void;
  entropy: number;
}

export function useRandomString(initialOptions?: Partial<StringGeneratorOptions>): UseRandomStringReturn {
  const [generatedString, setGeneratedString] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [options, setOptions] = useState<StringGeneratorOptions>({
    length: 16,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSymbols: false,
    ...initialOptions,
  });

  const calculateEntropy = useCallback((): number => {
    let charsetSize = 0;
    if (options.includeUppercase) charsetSize += UPPERCASE.length;
    if (options.includeLowercase) charsetSize += LOWERCASE.length;
    if (options.includeNumbers) charsetSize += NUMBERS.length;
    if (options.includeSymbols) charsetSize += SYMBOLS.length;

    if (charsetSize === 0) return 0;
    return Math.round(options.length * Math.log2(charsetSize));
  }, [options]);

  const [entropy, setEntropy] = useState(0);

  useEffect(() => {
    setEntropy(calculateEntropy());
  }, [calculateEntropy]);

  const generate = useCallback(() => {
    let charset = '';
    if (options.includeUppercase) charset += UPPERCASE;
    if (options.includeLowercase) charset += LOWERCASE;
    if (options.includeNumbers) charset += NUMBERS;
    if (options.includeSymbols) charset += SYMBOLS;

    if (charset.length === 0) {
      setGeneratedString('');
      return;
    }

    let result = '';
    const charsetLength = charset.length;

    for (let i = 0; i < options.length; i++) {
      const randomIndex = Math.floor(Math.random() * charsetLength);
      result += charset[randomIndex];
    }

    setGeneratedString(result);
    setHistory(prev => [result, ...prev.slice(0, 9)]);
  }, [options]);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  return {
    generatedString,
    history,
    options,
    setOptions,
    generate,
    clearHistory,
    entropy,
  };
}
