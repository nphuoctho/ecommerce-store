import { Suspense } from 'react'
import CartList from './components/cart-list'
import CartSummary from './components/cart-summary'

const CartPage = () => {
  return (
    <div className='px-4 py-16 sm:px-6 lg:px-8'>
      <h1 className='text-2xl font-bold'>Shopping Cart</h1>

      <div className='mt-12 lg:grid lg:grid-cols-12 lg:items-start gap-x-12'>
        <CartList />
        <Suspense
          fallback={
            <div className='mt-16 rounded-lg bg-neutral-100 px-4 py-6 sm:p-6 lg:col-span-5 lg:mt-0 lg:p-8'>
              Loading...
            </div>
          }
        >
          <CartSummary />
        </Suspense>
      </div>
    </div>
  )
}

export default CartPage
