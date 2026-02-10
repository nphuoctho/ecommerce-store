'use client'

import { Button } from '@/components/ui/button'
import useCart from '@/hooks/use-cart'
import { formatter } from '@/lib/utils'
import { Product } from '@/type'
import { X } from 'lucide-react'
import Image from 'next/image'
import { FC } from 'react'

interface CartItemProps {
  item: Product
}

const CartItem: FC<CartItemProps> = ({ item }) => {
  const cart = useCart()

  const onRemove = () => {
    cart.removeItem(item.id)
  }

  return (
    <li className='flex py-6 border-b'>
      <div className='relative size-24 rounded-md overflow-hidden sm:size-48'>
        <Image
          fill
          src={item.images[0].url}
          alt={item.name}
          className='object-cover object-center'
        />
      </div>
      <div className='relative ml-4 flex flex-1 flex-col justify-between sm:ml-6'>
        <div className='absolute z-10 right-0 top-0'>
          <Button variant='outline' size='sm' className='rounded-full size-8' onClick={onRemove}>
            <X className='h-4 w-4' />
          </Button>
        </div>
        <div className='relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0'>
          <div className='flex justify-between'>
            <p className='text-lg font-semibold'>{item.name}</p>
          </div>

          <div className='mt-1 flex text-sm'>
            <p className='text-neutral-500'>{item.color.name}</p>
            <p className='text-neutral-500 ml-4 border-l border-neutral-200 pl-4'>
              {item.size.name}
            </p>
          </div>
          <p className='text-lg font-semibold'>{formatter.format(Number(item.price))}</p>
        </div>
      </div>
    </li>
  )
}

export default CartItem
