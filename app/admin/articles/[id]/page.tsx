import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ArticleForm } from '@/components/admin/ArticleForm'

async function getArticle(id: string) {
  const supabase = await createClient()
  
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return null
  }

  const { data } = await supabase
    .from('articles')
    .select(`
      *,
      category:categories(id, name, slug)
    `)
    .eq('id', id)
    .eq('author_id', user.id)
    .single()

  return data
}

async function getCategories() {
  const supabase = await createClient()
  const { data } = await supabase.from('categories').select('*').order('name')
  return data || []
}

export default async function EditArticlePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const [article, categories] = await Promise.all([
    getArticle(id),
    getCategories(),
  ])

  if (!article) {
    notFound()
  }

  return (
    <main className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">Edit Article</h1>
      <ArticleForm article={article} categories={categories} />
    </main>
  )
}
