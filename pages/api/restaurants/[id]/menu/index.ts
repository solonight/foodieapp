// import { NextResponse } from "next/server"

// const EXTERNAL_API_URL = "https://fakerestaurantapi.runasp.net/api/Restaurant"

// export async function GET(request: Request, { params }: { params: { id: string } }) {
//   try {
//     console.log("[v0] Server: Fetching menu for restaurant id:", params.id)

//     const response = await fetch(`${EXTERNAL_API_URL}/${params.id}/menu`, {
//       headers: {
//         "Content-Type": "application/json",
//       },
//     })

//     if (!response.ok) {
//       if (response.status === 404) {
//         return NextResponse.json({ error: "Menu not found" }, { status: 404 })
//       }
//       throw new Error(`HTTP error! status: ${response.status}`)
//     }

//     const data = await response.json()
//     console.log("[v0] Server: Menu data received for restaurant", params.id)

//     return NextResponse.json(data)
//   } catch (error) {
//     console.error("[v0] Server: Error fetching menu:", error)
//     return NextResponse.json({ error: "Failed to fetch menu" }, { status: 500 })
//   }
// }









// import type { NextApiRequest, NextApiResponse } from "next";

// const EXTERNAL_API_BASE = "https://fakerestaurantapi.runasp.net/api/Restaurant";

// export default async function handler(req: NextApiRequest, res: NextApiResponse) {
//   const { id } = req.query;

//   if (!id || typeof id !== "string") {
//     return res.status(400).json({ error: "Missing or invalid restaurant ID" });
//   }

//   try {
//     const response = await fetch(`${EXTERNAL_API_BASE}/${id}/menu`, {
//       headers: { "Content-Type": "application/json" },
//     });

//     if (!response.ok) {
//       if (response.status === 404) {
//         return res.status(404).json({ error: "Menu not found" });
//       }
//       throw new Error(`HTTP error! status: ${response.status}`);
//     }

//     const data = await response.json();

//     // Transform the menu data to your app's expected format
//     const menu = (Array.isArray(data) ? data : [data]).map((item: any) => ({
//       id: item.menuItemID?.toString() || Math.random().toString(),
//       name: item.itemName || "Menu Item",
//       description: item.description || "Délicieux plat",
//       price: item.price || 12.99,
//       image: `/placeholder.svg?height=200&width=300&query=${encodeURIComponent(item.itemName || "food")}`,
//       category: item.category || "Plats principaux",
//       restaurantId: id,
//     }));

//     return res.status(200).json(menu);
//   } catch (error) {
//     return res.status(500).json({ error: "Failed to fetch menu" });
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
    const url = `${EXTERNAL_API_BASE}/${id}/menu`;
    const response = await fetch(url, {
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
      const text = await response.text();
      console.error(`Menu fetch failed: ${response.status} ${response.statusText} - ${text}`);
      if (response.status === 404) {
        return res.status(404).json({ error: "Menu not found" });
      }
      return res.status(response.status).json({ error: `External API error: ${response.status}` });
    }

    const data = await response.json();

    // Use the image from the API response if available
    const menu = (Array.isArray(data) ? data : [data]).map((item: any) => ({
      id: item.menuItemID?.toString() || Math.random().toString(),
      name: item.itemName || "Menu Item",
      description: item.description || "Délicieux plat",
      price: item.price || 12.99,
      image: item.image || "/placeholder.svg", // Use API image, fallback to placeholder if missing
      category: item.category || "Plats principaux",
      restaurantId: id,
    }));

    return res.status(200).json(menu);
  } catch (error: any) {
    console.error("API handler error:", error);
    return res.status(500).json({ error: "Failed to fetch menu", details: error?.message });
  }
}