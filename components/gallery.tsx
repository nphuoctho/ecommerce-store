'use client'

import { Button } from '@/components/ui/button'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel'
import { cn } from '@/lib/utils'
import { Image as ImageType } from '@/type'
import Image from 'next/image'
import { FC, useEffect, useState } from 'react'

interface GalleryProps {
  images: ImageType[]
}

const Gallery: FC<GalleryProps> = ({ images }) => {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)

  // Update current index when carousel changes
  useEffect(() => {
    if (!api) return

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap())
    })
  }, [api])

  const handleThumbnailClick = (index: number) => {
    if (api) {
      api.scrollTo(index)
    }
  }

  return (
    <div className='space-y-4 sm:space-y-6'>
      <Carousel
        setApi={setApi}
        className='w-full group'
        opts={{
          loop: true,
        }}
      >
        <CarouselContent>
          {images.map((image, index) => (
            <CarouselItem key={image.id}>
              <div className='relative aspect-square overflow-hidden rounded-lg bg-muted'>
                <Image
                  src={image.url}
                  alt={`Product image ${index + 1}`}
                  fill
                  className='object-cover'
                  priority={index === 0}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className='left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
        <CarouselNext className='right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
      </Carousel>

      {/* Thumbnail Tabs */}
      <div className='flex gap-2 overflow-x-auto pb-2'>
        {images.map((image, index) => (
          <Button
            key={image.id}
            onClick={() => handleThumbnailClick(index)}
            className={cn(
              'relative size-20 sm:size-24 shrink-0 overflow-hidden rounded-md border-2 transition-all',
              current === index
                ? 'border-2 border-primary'
                : 'border-border hover:border-primary/50'
            )}
          >
            <Image src={image.url} alt={`Thumbnail ${index + 1}`} fill className='object-cover' />
          </Button>
        ))}
      </div>
    </div>
  )
}

export default Gallery
