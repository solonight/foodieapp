import React, { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { Header } from "@/components/header"
import { RestaurantHeader } from "@/components/restaurant-header"
import { MenuSection } from "@/components/menu-section"
import { RestaurantHeaderSkeleton, MenuItemSkeleton } from "@/components/loading-skeleton"
import { ErrorBoundary } from "@/components/error-boundary"
import { api } from "@/lib/api"
import { AlertCircle, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { Restaurant } from "@/lib/store"

export default function RestaurantPage() {
  const params = useParams()
  const restaurantId = params.id as string

  const [restaurant, setRestaurant] = useState<Restaurant | null>(null)
  const [menu, setMenu] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [menuLoading, setMenuLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [menuError, setMenuError] = useState<string | null>(null)

  const fetchRestaurant = React.useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await api.getRestaurant(restaurantId)
      setRestaurant(data)
    } catch (err) {
      console.error("[v0] Failed to fetch restaurant:", err)
      setError(err instanceof Error ? err.message : "Une erreur est survenue")
    } finally {
      setLoading(false)
    }
  }, [restaurantId])

  const fetchMenu = React.useCallback(async () => {
    try {
      setMenuLoading(true)
      setMenuError(null)
      const menuData = await api.getMenu(restaurantId)
      setMenu(menuData || [])
    } catch (err) {
      console.error("[v0] Failed to fetch menu:", err)
      setMenuError(err instanceof Error ? err.message : "Erreur lors du chargement du menu")
    } finally {
      setMenuLoading(false)
    }
  }, [restaurantId])

  useEffect(() => {
    if (restaurantId) {
      fetchRestaurant()
      fetchMenu()
    }
  }, [restaurantId, fetchRestaurant, fetchMenu])

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <RestaurantHeaderSkeleton />
        <main className="container mx-auto px-4 py-8">
          <div className="space-y-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="space-y-4">
                <div className="h-8 bg-muted rounded w-48" />
                <div className="space-y-3">
                  {Array.from({ length: 3 }).map((_, j) => (
                    <MenuItemSkeleton key={j} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    )
  }

  if (error || !restaurant) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <Alert variant="destructive" className="max-w-md mx-auto">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="flex items-center justify-between">
              <span>{error || "Restaurant non trouvé"}</span>
              <Button variant="outline" size="sm" onClick={fetchRestaurant} className="ml-4 bg-transparent">
                <RefreshCw className="h-4 w-4 mr-1" />
                Réessayer
              </Button>
            </AlertDescription>
          </Alert>
        </div>
      </div>
    )
  }

  const menuByCategory = menu.reduce(
    (acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = []
      }
      acc[item.category].push(item)
      return acc
    },
    {} as Record<string, typeof menu>,
  )

  const categories = Object.keys(menuByCategory)

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background">
        <Header />

        <RestaurantHeader restaurant={restaurant} />

        <main className="container mx-auto px-4 py-8">
          <div className="space-y-8">
            {menuLoading ? (
              <div className="space-y-8">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="space-y-4">
                    <div className="h-8 bg-muted rounded w-48" />
                    <div className="space-y-3">
                      {Array.from({ length: 3 }).map((_, j) => (
                        <MenuItemSkeleton key={j} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : menuError ? (
              <Alert variant="destructive" className="max-w-md mx-auto">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="flex items-center justify-between">
                  <span>{menuError}</span>
                  <Button variant="outline" size="sm" onClick={fetchMenu} className="ml-4 bg-transparent">
                    <RefreshCw className="h-4 w-4 mr-1" />
                    Réessayer
                  </Button>
                </AlertDescription>
              </Alert>
            ) : categories.length === 0 ? (
              <div className="text-center py-12">
                <div className="space-y-4">
                  <div className="text-6xl">📋</div>
                  <h3 className="text-xl font-semibold">Menu non disponible</h3>
                  <p className="text-muted-foreground">Ce restaurant n'a pas encore ajouté son menu.</p>
                </div>
              </div>
            ) : (
              categories.map((category) => (
                <MenuSection key={category} category={category} items={menuByCategory[category]} />
              ))
            )}
          </div>
        </main>
      </div>
    </ErrorBoundary>
  )
}
