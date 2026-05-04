"use client"

import { useState } from "react"
import { ProductCard } from "./product-card"
import { FilterButtons } from "./filter-buttons"
import { PaymentModal } from "./payment-modal"
import { products, type Product } from "@/lib/data"

type FilterType = "all" | "basic" | "rare"

export function Store() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all")
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filteredProducts = products.filter((product) => {
    if (activeFilter === "all") return true
    return product.type === activeFilter
  })

  const handleBuy = (product: Product) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedProduct(null)
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="text-center py-6">
        <h1 className="text-xl font-bold text-foreground tracking-wide">
          LIPZX STOK UID CANTIK
        </h1>
        <p className="text-primary text-sm mt-1">PENYETOKNYA ID ANOMALI</p>
      </header>

      {/* Filter */}
      <FilterButtons activeFilter={activeFilter} onFilterChange={setActiveFilter} />

      {/* Products Grid */}
      <div className="grid grid-cols-2 gap-3 px-3 pb-6">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onBuy={handleBuy}
          />
        ))}
      </div>

      {/* Empty state */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          Tidak ada produk untuk filter ini
        </div>
      )}

      {/* Payment Modal */}
      <PaymentModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  )
}
