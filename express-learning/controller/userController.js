export const user = (req, res) => {
  res.send("<h3>This user DashBoard.</h3>");
};

export const userById = (req, res) => {
  res.send("userId: " + req.params.id);
};
