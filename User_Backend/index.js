import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import "dotenv/config";
import UserRouter from "./routes/userRoute.js";
import mongoConnection from "./database/mongo.js";

const app = express();

const port = process.env.PORT;

mongoConnection();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(UserRouter);

// const newUser = await MERNUser.create([
//   {
//     name: "Pratyush",
//     email: "biswalpratyush40@gmail.com",
//     city: "Jajpur Road",
//   },
//   {
//     name: "Kalpana",
//     email: "kalpanabiswas411@gmail.com",
//     city: "Kendrapara",
//   },
// ]);

app.get("/", (req, res) => {
  res.send("<h1>Practice of fullstack project<h1/>");
});

app.listen(port, () =>
  console.log("server is running on http://localhost:" + port)
);
