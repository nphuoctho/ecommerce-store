import getCategories from '@/actions/get-categories'
import MainNav from '@/components/main-nav'
import NavbarActions from '@/components/navbar-actions'
import Link from 'next/link'

export const revalidate = 0

const NavBar = async () => {
  const categories = await getCategories()

  return (
    <div className='border-b'>
      <div className='relative px-4 sm:px-6 lg:px-8 h-16 flex items-center'>
        <Link href='/' className='ml-4 lg:ml-0 gap-x-2'>
          <p className='font-bold text-xl'>STORE</p>
        </Link>
        <MainNav data={categories} />
        <NavbarActions />
      </div>
    </div>
  )
}

export default NavBar
