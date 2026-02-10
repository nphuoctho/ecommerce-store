export interface Billboard {
  id: string
  label: string
  image: Image
}

export interface Category {
  id: string
  name: string
  billboard: Billboard
}

export interface Image {
  id: string
  url: string
  publicId: string
  name: string
}

export interface Product {
  id: string
  category: Category
  name: string
  price: string
  isFeatured: boolean
  size: Size
  color: Color
  images: Image[]
}

export interface Size {
  id: string
  name: string
  value: string
}

export interface Color {
  id: string
  name: string
  value: string
}
