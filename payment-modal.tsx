"use client"

import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import type { Product } from "@/lib/data"
import { WHATSAPP_NUMBER } from "@/lib/data"

interface PaymentModalProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
}

export function PaymentModal({ product, isOpen, onClose }: PaymentModalProps) {
  if (!isOpen || !product) return null

  const copyNumber = async () => {
    await navigator.clipboard.writeText(WHATSAPP_NUMBER)
    alert("Nomor berhasil disalin")
  }

  const confirmPayment = () => {
    const text = `Halo admin, saya sudah transfer\nID: ${product.id}\nHarga: Rp ${product.harga.toLocaleString("id-ID")}`
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`)
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed bottom-0 left-0 right-0 bg-card p-5 rounded-t-2xl z-50 animate-in slide-in-from-bottom duration-300">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-foreground">Pembayaran QRIS</h3>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* QR Code placeholder - replace with actual QR */}
        <div className="bg-white rounded-xl p-4 mb-4 flex items-center justify-center">
          <div className="text-center">
            <div className="w-48 h-48 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-2">
              <span className="text-gray-400 text-sm">QR Code</span>
            </div>
            <p className="text-gray-600 text-sm">Scan untuk pembayaran</p>
          </div>
        </div>

        <div className="text-center mb-4 text-muted-foreground text-sm">
          ID: <span className="font-semibold text-foreground">{product.id}</span> • 
          Harga: <span className="font-semibold text-[color:var(--yellow)]">Rp {product.harga.toLocaleString("id-ID")}</span>
        </div>

        <div className="space-y-3">
          <Button
            onClick={copyNumber}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Salin No WA
          </Button>
          <Button
            onClick={confirmPayment}
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
          >
            Konfirmasi ke Admin
          </Button>
          <Button
            onClick={onClose}
            variant="secondary"
            className="w-full"
          >
            Kembali
          </Button>
        </div>
      </div>
    </>
  )
}
