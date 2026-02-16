export interface Article {
  id: string
  title: string
  slug: string
  content: string
  excerpt: string | null
  cover_image: string | null
  published: boolean
  published_at: string | null
  author_id: string
  category_id: string | null
  tags: string[]
  views: number
  created_at: string
  updated_at: string
  author?: {
    id: string
    name: string | null
    email: string
  }
  category?: {
    id: string
    name: string
    slug: string
  } | null
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  created_at: string
  updated_at: string
}

export interface Profile {
  id: string
  email: string
  name: string | null
  role: string
  created_at: string
  updated_at: string
}
