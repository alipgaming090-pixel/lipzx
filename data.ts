export type ProductType = "semua" | "basic" | "rare" | "epic"

export interface Product {
  id: string
  harga: number
  type: ProductType
}

export const products: Product[] = [
  { id: "999999999", harga: 9000, type: "semua" },
  { id: "8888888", harga: 1000, type: "basic" },
  { id: "88888889", harga: 25000, type: "rare" },
  { id: "111111", harga: 30000, type: "epic" },
]

export const WHATSAPP_NUMBER = "6283822416101"
