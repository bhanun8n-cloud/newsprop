# Google Translate API Setup

This project uses Google Cloud Translation API for translating articles.

## Getting Started

### 1. Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the **Cloud Translation API**:
   - Navigate to "APIs & Services" > "Library"
   - Search for "Cloud Translation API"
   - Click "Enable"

### 2. Create API Credentials

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "API Key"
3. Copy your API key
4. (Recommended) Restrict the API key:
   - Click on the API key to edit it
   - Under "API restrictions", select "Restrict key"
   - Choose "Cloud Translation API"
   - Save

### 3. Add to Environment Variables

Add your API key to `.env.local`:

```env
GOOGLE_TRANSLATE_API_KEY=your_api_key_here
```

### 4. Pricing

Google Cloud Translation API offers:
- **Free tier**: 500,000 characters per month
- **Paid tier**: $20 per 1 million characters after free tier

Check current pricing at: https://cloud.google.com/translate/pricing

### 5. Supported Languages

The translation feature supports:
- Spanish (es)
- French (fr)
- German (de)
- Chinese Simplified (zh)
- Japanese (ja)
- Arabic (ar)
- Portuguese (pt)
- Italian (it)
- Russian (ru)
- Korean (ko)

More languages can be added by updating the `LANGUAGE_MAP` in `app/api/translate/route.ts`.

## Troubleshooting

### API Key Not Working
- Make sure the Cloud Translation API is enabled
- Check that your API key is not restricted incorrectly
- Verify the API key is correct in your `.env.local` file

### Translation Errors
- Check your API quota/limits
- Ensure you have billing enabled (even for free tier)
- Verify the language code is supported
