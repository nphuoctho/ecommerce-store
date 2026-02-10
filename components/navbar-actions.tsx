'use client'

import { Button } from '@/components/ui/button'
import { ShoppingBag } from 'lucide-react'

const NavbarActions = () => {
  return (
    <div className='ml-auto flex items-center gap-x-4'>
      <Button>
        <ShoppingBag size={20} color='white' />
        <span className='ml-1 text-sm font-semibold'>0</span>
      </Button>
    </div>
  )
}

export default NavbarActions
