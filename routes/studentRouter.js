const students = [
  { id: 1, name: "Alice" },

  { id: 2, name: "Bob" },

  { id: 3, name: "Charlie" },
];

const express = require("express");

const studentRouter = express.Router();

studentRouter.get("/", (req, res, next) => {
  let str = "Students: ";
  students.forEach((student) => {
    str += student.name + ", ";
  });
  str = str.slice(0, -2);
  res.send(`<h1>Here is the list of students</h1><h2>${str}</h2>`);
});

studentRouter.get("/:id", (req, res, next) => {
  const stuId = req.params.id;
  const [student] = students.filter((student) => student.id === Number(stuId));
  if (!student) {
    return res.send("<h1>Student not found</h1>");
  }
  res.send(`<h1>Student: ${student.name}</h1>`);
});

module.exports = studentRouter;
