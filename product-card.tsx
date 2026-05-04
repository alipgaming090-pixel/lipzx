"use client"

import { Button } from "@/components/ui/button"
import type { Product } from "@/lib/data"

interface ProductCardProps {
  product: Product
  onBuy: (product: Product) => void
}

const typeColors: Record<string, string> = {
  semua: "border-t-accent",
  basic: "border-t-primary",
  rare: "border-t-yellow-400",
  epic: "border-t-purple-500",
}

export function ProductCard({ product, onBuy }: ProductCardProps) {
  return (
    <div
      className={`bg-card rounded-xl p-4 text-center border-t-[3px] ${typeColors[product.type] || "border-t-accent"}`}
    >
      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
        {product.type}
      </div>
      <div className="text-xl font-bold text-foreground mb-2">{product.id}</div>
      <div className="text-[color:var(--yellow)] font-semibold mb-3">
        Rp {product.harga.toLocaleString("id-ID")}
      </div>
      <Button
        onClick={() => onBuy(product)}
        className="w-full bg-gray-200 text-gray-900 hover:bg-gray-300 font-semibold"
      >
        BELI
      </Button>
    </div>
  )
}
