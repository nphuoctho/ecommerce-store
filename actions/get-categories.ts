import { Category } from '@/type'

const URL_CATEGORIES = `${process.env.NEXT_PUBLIC_API_URL}/categories?limit=2`

const getCategories = async (): Promise<Category[]> => {
  try {
    const res = await fetch(URL_CATEGORIES, {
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

export default getCategories
