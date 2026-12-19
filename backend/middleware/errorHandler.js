// Small helper to make an error with a status code
function createError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

// Used when no API route matches
function notFound(req, res, next) {
  next(createError(404, "Route not found"));
}

// Every error in the app ends up here
function errorHandler(err, req, res, next) {
  let status = err.status || 500;
  let message = err.message;

  // PostgreSQL error codes
  if (err.code === "23505") {
    status = 400;
    message = "This name already exists";
  } else if (
    err.code === "23503" &&
    err.message.startsWith("update or delete")
  ) {
    status = 400;
    message = "Cannot delete: it is used by products";
  } else if (err.code === "23503") {
    status = 400;
    message = "Selected category or supplier does not exist";
  } else if (status === 500) {
    console.error(err);
    message = "Something went wrong on the server";
  }

  res.status(status).json({ message });
}

module.exports = { createError, notFound, errorHandler };
