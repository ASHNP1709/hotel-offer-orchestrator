import { Router } from "express";
import { Hotel } from "../types/hotel";

const router = Router();

// Mock hotel data returned by Supplier B.
const hotels: Hotel[] = [
  {
    name: "Taj Palace",
    price: 10500,
    supplier: "Supplier B",
    commissionPct: 9
  },
  {
    name: "The Leela Palace",
    price: 18000,
    supplier: "Supplier B",
    commissionPct: 15
  },
  {
    name: "ITC Maurya",
    price: 11500,
    supplier: "Supplier B",
    commissionPct: 10
  }
];

router.get("/hotels", (req, res) => {
  res.status(200).json({
    supplier: "Supplier B",
    city: req.query.city || "delhi",
    hotels
  });
});

export default router;