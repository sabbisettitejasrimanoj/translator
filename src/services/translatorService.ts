import { Language, TranslationResult } from '../types';

const LANGUAGES: Language[] = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'it', name: 'Italian' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'ru', name: 'Russian' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },
  { code: 'zh', name: 'Chinese' },
  { code: 'ar', name: 'Arabic' },
  { code: 'hi', name: 'Hindi' },
  { code: 'nl', name: 'Dutch' },
  { code: 'pl', name: 'Polish' },
  { code: 'tr', name: 'Turkish' },
  { code: 'sv', name: 'Swedish' },
  { code: 'no', name: 'Norwegian' },
  { code: 'fi', name: 'Finnish' },
  { code: 'te', name: 'Telugu' },
  { code: 'ta', name: 'Tamil' },
  { code: 'bn', name: 'Bengali' },
  { code: 'ur', name: 'Urdu' },
  { code: 'vi', name: 'Vietnamese' }, 
];

export function getLanguages(): Language[] {
  return LANGUAGES;
}

export async function translateText(
  text: string,
  sourceLang: string,
  targetLang: string
): Promise<TranslationResult> {
  if (!text.trim()) {
    throw new Error('Please enter text to translate');
  }

  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      text
    )}&langpair=${sourceLang}|${targetLang}`;
    const response = await fetch(url);

    if (!response.ok) {
      return simulateTranslation(text, sourceLang, targetLang);
    }

    const data = await response.json();
    const translatedText =
      data?.responseData?.translatedText ||
      data?.matches?.[0]?.translation ||
      text;

    return {
      translatedText,
      sourceLanguage: sourceLang,
      targetLanguage: targetLang,
    };
  } catch {
    return simulateTranslation(text, sourceLang, targetLang);
  }
}

export function simulateTranslation(
  text: string,
  sourceLang: string,
  targetLang: string
): Promise<TranslationResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const sourceLanguage = LANGUAGES.find(l => l.code === sourceLang)?.name || sourceLang;
      const targetLanguage = LANGUAGES.find(l => l.code === targetLang)?.name || targetLang;

      resolve({
        translatedText: `[${targetLanguage}] ${text}`,
        sourceLanguage,
        targetLanguage,
      });
    }, 800);
  });
}
