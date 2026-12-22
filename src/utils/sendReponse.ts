import type { Response } from "express";

type TResponse<T> = {
  statusCode: number;
  success: boolean;
  message?: string;
  data?: T;
  errors?: Array<{ field: string; message: string }>;
};

const sendResponse = <T>(res: Response, data: TResponse<T>) => {
  const payload: {
    success: boolean;
    message: string;
    data?: T;
    errors?: Array<{ field: string; message: string }>;
  } = {
    success: data.success,
    message: data.message || "Request processed",
  };

  if (data.success) {
    payload.data = data.data;
  } else if (data.errors && data.errors.length > 0) {
    payload.errors = data.errors;
  }

  res.status(data.statusCode).json(payload);
};

export default sendResponse;
