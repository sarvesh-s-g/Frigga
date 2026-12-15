function notFound(req, res, next) {
  const error = new Error(`Not found: ${req.method} ${req.originalUrl}`);
  res.status(404);
  next(error);
}

function errorHandler(error, req, res, next) {
  const statusCode = res.statusCode >= 400 ? res.statusCode : 500;
  const message = error.name === 'ValidationError'
    ? Object.values(error.errors).map((item) => item.message).join(' ')
    : error.message || 'Internal server error.';

  if (statusCode >= 500) console.error(error);
  res.status(statusCode).json({ message });
}

module.exports = { notFound, errorHandler };
