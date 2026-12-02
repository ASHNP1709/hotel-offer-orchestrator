import { Router } from "express";
import { Hotel } from "../types/hotel";

const router = Router();

// Mock hotel data returned by Supplier A.
const hotels: Hotel[] = [
  {
    name: "Taj Palace",
    price: 12000,
    supplier: "Supplier A",
    commissionPct: 10
  },
  {
    name: "The Oberoi",
    price: 15000,
    supplier: "Supplier A",
    commissionPct: 12
  },
  {
    name: "ITC Maurya",
    price: 11000,
    supplier: "Supplier A",
    commissionPct: 8
  }
];

router.get("/hotels", (req, res) => {
  res.status(200).json({
    supplier: "Supplier A",
    city: req.query.city || "delhi",
    hotels
  });
});

export default router;