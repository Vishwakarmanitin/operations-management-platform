import {
  createCustomer,
  findAllCustomers,
  findCustomerById,
  updateCustomer,
  softDeleteCustomer,
} from "../repositories/customerRepository";
import { AppError } from "../utils/AppError";

export const addCustomer = async (data: {
  name: string;
  email: string;
  phone?: string;
  address?: string;
}) => {
  return createCustomer(data);
};

export const getCustomers = async () => {
  return findAllCustomers();
};

export const getCustomer = async (id: string) => {
  const customer = await findCustomerById(id);

  if (!customer) {
    throw new AppError("Customer not found", 404);
  }

  return customer;
};

export const editCustomer = async (
  id: string,
  data: {
    name?: string;
    email?: string;
    phone?: string;
    address?: string;
  }
) => {
  await getCustomer(id);
  return updateCustomer(id, data);
};

export const removeCustomer = async (id: string) => {
  await getCustomer(id);
  await softDeleteCustomer(id);
};