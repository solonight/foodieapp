"use client"

import React from "react"
import Image from "next/image"
import { Plus, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAppStore } from "@/lib/store"
import type { MenuItem } from "@/lib/store"
import { getMenuItemImage } from "@/lib/image-generator"

interface MenuItemProps {
  item: MenuItem
}

export const MenuItemCard = React.memo(function MenuItemCard({ item }: MenuItemProps) {
  const { cart, addToCart, updateCartItemQuantity } = useAppStore()

  const cartItem = cart.find((cartItem) => cartItem.id === item.id)
  const quantity = cartItem?.quantity || 0

  const handleAddToCart = React.useCallback(() => {
    addToCart(item)
  }, [addToCart, item])

  const handleUpdateQuantity = React.useCallback(
    (newQuantity: number) => {
      updateCartItemQuantity(item.id, newQuantity)
    },
    [updateCartItemQuantity, item.id],
  )

  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <CardContent className="p-0">
        <div className="flex gap-4 p-4">
          <div className="flex-1 space-y-2">
            <div className="space-y-1">
              <h3 className="font-semibold text-lg text-foreground">{item.name}</h3>
              <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-primary">{item.price.toFixed(2)}€</span>
                <Badge variant="outline" className="text-xs">
                  {item.category}
                </Badge>
              </div>

              <div className="flex items-center gap-2">
                {quantity > 0 ? (
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleUpdateQuantity(quantity - 1)}
                      className="h-8 w-8 p-0"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="font-medium min-w-[2rem] text-center">{quantity}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleUpdateQuantity(quantity + 1)}
                      className="h-8 w-8 p-0"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <Button onClick={handleAddToCart} size="sm" className="gap-1">
                    <Plus className="h-4 w-4" />
                    Ajouter
                  </Button>
                )}
              </div>
            </div>
          </div>

          <div className="relative w-24 h-24 flex-shrink-0">
            <Image
              src={item.image || getMenuItemImage(item.name, item.category)}
              alt={item.name}
              fill
              className="object-cover rounded-md"
              sizes="96px"
              loading="lazy"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
})
