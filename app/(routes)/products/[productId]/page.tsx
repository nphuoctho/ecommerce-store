import getProduct from '@/actions/get-product'
import getProducts from '@/actions/get-products'
import Gallery from '@/components/gallery'
import ProductList from '@/components/product-list'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { formatter } from '@/lib/utils'
import { ShoppingCart } from 'lucide-react'
import { notFound } from 'next/navigation'

const ProductPage = async ({ params }: { params: Promise<{ productId: string }> }) => {
  const { productId } = await params
  const product = await getProduct(productId)

  if (!product) {
    notFound()
  }

  const suggestedProducts = await getProducts({ categoryId: product.category.id, limit: 4 })

  return (
    <div className='px-4 py-10 sm:px-6 lg:px-8'>
      <div className='lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-8'>
        <Gallery images={product.images} />
        <div className='mt-10 px-4 sm:mt-16 sm:px-0 lg:mt-0'>
          <h1 className='text-3xl font-bold'>{product.name}</h1>
          <div className='mt-3 flex items-end justify-between'>
            <p className='text-2xl'>{formatter.format(Number(product.price))}</p>
          </div>
          <Separator className='my-4' />
          <div className='flex flex-col gap-y-6'>
            <div className='flex items-center gap-x-4'>
              <h3 className='font-semibold'>Size:</h3>
              <div className=''>{product.size.name}</div>
            </div>
            <div className='flex items-center gap-x-4'>
              <h3 className='font-semibold'>Color:</h3>
              <div
                className='size-6 rounded-full border border-neutral-300'
                style={{ backgroundColor: product.color.value }}
              ></div>
            </div>
          </div>
          <div className='mt-10 flex items-center gap-x-3'>
            <Button>
              <ShoppingCart /> Add to cart
            </Button>
          </div>
        </div>
      </div>
      <Separator className='my-10' />
      <ProductList title='Related Items' products={suggestedProducts} />
    </div>
  )
}

export default ProductPage
