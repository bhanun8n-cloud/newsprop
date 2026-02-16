'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Languages } from 'lucide-react'

interface TranslationButtonProps {
  content: string
}

const languages = [
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'zh', name: 'Chinese' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ar', name: 'Arabic' },
]

export function TranslationButton({ content }: TranslationButtonProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null)
  const [translatedContent, setTranslatedContent] = useState<string | null>(null)
  const [isTranslating, setIsTranslating] = useState(false)

  const handleTranslate = async (langCode: string) => {
    setIsTranslating(true)
    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: content, targetLanguage: langCode }),
      })

      if (!response.ok) throw new Error('Translation failed')

      const data = await response.json()
      setTranslatedContent(data.translatedText)
      setSelectedLanguage(langCode)
    } catch (error) {
      console.error('Translation error:', error)
      alert('Translation failed. Please check your Google Translate API key.')
    } finally {
      setIsTranslating(false)
    }
  }

  return (
    <div className="relative">
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            const lang = languages.find((l) => l.code === selectedLanguage)
            if (lang) {
              handleTranslate(lang.code)
            }
          }}
          disabled={isTranslating}
        >
          <Languages className="h-4 w-4 mr-2" />
          {isTranslating ? 'Translating...' : 'Translate'}
        </Button>
        <select
          className="rounded-md border border-input bg-background px-3 py-2 text-sm"
          value={selectedLanguage || ''}
          onChange={(e) => {
            if (e.target.value) {
              handleTranslate(e.target.value)
            }
          }}
          disabled={isTranslating}
        >
          <option value="">Select language</option>
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.name}
            </option>
          ))}
        </select>
      </div>
      {translatedContent && selectedLanguage && (
        <div className="mt-4 rounded-lg border bg-muted p-4">
          <div className="mb-2 text-sm font-semibold">
            Translated to {languages.find((l) => l.code === selectedLanguage)?.name}:
          </div>
          <div
            className="prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: translatedContent }}
          />
          <Button
            variant="ghost"
            size="sm"
            className="mt-2"
            onClick={() => {
              setTranslatedContent(null)
              setSelectedLanguage(null)
            }}
          >
            Show Original
          </Button>
        </div>
      )}
    </div>
  )
}
