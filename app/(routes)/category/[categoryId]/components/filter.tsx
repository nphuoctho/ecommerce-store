'use client'

import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { Color, Size } from '@/type'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { FC, useCallback } from 'react'

interface FilterProps {
  data: (Size | Color)[]
  name: string
  valueKey: string
}

const Filter: FC<FilterProps> = ({ data, name, valueKey }) => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const selectedValue = searchParams.get(valueKey)

  const onClick = useCallback(
    (id: string) => {
      const params = new URLSearchParams(searchParams.toString())

      // Toggle filter: if already selected, remove it; otherwise, set it
      if (params.get(valueKey) === id) {
        params.delete(valueKey)
      } else {
        params.set(valueKey, id)
      }

      // Use pathname + search params for faster client-side navigation
      const url = params.toString() ? `${pathname}?${params.toString()}` : pathname

      router.push(url, { scroll: false })
    },
    [pathname, router, searchParams, valueKey]
  )

  return (
    <div className='mb-8'>
      <h3 className='text-lg font-semibold'>{name}</h3>
      <Separator className='my-4' />
      <div className='flex flex-wrap gap-2'>
        {data.map((filter) => (
          <Button
            key={filter.id}
            variant='outline'
            size='sm'
            className={cn(
              'transition-colors',
              selectedValue === filter.id && 'bg-primary text-primary-foreground'
            )}
            onClick={() => onClick(filter.id)}
          >
            {filter.name}
          </Button>
        ))}
      </div>
    </div>
  )
}

export default Filter
