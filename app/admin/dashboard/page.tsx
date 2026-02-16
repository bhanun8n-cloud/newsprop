import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { Plus, FileText, Folder } from 'lucide-react'

async function getStats() {
  const supabase = await createClient()
  
  const { data: articles } = await supabase
    .from('articles')
    .select('id', { count: 'exact' })

  const { data: published } = await supabase
    .from('articles')
    .select('id', { count: 'exact' })
    .eq('published', true)

  const { data: categories } = await supabase
    .from('categories')
    .select('id', { count: 'exact' })

  return {
    totalArticles: articles?.length || 0,
    publishedArticles: published?.length || 0,
    categories: categories?.length || 0,
  }
}

export default async function DashboardPage() {
  const stats = await getStats()

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Manage your news articles</p>
        </div>
        <Link href="/admin/articles/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Article
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3 mb-8">
        <div className="rounded-lg border bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Articles</p>
              <p className="text-2xl font-bold">{stats.totalArticles}</p>
            </div>
            <FileText className="h-8 w-8 text-muted-foreground" />
          </div>
        </div>
        <div className="rounded-lg border bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Published</p>
              <p className="text-2xl font-bold">{stats.publishedArticles}</p>
            </div>
            <FileText className="h-8 w-8 text-primary" />
          </div>
        </div>
        <div className="rounded-lg border bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Categories</p>
              <p className="text-2xl font-bold">{stats.categories}</p>
            </div>
            <Folder className="h-8 w-8 text-muted-foreground" />
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Link href="/admin/articles">
          <div className="rounded-lg border bg-card p-6 hover:bg-accent transition-colors">
            <h2 className="text-xl font-semibold mb-2">Manage Articles</h2>
            <p className="text-sm text-muted-foreground">
              Create, edit, and publish articles
            </p>
          </div>
        </Link>
        <Link href="/admin/categories">
          <div className="rounded-lg border bg-card p-6 hover:bg-accent transition-colors">
            <h2 className="text-xl font-semibold mb-2">Manage Categories</h2>
            <p className="text-sm text-muted-foreground">
              Organize articles by categories
            </p>
          </div>
        </Link>
      </div>
    </main>
  )
}
