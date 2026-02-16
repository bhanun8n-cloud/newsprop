import { NextResponse } from 'next/server'

// Language code mapping
const LANGUAGE_MAP: Record<string, string> = {
  es: 'es', // Spanish
  fr: 'fr', // French
  de: 'de', // German
  zh: 'zh-CN', // Chinese (Simplified)
  ja: 'ja', // Japanese
  ar: 'ar', // Arabic
  pt: 'pt', // Portuguese
  it: 'it', // Italian
  ru: 'ru', // Russian
  ko: 'ko', // Korean
}

export async function POST(request: Request) {
  try {
    const { text, targetLanguage } = await request.json()

    if (!process.env.GOOGLE_TRANSLATE_API_KEY) {
      return NextResponse.json(
        { error: 'Google Translate API key not configured' },
        { status: 500 }
      )
    }

    const languageCode = LANGUAGE_MAP[targetLanguage] || targetLanguage

    // Extract text content while preserving HTML structure
    // Google Translate API can handle HTML, so we'll send it with format: 'html'
    const hasHtml = /<[^>]+>/.test(text)
    
    // Use Google Translate API v2 REST endpoint
    const apiUrl = `https://translation.googleapis.com/language/translate/v2?key=${process.env.GOOGLE_TRANSLATE_API_KEY}`
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        q: text,
        target: languageCode,
        format: hasHtml ? 'html' : 'text',
      }),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.error?.message || 'Translation failed')
    }

    const data = await response.json()
    const translatedText = data.data?.translations?.[0]?.translatedText || text

    return NextResponse.json({ translatedText })
  } catch (error) {
    console.error('Translation error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Translation failed' },
      { status: 500 }
    )
  }
}
