import Link from "next/link"
import { ArrowLeft, ShoppingBag } from "lucide-react"
import { Header } from "@/components/header"
import { CartItemComponent } from "@/components/cart-item"
import { OrderSummary } from "@/components/order-summary"
import { Button } from "@/components/ui/button"
import { useAppStore } from "@/lib/store"
import { useRouter } from "next/navigation"

export default function CartPage() {
  const { cart, clearCart, getCartItemCount } = useAppStore()
  const router = useRouter()
  const itemCount = getCartItemCount()

  const handleCheckout = () => {
    // Simulate order placement
    alert("Commande passée avec succès ! Vous recevrez une confirmation par email.")
    clearCart()
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Continuer mes achats
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="font-playfair text-3xl font-bold text-foreground">Mon panier</h1>
              <p className="text-muted-foreground">
                {itemCount === 0 ? "Votre panier est vide" : `${itemCount} article${itemCount > 1 ? "s" : ""}`}
              </p>
            </div>
          </div>

          {cart.length === 0 ? (
            /* Empty Cart State */
            <div className="text-center py-16">
              <div className="space-y-6">
                <div className="mx-auto w-24 h-24 bg-muted rounded-full flex items-center justify-center">
                  <ShoppingBag className="h-12 w-12 text-muted-foreground" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-playfair text-2xl font-semibold">Votre panier est vide</h2>
                  <p className="text-muted-foreground max-w-md mx-auto">
                    Découvrez nos délicieux restaurants et ajoutez vos plats préférés à votre panier.
                  </p>
                </div>
                <Link href="/">
                  <Button size="lg" className="gap-2">
                    <ShoppingBag className="h-5 w-5" />
                    Découvrir les restaurants
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            /* Cart Content */
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="font-semibold text-lg">Articles dans votre panier</h2>
                  <Button variant="outline" size="sm" onClick={clearCart}>
                    Vider le panier
                  </Button>
                </div>

                <div className="space-y-3">
                  {cart.map((item) => (
                    <CartItemComponent key={item.id} item={item} />
                  ))}
                </div>
              </div>

              <div className="lg:col-span-1">
                <OrderSummary onCheckout={handleCheckout} />
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
