import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Color, Size } from '@/type'
import { Plus } from 'lucide-react'
import { FC } from 'react'
import Filter from './filter'

interface MobileFilterProps {
  sizes: Size[]
  colors: Color[]
}

const MobileFilter: FC<MobileFilterProps> = ({ sizes, colors }) => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button className='lg:hidden'>
          Filters <Plus />
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className='text-xl'>Filters</SheetTitle>
        </SheetHeader>
        <div className='grid flex-1 auto-rows-min gap-6 px-4'>
          <Filter valueKey='sizeId' name='Sizes' data={sizes} />
          <Filter valueKey='colorId' name='Colors' data={colors} />
        </div>
      </SheetContent>
    </Sheet>
  )
}

export default MobileFilter
