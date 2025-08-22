// import { NextResponse } from "next/server"

// const EXTERNAL_API_URL = "https://fakerestaurantapi.runasp.net/api/Restaurant"

// export async function GET(request: Request, { params }: { params: { id: string } }) {
//   try {
//     console.log("[v0] Server: Fetching restaurant with id:", params.id)

//     const response = await fetch(`${EXTERNAL_API_URL}/${params.id}`, {
//       headers: {
//         "Content-Type": "application/json",
//       },
//     })

//     if (!response.ok) {
//       if (response.status === 404) {
//         return NextResponse.json({ error: "Restaurant not found" }, { status: 404 })
//       }
//       throw new Error(`HTTP error! status: ${response.status}`)
//     }

//     const data = await response.json()
//     console.log("[v0] Server: Restaurant data received")

//     return NextResponse.json(data)
//   } catch (error) {
//     console.error("[v0] Server: Error fetching restaurant:", error)
//     return NextResponse.json({ error: "Failed to fetch restaurant" }, { status: 500 })
//   }
// }



import type { NextApiRequest, NextApiResponse } from "next";

const EXTERNAL_API_BASE = "https://fakerestaurantapi.runasp.net/api/Restaurant";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (!id || typeof id !== "string") {
    return res.status(400).json({ error: "Missing or invalid restaurant ID" });
  }

  try {
    const url = `${EXTERNAL_API_BASE}/${id}`;
    const response = await fetch(url, {
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
      const text = await response.text();
      console.error(`Restaurant fetch failed: ${response.status} ${response.statusText} - ${text}`);
      if (response.status === 404) {
        return res.status(404).json({ error: "Restaurant not found" });
      }
      return res.status(response.status).json({ error: `External API error: ${response.status}` });
    }

    const data = await response.json();

    // Transform the restaurant data to your app's expected format
    const restaurant = {
      id: data.restaurantID?.toString() || id,
      name: data.restaurantName || "Restaurant",
      description: data.description || `Délicieux restaurant ${data.type || "international"}`,
      image: `/rest ${id}.jpg`, // Use your local image if available
      rating: data.rating || 4.5,
      deliveryTime: data.deliveryTime || "25-35 min",
      deliveryFee: data.deliveryFee || 2.99,
      cuisine: data.type || "International",
      address: data.address || "Adresse non disponible",
      parkingLot: data.parkingLot || false,
    };

    return res.status(200).json(restaurant);
  } catch (error: any) {
    console.error("API handler error:", error);
    return res.status(500).json({ error: "Failed to fetch restaurant", details: error?.message });
  }
}