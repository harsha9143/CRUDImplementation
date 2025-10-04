const courses = [
  { id: 1, name: "Frontend", description: "HTML, CSS, JS, React" },

  { id: 2, name: "Backend", description: "Node.js, Express, MongoDB" },
];

const express = require("express");

const courseRouter = express.Router();

courseRouter.get("/", (req, res, next) => {
  let str = "";
  courses.forEach((course) => {
    str += ", " + course.name;
  });
  str = str.slice(2, str.length);
  res.send(`<h1>Here is the list of courses</h1><h2>Courses: ${str}</h2>`);
});

courseRouter.get("/:id", (req, res, next) => {
  const courseId = req.params.id;
  const [course] = courses.filter((element) => element.id == Number(courseId));
  if (!course) {
    return res.send("<h1>Course not found</h1>");
  }
  res.send(
    `<h1>Course: ${course.name}, Description: ${course.description}</h1>`
  );
});

module.exports = courseRouter;
