import Link from 'next/link'
import Image from 'next/image'
import { Article } from '@/types/news'
import { formatDate } from '@/lib/utils'
import { Calendar } from 'lucide-react'

interface NewsCardProps {
  article: Article
}

export function NewsCard({ article }: NewsCardProps) {
  return (
    <Link href={`/article/${article.slug}`} className="group">
      <article className="flex h-full flex-col overflow-hidden rounded-lg border bg-card transition-shadow hover:shadow-lg">
        {article.cover_image && (
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src={article.cover_image}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        )}
        <div className="flex flex-1 flex-col p-6">
          {article.category && (
            <span className="mb-2 text-xs font-semibold uppercase text-primary">
              {article.category.name}
            </span>
          )}
          <h2 className="mb-2 text-xl font-semibold leading-tight group-hover:text-primary">
            {article.title}
          </h2>
          {article.excerpt && (
            <p className="mb-4 flex-1 text-sm text-muted-foreground line-clamp-3">
              {article.excerpt}
            </p>
          )}
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="h-4 w-4" />
            {article.published_at && formatDate(article.published_at)}
          </div>
        </div>
      </article>
    </Link>
  )
}
