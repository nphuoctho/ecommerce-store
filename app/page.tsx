import getBillboards from '@/actions/get-billboards'
import getProducts from '@/actions/get-products'
import Billboard from '@/components/billboard'
import ProductList from '@/components/product-list'

const HomePage = async () => {
  const products = await getProducts({ isFeatured: true })
  const billboard = await getBillboards()

  return (
    <main>
      {billboard.length > 0 && (
        <div className='space-y-10 pb-10'>
          <Billboard data={billboard[0]} />
        </div>
      )}
      <div className='flex flex-col gap-y-8 px-4 sm:xp-6 lg:px-8'>
        <ProductList title='Featured Producs' products={products} />
      </div>
    </main>
  )
}

export default HomePage
