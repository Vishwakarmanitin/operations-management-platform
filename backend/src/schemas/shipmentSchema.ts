import { z } from "zod";

const shipmentStatusSchema = z.enum([
  "PENDING",
  "PROCESSING",
  "SHIPPED",
  "IN_TRANSIT",
  "DELIVERED",
  "CANCELLED",
]);

export const createShipmentSchema = z.object({
  trackingNo: z.string().min(3, "Tracking number is required"),
  description: z.string().optional(),
  customerId: z.string().uuid("Invalid customer ID"),
});

export const updateShipmentSchema = z.object({
  status: shipmentStatusSchema,
});