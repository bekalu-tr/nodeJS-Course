export const product = (req, res) => {
  res.send("Product DashBoard.");
};
export const productById = (req, res) => {
  res.send("ProductId: " + req.params.product);
};
