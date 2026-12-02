import {
  fetchSupplierAHotels,
  fetchSupplierBHotels
} from "../services/supplier.service";

import { saveHotelsToRedis } from "../services/redis.service";
import { Hotel } from "../types/hotel";

// Fetch hotels from Supplier A.
export async function getSupplierAHotels(city: string): Promise<Hotel[]> {
  return await fetchSupplierAHotels(city);
}

// Fetch hotels from Supplier B.
export async function getSupplierBHotels(city: string): Promise<Hotel[]> {
  return await fetchSupplierBHotels(city);
}

// Save deduplicated hotels to Redis.
export async function saveHotels(
  city: string,
  hotels: Hotel[]
): Promise<void> {
  await saveHotelsToRedis(city, hotels);
}