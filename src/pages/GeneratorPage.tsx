import { useCallback } from 'react';
import { Hash, Copy, Check, RefreshCw, Settings, History, Trash2 } from 'lucide-react';
import { Card, CardHeader, CardBody, Button, Input } from '../components/ui';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';
import { useRandomString } from '../hooks/useRandomString';

export default function GeneratorPage() {
  const {
    generatedString,
    history,
    options,
    setOptions,
    generate,
    clearHistory,
    entropy,
  } = useRandomString();

  const { copy, isCopied } = useCopyToClipboard();

  const handleGenerate = useCallback(() => {
    generate();
  }, [generate]);

  const handleOptionChange = useCallback((key: keyof typeof options, value: boolean | number) => {
    setOptions(prev => ({ ...prev, [key]: value }));
  }, [setOptions]);

  const handleCopy = useCallback(() => {
    if (generatedString) {
      copy(generatedString);
    }
  }, [generatedString, copy]);

  const handleCopyFromHistory = useCallback((text: string) => {
    copy(text);
  }, [copy]);

  const hasValidOptions =
    options.includeUppercase ||
    options.includeLowercase ||
    options.includeNumbers ||
    options.includeSymbols;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <div className="inline-flex p-3 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 mb-4">
          <Hash className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Random String Generator</h1>
        <p className="text-gray-600 dark:text-gray-400">Generate secure random strings with custom options</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
              <RefreshCw className="h-5 w-5 mr-2" />
              Generated String
            </h2>
            {generatedString && (
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Entropy: {entropy} bits
              </span>
            )}
          </div>
        </CardHeader>

        <CardBody className="space-y-6">
          <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <code className="text-lg font-mono text-gray-900 dark:text-white break-all">
                {generatedString || 'Click generate to create a string'}
              </code>
              {generatedString && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleCopy}
                  className="ml-4 flex-shrink-0"
                >
                  {isCopied ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              )}
            </div>
          </div>

          <div className="flex justify-center">
            <Button
              size="lg"
              onClick={handleGenerate}
              disabled={!hasValidOptions}
            >
              <RefreshCw className="h-5 w-5 mr-2" />
              Generate
            </Button>
          </div>

          {!hasValidOptions && (
            <p className="text-center text-sm text-red-500 dark:text-red-400">
              Please select at least one character type
            </p>
          )}
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
            <Settings className="h-5 w-5 mr-2" />
            Options
          </h2>
        </CardHeader>

        <CardBody>
          <div className="space-y-6">
            <Input
              label="Length"
              type="number"
              min={4}
              max={128}
              value={options.length}
              onChange={(e) => handleOptionChange('length', Math.max(4, Math.min(128, parseInt(e.target.value) || 16)))}
            />

            <div className="grid grid-cols-2 gap-4">
              <label className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <input
                  type="checkbox"
                  checked={options.includeUppercase}
                  onChange={(e) => handleOptionChange('includeUppercase', e.target.checked)}
                  className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                />
                <span className="text-gray-700 dark:text-gray-300">Uppercase (A-Z)</span>
              </label>

              <label className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <input
                  type="checkbox"
                  checked={options.includeLowercase}
                  onChange={(e) => handleOptionChange('includeLowercase', e.target.checked)}
                  className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                />
                <span className="text-gray-700 dark:text-gray-300">Lowercase (a-z)</span>
              </label>

              <label className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <input
                  type="checkbox"
                  checked={options.includeNumbers}
                  onChange={(e) => handleOptionChange('includeNumbers', e.target.checked)}
                  className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                />
                <span className="text-gray-700 dark:text-gray-300">Numbers (0-9)</span>
              </label>

              <label className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <input
                  type="checkbox"
                  checked={options.includeSymbols}
                  onChange={(e) => handleOptionChange('includeSymbols', e.target.checked)}
                  className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                />
                <span className="text-gray-700 dark:text-gray-300">Symbols (!@#$)</span>
              </label>
            </div>
          </div>
        </CardBody>
      </Card>

      {history.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                <History className="h-5 w-5 mr-2" />
                History
              </h2>
              <Button
                size="sm"
                variant="ghost"
                onClick={clearHistory}
                className="text-red-500 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4 mr-1" />
                Clear
              </Button>
            </div>
          </CardHeader>

          <CardBody className="space-y-2">
            {history.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group"
              >
                <code className="text-sm font-mono text-gray-700 dark:text-gray-300 break-all">
                  {item}
                </code>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleCopyFromHistory(item)}
                  className="ml-2 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </CardBody>
        </Card>
      )}
    </div>
  );
}
