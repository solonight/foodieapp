"use client"

import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAppStore } from "@/lib/store"
import Link from "next/link"

export function CartSummary() {
  const { getCartItemCount, getCartTotal } = useAppStore()
  const itemCount = getCartItemCount()
  const total = getCartTotal()

  if (itemCount === 0) return null

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 max-w-md mx-auto">
      <Link href="/cart">
        <Button className="w-full h-14 text-lg font-semibold shadow-lg hover:shadow-xl transition-shadow">
          <ShoppingCart className="h-5 w-5 mr-2" />
          Voir le panier ({itemCount}) • {total.toFixed(2)}€
        </Button>
      </Link>
    </div>
  )
}
