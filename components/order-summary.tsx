"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useAppStore } from "@/lib/store"

interface OrderSummaryProps {
  onCheckout?: () => void
}

export function OrderSummary({ onCheckout }: OrderSummaryProps) {
  const { cart, getCartTotal } = useAppStore()

  const subtotal = getCartTotal()
  const deliveryFee = subtotal > 20 ? 0 : 2.99
  const total = subtotal + deliveryFee

  if (cart.length === 0) return null

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle>Récapitulatif de commande</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Sous-total</span>
            <span>{subtotal.toFixed(2)}€</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Frais de livraison</span>
            <span className={deliveryFee === 0 ? "text-green-600" : ""}>
              {deliveryFee === 0 ? "Gratuit" : `${deliveryFee.toFixed(2)}€`}
            </span>
          </div>
          {subtotal < 20 && <p className="text-xs text-muted-foreground">Livraison gratuite à partir de 20€</p>}
        </div>

        <Separator />

        <div className="flex justify-between font-semibold text-lg">
          <span>Total</span>
          <span className="text-primary">{total.toFixed(2)}€</span>
        </div>

        <Button className="w-full h-12 text-lg" onClick={onCheckout}>
          Passer commande
        </Button>

        <p className="text-xs text-muted-foreground text-center">
          En passant commande, vous acceptez nos conditions générales de vente.
        </p>
      </CardContent>
    </Card>
  )
}
