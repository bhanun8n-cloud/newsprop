import { createClient } from '@/lib/supabase/server'
import { NewsCard } from '@/components/NewsCard'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { Article } from '@/types/news'

async function getArticles(): Promise<Article[]> {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('articles')
    .select(`
      *,
      author:profiles(id, name, email),
      category:categories(id, name, slug)
    `)
    .eq('published', true)
    .order('published_at', { ascending: false })
    .limit(12)

  if (error) {
    console.error('Error fetching articles:', error)
    return []
  }

  return data || []
}

export default async function Home() {
  const articles = await getArticles()

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Latest News</h1>
        <p className="text-muted-foreground">Stay informed with the latest updates</p>
      </div>

      {articles.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No articles published yet. Check back soon!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </main>
  )
}
