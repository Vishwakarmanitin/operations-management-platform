import prisma from "../config/database";

export const createCustomer = (data: {
  name: string;
  email: string;
  phone?: string;
  address?: string;
}) => {
  return prisma.customer.create({
    data,
  });
};

export const findAllCustomers = () => {
  return prisma.customer.findMany({
    where: {
      deletedAt: null,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const findCustomerById = (id: string) => {
  return prisma.customer.findFirst({
    where: {
      id,
      deletedAt: null,
    },
  });
};

export const updateCustomer = (
  id: string,
  data: {
    name?: string;
    email?: string;
    phone?: string;
    address?: string;
  }
) => {
  return prisma.customer.update({
    where: { id },
    data,
  });
};

export const softDeleteCustomer = (id: string) => {
  return prisma.customer.update({
    where: { id },
    data: {
      deletedAt: new Date(),
    },
  });
};