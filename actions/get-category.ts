import { Category } from '@/type'

const URL = `${process.env.NEXT_PUBLIC_API_URL}/categories`

const getCategory = async (categoryId: string): Promise<Category> => {
  const res = await fetch(`${URL}/${categoryId}?limit=1`)

  return res.json()
}

export default getCategory
