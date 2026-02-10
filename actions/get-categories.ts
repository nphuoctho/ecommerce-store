import { Category } from '@/type'

const URL_CATEGORIES = `${process.env.NEXT_PUBLIC_API_URL}/categories?limit=2`

const getCategories = async (): Promise<Category[]> => {
  const res = await fetch(URL_CATEGORIES)

  return res.json()
}

export default getCategories
