import { Size } from '@/type'

const URL = `${process.env.NEXT_PUBLIC_API_URL}/sizes`

const getSizes = async (categoryId?: string, limit: number = 6): Promise<Size[]> => {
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

export default getSizes
