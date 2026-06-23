class ApiError extends Error {
  constructor(message, statusCode) {
    super(message);

    this.message = message;
    this.statusCode = statusCode;
    this.success = false;

    Error.captureStackTrace(this, this.constructor);
  }
}

export default ApiError;
// حتى نقدر نعمل: throw new ApiError('User not found', 404); بدل من انو نعمل throw new Error('User not found'); 