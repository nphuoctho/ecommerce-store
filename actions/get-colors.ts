import { Color } from '@/type'

const URL = `${process.env.NEXT_PUBLIC_API_URL}/colors`

const getColors = async (categoryId?: string, limit: number = 6): Promise<Color[]> => {
  try {
    const res = await fetch(`${URL}?limit=${limit}&categoryId=${categoryId}`, {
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

export default getColors
