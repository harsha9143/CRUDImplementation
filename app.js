const express = require("express");
const courseRouter = require("./routes/courseRouter");
const studentRouter = require("./routes/studentRouter");

const app = express();

app.use("/", (req, res, next) => {
  console.log("Middleware 1");
  if (req.url !== "/") {
    return next();
  }
  res.send("<h1>Welcome to the Student & Course Portal API!</h1>");
});

app.use("/students", studentRouter);
app.use("/courses", courseRouter);

app.use((req, res, next) => {
  res.status(404).send("<h1>404 - Page not Found</h1>");
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`connection eshtablished successfylly http://localhost:${PORT}`);
});
