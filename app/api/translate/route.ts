import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { text, targetLanguage } = await request.json()

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key not configured' },
        { status: 500 }
      )
    }

    const { default: OpenAI } = await import('openai')
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    })

    // Strip HTML tags for translation
    const textContent = text.replace(/<[^>]*>/g, '')

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: `You are a professional translator. Translate the following text to the target language while preserving any HTML formatting structure. Return only the translated text with HTML tags intact.`,
        },
        {
          role: 'user',
          content: `Translate this text to ${targetLanguage}: ${textContent}`,
        },
      ],
      temperature: 0.3,
    })

    const translatedText = completion.choices[0]?.message?.content || text

    return NextResponse.json({ translatedText })
  } catch (error) {
    console.error('Translation error:', error)
    return NextResponse.json(
      { error: 'Translation failed' },
      { status: 500 }
    )
  }
}
