import Gallery from '@/components/gallery'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { formatter } from '@/lib/utils'
import { Product } from '@/type'
import { Eye } from 'lucide-react'
import { FC } from 'react'

interface ProductDialogProps {
  product: Product
}

const ProductDialog: FC<ProductDialogProps> = ({ product }) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant='secondary' className='rounded-full'>
          <Eye />
        </Button>
      </DialogTrigger>
      <DialogContent className='sm:max-w-3xl grid w-full grid-cols-1 items-start gap-x-6 gap-y-8 sm:grid-cols-2 lg:gap-x-8'>
        <Gallery images={product.images} />
        <div>
          <DialogTitle>{product.name}</DialogTitle>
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
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default ProductDialog
