import { Billboard } from '@/type'

const URL_BILLBOARDS = `${process.env.NEXT_PUBLIC_API_URL}/billboards?limit=1`

const getBillboards = async (): Promise<Billboard[]> => {
  try {
    const res = await fetch(URL_BILLBOARDS, {
      next: { revalidate: 3600 }, // Revalidate every hour
    })

    if (!res.ok) {
      return []
    }

    return res.json()
  } catch {
    return []
  }
}

export default getBillboards
