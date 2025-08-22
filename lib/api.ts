import type { Restaurant } from "./store";

const API_BASE_URL = "/api";

// const transformRestaurantData = (apiData: any): Restaurant => {
//   return {
//     id: apiData.restaurantID?.toString() || Math.random().toString(),
//     name: apiData.restaurantName || "Restaurant",
//     description: `Délicieux restaurant ${apiData.type || "international"}`,
//     image: `/placeholder.svg?height=200&width=300&query=${encodeURIComponent(
//       apiData.restaurantName || "restaurant"
//     )}`,
//     rating: 4.0 + Math.random() * 1.0, // Random rating between 4.0-5.0
//     deliveryTime: "25-35 min",
//     deliveryFee: 2.99,
//     cuisine: apiData.type || "International",
//     menu: [], // Will be populated separately if needed
//     address: apiData.address || "Adresse non disponible",
//     parkingLot: apiData.parkingLot || false,
//   };
// };

const restaurantImages = [
  "/rest 1.png", "/rest 2.jpg", "/rest 3.jpg", "/rest 4.jpg", "/rest 5.jpg",
  "/rest 6.jpg", "/rest 7.jpg", "/rest 8.jpg", "/rest 9.jpg", "/rest 10.jpg",
  "/rest 11.jpg", "/rest 12.jpg", "/rest 13.jpg", "/rest 14.jpg", "/rest 15.jpg",
  "/rest 16.jpg", "/rest 17.jpg", "/rest 18.jpg", "/rest 19.jpg", "/rest 20.jpg",
  "/rest 21.jpg", "/rest 22.jpg", "/rest 23.jpg", "/rest 24.jpg", "/rest 25.jpg",
  "/rest 26.jpg", "/rest 27.jpg", "/rest 28.jpg", "/rest 29.jpg", "/rest 30.jpg",
  "/rest 31.jpg", "/rest 32.jpeg"
];

let imageIndex = 0;

const transformRestaurantData = (apiData: any): Restaurant => {
  // Cycle through images for each restaurant
  const image = restaurantImages[imageIndex % restaurantImages.length];
  imageIndex++;

  return {
    id: apiData.restaurantID?.toString() || Math.random().toString(),
    name: apiData.restaurantName || "Restaurant",
    description: `Délicieux restaurant ${apiData.type || "international"}`,
    image, // Use local image
    rating: 4.0 + Math.random() * 1.0,
    deliveryTime: "25-35 min",
    deliveryFee: 2.99,
    cuisine: apiData.type || "International",
    menu: [],
    address: apiData.address || "Adresse non disponible",
    parkingLot: apiData.parkingLot || false,
  };
};

const transformMenuData = (apiData: any) => {
  // Transform external API menu data to our internal format
  return {
    id: apiData.menuItemID?.toString() || Math.random().toString(),
    name: apiData.itemName || "Menu Item",
    description: apiData.description || "Délicieux plat",
    price: apiData.price || 12.99,
    image: `/placeholder.svg?height=200&width=300&query=${encodeURIComponent(
      apiData.itemName || "food"
    )}`,
    category: apiData.category || "Plats principaux",
    available: apiData.available !== false,
  };
};

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
  async getRestaurants(): Promise<Restaurant[]> {
    try {
      console.log("[v0] Fetching restaurants from internal API...");

      const response = await fetch(`${API_BASE_URL}/restaurants`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("[v0] API response received:", data.length, "restaurants");

      // Handle both array and single object responses
      const restaurants = Array.isArray(data) ? data : [data];

      return restaurants.map(transformRestaurantData);
    } catch (error) {
      console.error("[v0] Error fetching restaurants:", error);
      throw new Error("Erreur de connexion au serveur");
    }
  },

  async getRestaurant(id: string): Promise<Restaurant | null> {
    try {
      console.log("[v0] Fetching restaurant with id:", id);

      const response = await fetch(`${API_BASE_URL}/restaurants/${id}`);

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Restaurant non trouvé");
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("[v0] Restaurant data received");

      return transformRestaurantData(data);
    } catch (error) {
      console.error("[v0] Error fetching restaurant:", error);
      if (error instanceof Error && error.message === "Restaurant non trouvé") {
        throw error;
      }
      throw new Error("Erreur de connexion au serveur");
    }
  },

  async searchRestaurants(query: string): Promise<Restaurant[]> {
    try {
      await delay(800);

      // First get all restaurants, then filter locally
      // This is a fallback since we don't know if the API supports search
      const allRestaurants = await this.getRestaurants();

      return allRestaurants.filter(
        (restaurant) =>
          restaurant.name.toLowerCase().includes(query.toLowerCase()) ||
          restaurant.cuisine.toLowerCase().includes(query.toLowerCase()) ||
          restaurant.description.toLowerCase().includes(query.toLowerCase())
      );
    } catch (error) {
      console.error("[v0] Error searching restaurants:", error);
      throw new Error("Erreur de recherche");
    }
  },

  async getMenu(restaurantId: string) {
    try {
      console.log("[v0] Fetching menu for restaurant:", restaurantId);

      const response = await fetch(
        `${API_BASE_URL}/restaurants/${restaurantId}/menu`
      );

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Menu non trouvé");
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("[v0] Menu data received:", data.length || 0, "items");

      // Handle both array and single object responses
      const menuItems = Array.isArray(data) ? data : [data];

      return menuItems.map(transformMenuData);
    } catch (error) {
      console.error("[v0] Error fetching menu:", error);
      if (error instanceof Error && error.message === "Menu non trouvé") {
        throw error;
      }
      throw new Error("Erreur de connexion au serveur");
    }
  },
};
