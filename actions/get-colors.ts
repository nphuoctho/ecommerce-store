import { Color } from '@/type'

const URL = `${process.env.NEXT_PUBLIC_API_URL}/colors`

const getColors = async (categoryId?: string, limit: number = 6): Promise<Color[]> => {
  const res = await fetch(`${URL}?limit=${limit}&categoryId=${categoryId}`)

  return res.json()
}

export default getColors
