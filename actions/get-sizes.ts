import { Size } from '@/type'

const URL = `${process.env.NEXT_PUBLIC_API_URL}/sizes`

const getSizes = async (categoryId?: string, limit: number = 6): Promise<Size[]> => {
  const res = await fetch(`${URL}?limit=${limit}&categoryId=${categoryId}`)

  return res.json()
}

export default getSizes
