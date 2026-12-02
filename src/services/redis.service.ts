import Redis from "ioredis";
import { env } from "../config/env";
import { Hotel } from "../types/hotel";

// Create a reusable Redis connection.
const redis = new Redis(env.REDIS_URL);

// Generate a Redis key for each city.
function getHotelKey(city: string): string {
  return `hotels:${city.toLowerCase()}`;
}

// Save deduplicated hotel offers in Redis.
export async function saveHotelsToRedis(
  city: string,
  hotels: Hotel[]
): Promise<void> {
  const key = getHotelKey(city);

  // Remove previous results for this city.
  await redis.del(key);

  if (hotels.length === 0) {
    return;
  }

  // Store hotel JSON as members, with price as the score.
  const entries = hotels.flatMap((hotel) => [
    hotel.price,
    JSON.stringify(hotel)
  ]);

  await redis.zadd(key, ...entries);
}

// Retrieve hotels using Redis price filtering.
export async function getHotelsFromRedis(
  city: string,
  minPrice?: number,
  maxPrice?: number
): Promise<Hotel[]> {
  const key = getHotelKey(city);

  const min = minPrice ?? "-inf";
  const max = maxPrice ?? "+inf";

  const results = await redis.zrangebyscore(key, min, max);

  return results.map((item) => JSON.parse(item) as Hotel);
}