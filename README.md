# NewsHub - Modern News Website

A fast, responsive news website built with Next.js, Supabase, and Vercel, featuring AI translation and text-to-speech capabilities.

## Features

- 📰 **Content Management**: Create, edit, and publish articles with a rich text editor
- 🌍 **AI Translation**: Translate articles to multiple languages using OpenAI
- 🔊 **Text-to-Speech**: Listen to articles with adjustable playback speed
- 📱 **Responsive Design**: Optimized for all device sizes
- 🔐 **Secure Admin Panel**: Protected routes with Supabase Auth
- 🖼️ **Image Upload**: Upload images to Supabase Storage
- ⚡ **Fast Performance**: Server-side rendering and optimized images

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **Hosting**: Vercel
- **Translation**: Google Translate API

## Setup Instructions

### 1. Clone and Install

```bash
npm install
```

### 2. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to SQL Editor and run the migration file: `supabase/migrations/001_initial_schema.sql`
3. Go to Storage and create a bucket named `article-images` with public access
4. Get your Supabase URL and keys from Settings > API

### 3. Configure Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
GOOGLE_TRANSLATE_API_KEY=your_google_translate_api_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Create Admin User

1. Go to Supabase Dashboard > Authentication
2. Create a new user with email/password
3. The profile will be automatically created

### 5. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Deployment to Vercel

1. Push your code to GitHub
2. Import project in Vercel dashboard
3. Add environment variables in Vercel settings
4. Deploy!

Don't forget to add your Vercel deployment URL to Supabase Auth redirect URLs.

## Project Structure

```
├── app/
│   ├── admin/          # Admin panel pages
│   ├── api/            # API routes
│   ├── article/        # Public article pages
│   └── page.tsx        # Homepage
├── components/
│   ├── admin/          # Admin components
│   ├── auth/           # Auth components
│   └── ui/             # UI components
├── lib/
│   └── supabase/       # Supabase clients
├── supabase/
│   └── migrations/     # Database migrations
└── types/              # TypeScript types
```

## License

MIT
