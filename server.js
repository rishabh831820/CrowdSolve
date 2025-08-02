import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import ProblemRouter from "./routes/ProblmeRoutes.js";
import AuthRoutes from "./routes/AuthRoutes.js";

const app = express();
app.use(express.json({ limit: '10mb' })); 
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(cors());

app.use("/auth", AuthRoutes);
app.use("/problems", ProblemRouter);

mongoose
  .connect("mongodb+srv://rishabh:rishabh@cluster0.9t5hnpx.mongodb.net/test01")
  .then(() => {
    console.log("Mongo connected successfully");
  })
  .catch((err) => {
    console.log("MongoDB connection error:", err);
  });

app.listen(8080, () => {
  console.log("Server is running on port 8080");
});
