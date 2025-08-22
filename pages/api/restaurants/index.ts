// import { NextResponse } from "next/server"

// const EXTERNAL_API_URL = "https://fakerestaurantapi.runasp.net/api/Restaurant"

// export async function GET() {
//   try {
//     console.log("[v0] Server: Fetching restaurants from external API...")

//     const response = await fetch(EXTERNAL_API_URL, {
//       headers: {
//         "Content-Type": "application/json",
//       },
//     })

//     if (!response.ok) {
//       throw new Error(`HTTP error! status: ${response.status}`)
//     }

//     const data = await response.json()
//     console.log("[v0] Server: External API response received")

//     return NextResponse.json(data)
//   } catch (error) {
//     console.error("[v0] Server: Error fetching restaurants:", error)
//     return NextResponse.json({ error: "Failed to fetch restaurants" }, { status: 500 })
//   }
// }
import type { NextApiRequest, NextApiResponse } from "next";

const EXTERNAL_API_URL = "https://fakerestaurantapi.runasp.net/api/Restaurant";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
  try {
    const response = await fetch(EXTERNAL_API_URL, {
      headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch restaurants" });
  }
}