'use client'

import CartItem from '@/app/(routes)/cart/components/cart-item'
import useCart from '@/hooks/use-cart'

const CartList = () => {
  const cart = useCart()

  return (
    <div className='lg:col-span-7'>
      {cart.items.length === 0 && <p>No items added to cart</p>}

      <ul>
        {cart.items.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </ul>
    </div>
  )
}

export default CartList
