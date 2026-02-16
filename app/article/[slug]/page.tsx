import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { formatDate } from '@/lib/utils'
import { Calendar, User } from 'lucide-react'
import { TranslationButton } from '@/components/TranslationButton'
import { TTSButton } from '@/components/TTSButton'
import Image from 'next/image'

async function getArticle(slug: string) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('articles')
    .select(`
      *,
      author:profiles(id, name, email),
      category:categories(id, name, slug)
    `)
    .eq('slug', slug)
    .eq('published', true)
    .single()

  if (error || !data) {
    return null
  }

  // Increment views
  await supabase
    .from('articles')
    .update({ views: (data.views || 0) + 1 })
    .eq('id', data.id)

  return data
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = await getArticle(slug)

  if (!article) {
    notFound()
  }

  return (
    <main className="container mx-auto px-4 py-8 max-w-4xl">
      <article>
        {article.cover_image && (
          <div className="relative mb-8 h-96 w-full overflow-hidden rounded-lg">
            <Image
              src={article.cover_image}
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        <div className="mb-6">
          {article.category && (
            <span className="inline-block mb-4 text-sm font-semibold uppercase text-primary">
              {article.category.name}
            </span>
          )}
          <h1 className="mb-4 text-4xl font-bold">{article.title}</h1>
          
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
            {article.author && (
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{article.author.name || article.author.email}</span>
              </div>
            )}
            {article.published_at && (
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{formatDate(article.published_at)}</span>
              </div>
            )}
          </div>

          <div className="flex gap-2 mb-6">
            <TranslationButton content={article.content} />
            <TTSButton content={article.content} />
          </div>
        </div>

        {article.excerpt && (
          <p className="mb-6 text-xl text-muted-foreground italic">{article.excerpt}</p>
        )}

        <div
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </article>
    </main>
  )
}
