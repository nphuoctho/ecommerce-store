'use client'

import { Button } from '@/components/ui/button'
import useCart from '@/hooks/use-cart'
import { ShoppingBag } from 'lucide-react'
import Link from 'next/link'

const NavbarActions = () => {
  const cart = useCart()

  return (
    <div className='ml-auto flex items-center gap-x-4'>
      <Link href='/cart'>
        <Button>
          <ShoppingBag size={20} color='white' />
          <span className='ml-1 text-sm font-semibold'>{cart.items.length}</span>
        </Button>
      </Link>
    </div>
  )
}

export default NavbarActions
