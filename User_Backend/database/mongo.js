import mongoose from "mongoose";
import "dotenv/config";

const mongoURI = process.env.mongoDB_URL;

const mongoConnection = () => {
  mongoose.connect(mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  const db = mongoose.connection;

  db.on("error", (error) => console.log(error));
  db.once("open", () => console.log("Database connected..."));
};

export default mongoConnection;
