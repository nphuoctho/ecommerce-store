import { Color } from '@/type'

const URL = `${process.env.NEXT_PUBLIC_API_URL}/colors?limit=8`

const getColors = async (): Promise<Color[]> => {
  const res = await fetch(URL)

  return res.json()
}

export default getColors
