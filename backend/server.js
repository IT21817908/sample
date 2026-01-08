const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const nameRoutes = require("./routes/nameRoutes");

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb+srv://admin:admin@cluster0.cn78zug.mongodb.net/sample?retryWrites=true&w=majority")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));


app.use("/api/names", nameRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});