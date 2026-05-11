const path = require("path");
const express = require("express");

const app = express();
const homeRoutes = require("./routes/home");
const userRoutes = require("./routes/user");

app.use(express.static(path.join(__dirname, "public")));

app.use(homeRoutes);
app.use("/user", userRoutes);

app.listen(3000);
