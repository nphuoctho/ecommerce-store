import getCategory from '@/actions/get-category'
import getColors from '@/actions/get-colors'
import getProducts from '@/actions/get-products'
import getSizes from '@/actions/get-sizes'
import MobileFilter from '@/app/(routes)/category/[categoryId]/components/mobile-filter'
import Billboard from '@/components/billboard'
import NoResults from '@/components/ui/no-result'
import ProductCard from '@/components/ui/product-card'
import { notFound } from 'next/navigation'
import { FC } from 'react'
import Filter from './components/filter'

interface CategoryPageProps {
  params: Promise<{ categoryId: string }>
  searchParams: Promise<{
    colorId?: string
    sizeId?: string
  }>
}

const CategoryPage: FC<CategoryPageProps> = async ({ params, searchParams }) => {
  const { categoryId } = await params
  const { colorId, sizeId } = await searchParams

  const [products, sizes, colors, category] = await Promise.all([
    getProducts({
      categoryId,
      colorId,
      sizeId,
    }),
    getSizes(categoryId, 12),
    getColors(categoryId),
    getCategory(categoryId),
  ])

  if (!category) {
    notFound()
  }

  return (
    <div className=''>
      <Billboard data={category.billboard} />
      <div className='px-4 sm:px-6 lg:px-8 pb-24'>
        <div className='lg:grid lg:grid-cols-5 lg:gap-x-8'>
          <MobileFilter sizes={sizes} colors={colors} />
          <div className='hidden lg:block'>
            <Filter valueKey='sizeId' name='Sizes' data={sizes} />
            <Filter valueKey='colorId' name='Colors' data={colors} />
          </div>
          <div className='mt-6 lg:col-span-4 lg:mt-0'>
            {products.length === 0 && <NoResults />}
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CategoryPage
