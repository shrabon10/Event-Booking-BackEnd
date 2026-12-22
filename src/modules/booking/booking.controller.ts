import type { NextFunction, Request, Response } from "express";
import { bookingService } from "./booking.service";
import sendResponse from "../../utils/sendReponse";

const bookTickets = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await bookingService.bookTickets(req.user!.id, req.body);
    sendResponse(res, {
        statusCode: 201,
        success: true,
        message: "Tickets booked successfully",
        data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getUserBookings = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await bookingService.getUserBookings(req.user!.id);
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Bookings retrieved successfully",
            data: result,
        });
        } catch (error) {
              next(error);
    }
};

const cancelBooking = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const bookingId = Number(req.params.id);
    const result = await bookingService.cancelBooking(bookingId, req.user!.id);
    sendResponse(res, {
        statusCode: 200,
        success: true,
        message: "Booking cancelled successfully",
        data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const bookingController = {
  bookTickets,
  getUserBookings,
  cancelBooking,
};
