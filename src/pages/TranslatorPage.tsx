import { useState, useCallback } from 'react';
import { ArrowLeftRight, Copy, Check, Loader2, Languages } from 'lucide-react';
import { Card, CardHeader, CardBody, Button, Textarea, Select } from '../components/ui';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';
import { getLanguages, translateText } from '../services/translatorService';
import type { Language } from '../types';

export default function TranslatorPage() {
  const languages = getLanguages();
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('es');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { copy, isCopied } = useCopyToClipboard();

  const handleTranslate = useCallback(async () => {
    if (!sourceText.trim()) {
      setError('Please enter text to translate');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const result = await translateText(sourceText, sourceLang, targetLang);
      setTranslatedText(result.translatedText);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Translation failed');
    } finally {
      setIsLoading(false);
    }
  }, [sourceText, sourceLang, targetLang]);

  const swapLanguages = useCallback(() => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setSourceText(translatedText);
    setTranslatedText(sourceText);
  }, [sourceLang, targetLang, sourceText, translatedText]);

  const handleCopy = useCallback(() => {
    if (translatedText) {
      copy(translatedText);
    }
  }, [translatedText, copy]);

  const languageOptions = languages.map((lang: Language) => ({
    value: lang.code,
    label: lang.name,
  }));

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <div className="inline-flex p-3 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 mb-4">
          <Languages className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Text Translator</h1>
        <p className="text-gray-600 dark:text-gray-400">Translate text between 15+ languages instantly</p>
      </div>

      <Card>
        <CardHeader className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Select
              label="From"
              value={sourceLang}
              onChange={(e) => setSourceLang(e.target.value)}
              options={languageOptions}
            />
            <button
              onClick={swapLanguages}
              className="p-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              aria-label="Swap languages"
            >
              <ArrowLeftRight className="h-5 w-5 text-gray-600 dark:text-gray-300" />
            </button>
            <Select
              label="To"
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
              options={languageOptions}
            />
          </div>
        </CardHeader>

        <CardBody className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Textarea
                label="Source Text"
                placeholder="Enter text to translate..."
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                rows={8}
                className="dark:bg-gray-900"
              />
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {sourceText.length} characters
              </p>
            </div>

            <div className="space-y-2">
              <Textarea
                label="Translation"
                placeholder="Translation will appear here..."
                value={translatedText}
                readOnly
                rows={8}
                className="dark:bg-gray-900"
              />
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {translatedText.length} characters
                </p>
                {translatedText && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handleCopy}
                    className="text-gray-600 dark:text-gray-400"
                  >
                    {isCopied ? (
                      <Check className="h-4 w-4 mr-1 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4 mr-1" />
                    )}
                    {isCopied ? 'Copied!' : 'Copy'}
                  </Button>
                )}
              </div>
            </div>
          </div>

          {error && (
            <div className="p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
              <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
            </div>
          )}

          <div className="flex justify-center">
            <Button
              size="lg"
              onClick={handleTranslate}
              isLoading={isLoading}
              disabled={!sourceText.trim()}
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                  Translating...
                </>
              ) : (
                'Translate'
              )}
            </Button>
          </div>
        </CardBody>
      </Card>

      <Card className="p-4">
        <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
          Note: This demo uses simulated translation. For production, connect your RapidAPI key.
        </p>
      </Card>
    </div>
  );
}
