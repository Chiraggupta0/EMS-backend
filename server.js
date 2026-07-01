const express = require("express");

const cors = require("cors");

const app = express();
const mongoose = require("mongoose");
const employeeRoutes = require("./routes/employeeRoutes");

const loggerMiddleware = require("./middleware/loggerMiddleware");


// Middleware

app.use(cors());

app.use(express.json());

app.use(loggerMiddleware);


// Routes

app.use("/employees", employeeRoutes);


app.get("/", (req, res) => {

  res.send("Employee Management API Running");

});

mongoose.connect(
  "mongodb+srv://Chirag:chirag1@cluster0.9bel9qn.mongodb.net/ems?retryWrites=true&w=majority&appName=Cluster0"
)
.then(()=>{
  console.log("connected to MongoDB");
})
.catch((err)=>{
  console.log(err);
})
app.listen(5100, () => {

  console.log("Server Running on Port 5100");

});