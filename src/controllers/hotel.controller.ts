import { Request, Response } from "express";
import { getTemporalClient } from "../services/temporal-client.service";
import { hotelSearchWorkflow } from "../workflows/hotel.workflow";
import { getHotelsFromRedis } from "../services/redis.service";

export async function searchHotels(req: Request, res: Response) {
  try {
    const city = String(req.query.city || "delhi");

    // Read optional price filters.
    const minPrice = req.query.minPrice !== undefined
      ? Number(req.query.minPrice)
      : undefined;

    const maxPrice = req.query.maxPrice !== undefined
      ? Number(req.query.maxPrice)
      : undefined;

    // Validate price filters.
    if (
      (minPrice !== undefined && (!Number.isFinite(minPrice) || minPrice < 0)) ||
      (maxPrice !== undefined && (!Number.isFinite(maxPrice) || maxPrice < 0))
    ) {
      return res.status(400).json({
        success: false,
        message: "Price filters must be valid non-negative numbers"
      });
    }

    if (
      minPrice !== undefined &&
      maxPrice !== undefined &&
      minPrice > maxPrice
    ) {
      return res.status(400).json({
        success: false,
        message: "minPrice cannot be greater than maxPrice"
      });
    }

    // Start the Temporal Workflow.
    const client = await getTemporalClient();

    await client.workflow.execute(hotelSearchWorkflow, {
      taskQueue: "hotel-search",
      workflowId: `hotel-search-${city}-${Date.now()}`,
      args: [city]
    });

    // Retrieve results from Redis using price filters.
    const hotels = await getHotelsFromRedis(
      city,
      minPrice,
      maxPrice
    );

    return res.status(200).json({
      success: true,
      city,
      count: hotels.length,
      filters: {
        minPrice: minPrice ?? null,
        maxPrice: maxPrice ?? null
      },
      hotels
    });

  } catch (error) {
    console.error("Hotel search failed:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch hotel offers"
    });
  }
}