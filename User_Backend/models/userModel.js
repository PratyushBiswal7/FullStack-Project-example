import mongoose from "mongoose";

const MERNUser = mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
  },

  email: {
    type: String,
    required: [true, "Email is required"],
    unique: [true, "Email already exists"],
  },

  city: {
    type: String,
    required: [true, "City is required"],
  },
});

export default mongoose.model("MERNUser", MERNUser);
