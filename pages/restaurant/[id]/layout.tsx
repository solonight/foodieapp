import type React from "react"
import { CartSummary } from "@/components/cart-summary"

export default function RestaurantLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {children}
      <CartSummary />
    </>
  )
}
