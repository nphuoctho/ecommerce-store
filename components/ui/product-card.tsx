'use client'

import ProductDialog from '@/components/product-dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import useCart from '@/hooks/use-cart'
import { formatter } from '@/lib/utils'
import { Product } from '@/type'
import { ShoppingCart } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { FC } from 'react'

interface ProductCardProps {
  product: Product
}

const ProductCard: FC<ProductCardProps> = ({ product }) => {
  const cart = useCart()

  return (
    <Card className='relative mx-auto w-full max-w-sm pt-0 overflow-hidden gap-4 pb-4'>
      <Link href={`/products/${product.id}`}>
        <Image
          src={product.images[0].url}
          alt={product.name}
          width={120}
          height={80}
          className='relative z-10 aspect-square w-full object-cover brightness-90 backdrop-blur-2xl'
        />
      </Link>
      <div className='absolute top-1.5 right-2.5 z-20'>
        <Badge variant='default'>{product.category.name}</Badge>
      </div>
      <CardHeader className='px-4'>
        <Link href={`/products/${product.id}`}>
          <CardTitle className='text-lg sm:text-xl'>{product.name}</CardTitle>
        </Link>
        <p className='font-medium text-sm sm:text-base'>
          {formatter.format(Number(product.price))}
        </p>
      </CardHeader>
      <CardFooter className='px-4 space-x-2'>
        <ProductDialog product={product} />
        <Button onClick={() => cart.addItem(product)}>
          <ShoppingCart />
          Add to cart
        </Button>
      </CardFooter>
    </Card>
  )
}

export default ProductCard
