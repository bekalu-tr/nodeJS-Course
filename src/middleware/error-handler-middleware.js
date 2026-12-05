const handleError = (err, req, res, next) => {
  if (err.code === 23505) {
    res.status(409).json({ message: "value alredy exist." });
  }
  if (err.code === 23503) {
    res.status(400).json({ message: "invalid references." });
  }
  if (err.code === 23502) {
    res.status(400).json({ message: "required value missing." });
  }

  console.log(err);
  res.status(500).json({ message: err.message || "Internal server error." });
};

export default handleError;
