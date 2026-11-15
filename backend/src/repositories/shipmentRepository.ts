import prisma from "../config/database";

export const createShipment = (data: {
  trackingNo: string;
  description?: string;
  customerId: string;
}) => {
  return prisma.shipment.create({
    data,
    include: {
      customer: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });
};

export const findAllShipments = () => {
  return prisma.shipment.findMany({
    include: {
      customer: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

export const findShipmentById = (id: string) => {
  return prisma.shipment.findUnique({
    where: { id },
    include: {
      customer: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });
};

export const updateShipmentStatus = (
  id: string,
  status:
    | "PENDING"
    | "PROCESSING"
    | "SHIPPED"
    | "IN_TRANSIT"
    | "DELIVERED"
    | "CANCELLED"
) => {
  return prisma.shipment.update({
    where: { id },
    data: { status },
    include: {
      customer: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  });
};