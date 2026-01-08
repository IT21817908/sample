/*const express = require("express");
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
*/

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const namesRouter = require("./routes/names");

require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/names", namesRouter);

// MongoDB connection
const uri = process.env.MONGO_URI;
mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.error(err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
