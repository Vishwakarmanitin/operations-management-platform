
import { apiRequest } from "./api";
import type { Customer, Shipment } from "../types";

export const getDashboardData = async () => {
  const [customersResponse, shipmentsResponse] = await Promise.all([
    apiRequest<Customer[]>("/customers"),
    apiRequest<Shipment[]>("/shipments"),
  ]);

  return {
    customers: customersResponse.data,
    shipments: shipmentsResponse.data,
  };
};
