// if route not found return message "not found /urlName"
const notFoundMiddleware = (req, res, next) => {
  res.status(404);

  const error = new Error(
    `Not Found - ${req.originalUrl}`
  );

  next(error);
};

export default notFoundMiddleware; 
// اذا ال route غير موجود برد /api/abc