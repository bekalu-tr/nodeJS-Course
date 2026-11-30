const products = [
  { id: 1, name: "Laptop", price: 45000, stock: 10 },
  { id: 2, name: "Mouse", price: 500, stock: 30 },
  { id: 3, name: "Keyboard", price: 1200, stock: 15 },
];

export const getMethod = (req, res) => {
  res.json(products);
};

export const postMethod = (req, res) => {
  const newProduct = req.body;
  products.push(newProduct);
  res.status(201).json(newProduct);
};

export const putMethod = (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((product) => product.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "product not found." });
  }
  products[index] = { id, ...req.body };
  res.json({ message: "product succesfully updated." });
};

export const deleteMethod = (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((product) => product.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "product not found." });
  }
  products.splice(index, 1);
  res.json({ message: "product succesfully deleted" });
};
