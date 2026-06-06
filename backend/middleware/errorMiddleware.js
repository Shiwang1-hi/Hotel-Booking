const errorHandler = (err, req, res, next) => {
  console.error("🔥 FULL ERROR:", err);   // show full error
  console.error("🔥 MESSAGE:", err.message);

  res.status(500).json({
    message: err.message || "Server Error",
  });
};

export default errorHandler;