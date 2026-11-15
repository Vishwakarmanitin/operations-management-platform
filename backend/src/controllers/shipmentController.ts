import { Request, Response, NextFunction } from "express";
import {
  createShipmentSchema,
  updateShipmentSchema,
} from "../schemas/shipmentSchema";

import {
  addShipment,
  getShipments,
  getShipment,
  editShipmentStatus,
} from "../services/shipmentService";

export const create = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const validation = createShipmentSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        errors: validation.error.flatten().fieldErrors,
      });
      return;
    }

    const shipment = await addShipment(validation.data);

    res.status(201).json({
      success: true,
      message: "Shipment created successfully",
      data: shipment,
    });
  } catch (error) {
    next(error);
  }
};

export const list = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const shipments = await getShipments();

    res.status(200).json({
      success: true,
      data: shipments,
    });
  } catch (error) {
    next(error);
  }
};

export const getById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const shipment = await getShipment(req.params.id as string);

    res.status(200).json({
      success: true,
      data: shipment,
    });
  } catch (error) {
    next(error);
  }
};

export const updateStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const validation = updateShipmentSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        errors: validation.error.flatten().fieldErrors,
      });
      return;
    }

    const shipment = await editShipmentStatus(
      req.params.id as string,
      validation.data.status
    );

    res.status(200).json({
      success: true,
      message: "Shipment status updated successfully",
      data: shipment,
    });
  } catch (error) {
    next(error);
  }
};
