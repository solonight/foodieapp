import React, { useEffect } from "react"
import { useAppStore } from "@/lib/store"
import { api } from "@/lib/api"
import { RestaurantCard } from "./restaurant-card"
import { RestaurantListSkeleton } from "./loading-skeleton"
import { ErrorBoundary } from "./error-boundary"
import { AlertCircle, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function RestaurantList() {
  const { restaurants, loading, error, setRestaurants, setLoading, setError } = useAppStore()

  const fetchRestaurants = React.useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await api.getRestaurants()
      setRestaurants(data)
    } catch (err) {
      console.error("[v0] Failed to fetch restaurants:", err)
      setError(err instanceof Error ? err.message : "Une erreur est survenue")
    } finally {
      setLoading(false)
    }
  }, [setRestaurants, setLoading, setError])

  useEffect(() => {
    fetchRestaurants()
  }, [fetchRestaurants])

  if (loading) {
    return <RestaurantListSkeleton />
  }

  if (error) {
    return (
      <div className="py-8">
        <Alert variant="destructive" className="max-w-md mx-auto">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="flex items-center justify-between">
            <span>{error}</span>
            <Button variant="outline" size="sm" onClick={fetchRestaurants} className="ml-4 bg-transparent">
              <RefreshCw className="h-4 w-4 mr-1" />
              Réessayer
            </Button>
          </AlertDescription>
        </Alert>
      </div>
    )
  }

  if (restaurants.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="space-y-4">
          <div className="text-6xl">🍽️</div>
          <h3 className="text-xl font-semibold">Aucun restaurant disponible</h3>
          <p className="text-muted-foreground">Nous travaillons à ajouter de nouveaux restaurants dans votre région.</p>
          <Button onClick={fetchRestaurants} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Actualiser
          </Button>
        </div>
      </div>
    )
  }

  return (
    <ErrorBoundary>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </ErrorBoundary>
  )
}
