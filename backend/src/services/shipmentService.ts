import { getIO } from "../config/socket";
import {
  createShipment,
  findAllShipments,
  findShipmentById,
  updateShipmentStatus,
} from "../repositories/shipmentRepository";

import { findCustomerById } from "../repositories/customerRepository";
import { AppError } from "../utils/AppError";

export const addShipment = async (data: {
  trackingNo: string;
  description?: string;
  customerId: string;
}) => {
  const customer = await findCustomerById(data.customerId);

  if (!customer) {
    throw new AppError("Customer not found", 404);
  }

  return createShipment(data);
};

export const getShipments = async () => {
  return findAllShipments();
};

export const getShipment = async (id: string) => {
  const shipment = await findShipmentById(id);

  if (!shipment) {
    throw new AppError("Shipment not found", 404);
  }

  return shipment;
};



export const editShipmentStatus = async (
  id: string,
  status:
    | "PENDING"
    | "PROCESSING"
    | "SHIPPED"
    | "IN_TRANSIT"
    | "DELIVERED"
    | "CANCELLED"
) => {
  await getShipment(id);

  const updatedShipment = await updateShipmentStatus(id, status);

  getIO().emit("shipment_status_changed", {
    shipmentId: updatedShipment.id,
    status: updatedShipment.status,
  });

  return updatedShipment;
};
