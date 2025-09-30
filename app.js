const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const announcementsRouter = require("./routes/announcements");
const quizzesRouter = require("./routes/quizzes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(morgan("dev"));
app.use(cors());
app.use(express.json());

app.use("/api/announcements", announcementsRouter);
app.use("/api/quizzes", quizzesRouter);

app.get("/", (req, res) => res.send("API is running"));

app.use((req, res) =>
  res.status(404).json({ success: false, message: "Route not found" })
);
app.use(errorHandler);


module.exports = app;
