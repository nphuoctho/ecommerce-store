import { Category } from '@/type'

const URL = `${process.env.NEXT_PUBLIC_API_URL}/categories`

const getCategory = async (categoryId: string): Promise<Category | null> => {
  try {
    const res = await fetch(`${URL}/${categoryId}?limit=1`, {
      next: { revalidate: 3600 }, // Revalidate every hour
    })

    if (!res.ok) {
      return null
    }

    return res.json()
  } catch (error) {
    return null
  }
}

export default getCategory
