"use client";

import { Header } from "@/components/header";
import { RestaurantList } from "@/components/restaurant-list";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Hero Section */}
          <section className="text-center space-y-4">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-foreground">
              Découvrez les meilleurs
              <span className="text-primary"> restaurants</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Commandez vos plats préférés et faites-vous livrer rapidement chez
              vous
            </p>
          </section>

          {/* Restaurants Section */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-playfair text-2xl font-semibold">
                Restaurants près de chez vous
              </h2>
              <div className="text-sm text-muted-foreground">
                Livraison disponible
              </div>
            </div>

            <RestaurantList />
          </section>
        </div>
      </main>
    </div>
  );
}
