import { proxyActivities } from "@temporalio/workflow";
import type * as activities from "../activities/supplier.activities";
import type { Hotel } from "../types/hotel";

// Register Temporal Activities.
const {
  getSupplierAHotels,
  getSupplierBHotels,
  saveHotels
} = proxyActivities<typeof activities>({
  startToCloseTimeout: "30 seconds"
});

// Main hotel search workflow.
export async function hotelSearchWorkflow(
  city: string
): Promise<Hotel[]> {

  // Fetch both suppliers in parallel.
  const [supplierAHotels, supplierBHotels] = await Promise.all([
    getSupplierAHotels(city),
    getSupplierBHotels(city)
  ]);

  // Combine supplier responses.
  const allHotels = [
    ...supplierAHotels,
    ...supplierBHotels
  ];

  // Deduplicate hotels and select the cheapest offer.
  const hotelMap = new Map<string, Hotel>();

  for (const hotel of allHotels) {
    const existingHotel = hotelMap.get(hotel.name);

    if (!existingHotel || hotel.price < existingHotel.price) {
      hotelMap.set(hotel.name, hotel);
    }
  }

  const finalHotels = Array.from(hotelMap.values());

  // Save the final results in Redis.
  await saveHotels(city, finalHotels);

  return finalHotels;
}