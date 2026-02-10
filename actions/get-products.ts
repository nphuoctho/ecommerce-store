import { Product } from '@/type'

const URL = `${process.env.NEXT_PUBLIC_API_URL}/products`

interface Query {
  categoryId?: string
  colorId?: string
  sizeId?: string
  isFeatured?: boolean
  limit?: number
}

const getProducts = async (query: Query): Promise<Product[]> => {
  try {
    const params = new URLSearchParams()

    if (query.categoryId) params.set('categoryId', query.categoryId)
    if (query.colorId) params.set('colorId', query.colorId)
    if (query.sizeId) params.set('sizeId', query.sizeId)
    if (query.isFeatured !== undefined) params.set('isFeatured', String(query.isFeatured))
    params.set('limit', String(query.limit || 10))

    const url = `${URL}?${params.toString()}`

    const res = await fetch(url, {
      next: { revalidate: 3600 }, // Revalidate every hour
    })

    if (!res.ok) {
      return []
    }

    return res.json()
  } catch (error) {
    return []
  }
}

export default getProducts
