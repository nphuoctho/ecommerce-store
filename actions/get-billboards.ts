import { Billboard } from '@/type'

const URL_BILLBOARDS = `${process.env.NEXT_PUBLIC_API_URL}/billboards?limit=1`

const getBillboards = async (): Promise<Billboard[]> => {
  const res = await fetch(URL_BILLBOARDS)

  return res.json()
}

export default getBillboards
