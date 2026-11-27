export const student = (req, res) => {
  res.send("This is student page");
};

export const getStudentById = (req, res) => {
  res.send("studentId: " + req.params.id);
};
