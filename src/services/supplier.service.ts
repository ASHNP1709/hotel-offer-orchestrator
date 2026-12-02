
import axios from "axios";
import { Hotel } from "../types/hotel";

const SUPPLIER_A_URL =
  process.env.SUPPLIER_A_URL ||
  "http://localhost:3000/supplierA/hotels";

const SUPPLIER_B_URL =
  process.env.SUPPLIER_B_URL ||
  "http://localhost:3000/supplierB/hotels";

export const fetchSupplierAHotels = async (
  city: string
): Promise<Hotel[]> => {
  const response = await axios.get(SUPPLIER_A_URL, {
    params: { city }
  });

  return response.data.hotels;
};

export const fetchSupplierBHotels = async (
  city: string
): Promise<Hotel[]> => {
  const response = await axios.get(SUPPLIER_B_URL, {
    params: { city }
  });

  return response.data.hotels;
};
