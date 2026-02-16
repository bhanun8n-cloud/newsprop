'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { RichTextEditor } from './RichTextEditor'
import { ImageUpload } from './ImageUpload'

const articleSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  excerpt: z.string().optional(),
  content: z.string().min(1, 'Content is required'),
  cover_image: z.string().optional(),
  category_id: z.string().optional(),
  tags: z.string().optional(),
  published: z.boolean(),
})

type ArticleFormData = z.infer<typeof articleSchema>

interface ArticleFormProps {
  article?: any
  categories?: Array<{ id: string; name: string }>
}

export function ArticleForm({ article, categories = [] }: ArticleFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [content, setContent] = useState(article?.content || '')

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ArticleFormData>({
    resolver: zodResolver(articleSchema),
    defaultValues: {
      title: article?.title || '',
      excerpt: article?.excerpt || '',
      content: article?.content || '',
      cover_image: article?.cover_image || '',
      category_id: article?.category_id || '',
      tags: article?.tags?.join(', ') || '',
      published: article?.published || false,
    },
  })

  useEffect(() => {
    setValue('content', content)
  }, [content, setValue])

  const onSubmit = async (data: ArticleFormData) => {
    setIsSubmitting(true)
    try {
      const payload = {
        ...data,
        tags: data.tags ? data.tags.split(',').map((t) => t.trim()) : [],
      }

      const url = article
        ? `/api/articles/${article.id}`
        : '/api/articles'
      const method = article ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) throw new Error('Failed to save article')

      router.push('/admin/articles')
      router.refresh()
    } catch (error) {
      console.error('Error saving article:', error)
      alert('Failed to save article')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label className="block text-sm font-medium mb-1">Title *</label>
        <input
          {...register('title')}
          className="w-full rounded-md border border-input bg-background px-3 py-2"
        />
        {errors.title && (
          <p className="mt-1 text-sm text-destructive">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Excerpt</label>
        <textarea
          {...register('excerpt')}
          rows={3}
          className="w-full rounded-md border border-input bg-background px-3 py-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Content *</label>
        <RichTextEditor content={content} onChange={setContent} />
        {errors.content && (
          <p className="mt-1 text-sm text-destructive">{errors.content.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Cover Image</label>
        <ImageUpload
          value={watch('cover_image')}
          onChange={(url) => setValue('cover_image', url)}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Category</label>
          <select
            {...register('category_id')}
            className="w-full rounded-md border border-input bg-background px-3 py-2"
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Tags (comma-separated)</label>
          <input
            {...register('tags')}
            placeholder="tag1, tag2, tag3"
            className="w-full rounded-md border border-input bg-background px-3 py-2"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="published"
          {...register('published')}
          className="h-4 w-4 rounded border-gray-300"
        />
        <label htmlFor="published" className="text-sm font-medium">
          Publish article
        </label>
      </div>

      <div className="flex gap-4">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : article ? 'Update Article' : 'Create Article'}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}
