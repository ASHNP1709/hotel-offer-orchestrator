import { Router } from "express";
import { searchHotels } from "../controllers/hotel.controller";

const router = Router();

// GET /api/hotels?city=delhi
router.get("/hotels", searchHotels);

export default router;