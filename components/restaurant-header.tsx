"use client"

import Image from "next/image"
import { ArrowLeft, Star, Clock, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import type { Restaurant } from "@/lib/store"
import { getRestaurantImage } from "@/lib/image-generator"

interface RestaurantHeaderProps {
  restaurant: Restaurant
}

export function RestaurantHeader({ restaurant }: RestaurantHeaderProps) {
  return (
    <div className="relative">
      {/* Hero Image */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <Image
          src={restaurant.image || getRestaurantImage(restaurant.name, restaurant.cuisine)}
          alt={restaurant.name}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />

        {/* Back Button */}
        <div className="absolute top-4 left-4">
          <Link href="/">
            <Button variant="secondary" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Retour
            </Button>
          </Link>
        </div>

        {/* Cuisine Badge */}
        <div className="absolute top-4 right-4">
          <Badge variant="secondary" className="bg-white/90 text-foreground">
            {restaurant.cuisine}
          </Badge>
        </div>
      </div>

      {/* Restaurant Info */}
      <div className="bg-background border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="space-y-4">
            <div>
              <h1 className="font-playfair text-3xl md:text-4xl font-bold text-foreground">{restaurant.name}</h1>
              <p className="text-muted-foreground mt-2 text-lg">{restaurant.description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                <span className="font-medium text-foreground">{restaurant.rating.toFixed(1)}</span>
                <span className="text-muted-foreground">(200+ avis)</span>
              </div>

              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-5 w-5" />
                <span>{restaurant.deliveryTime}</span>
              </div>

              <div className="flex items-center gap-2 text-muted-foreground">
                <Truck className="h-5 w-5" />
                <span>Livraison {restaurant.deliveryFee}€</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
