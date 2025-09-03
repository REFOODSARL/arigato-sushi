export interface Category {
  id: string
  title: string
  order?: number
}

export interface MenuItem {
  id: string
  title: string
  category_id: string
  price: number
  old_price?: number | null
  discountPct?: number | null
  image: string
  note?: string
  badges?: string[]
}

export interface Plateau {
  id: string
  title: string
  pieces: number
  price: number
  image: string
  includes?: string[]
  badge?: string | null
}

export interface MenuData {
  store?: { isClosed?: boolean }
  categories: Category[]
  items: MenuItem[]
  plateaux: Plateau[]
}
