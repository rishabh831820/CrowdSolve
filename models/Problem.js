import mongoose from "mongoose";

const suggestionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false } 
);

const problemSchema = new mongoose.Schema(
  {
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    
    image: {
      type: String,
      required: false,
    },
    description: {
      type: String,
      required: true,
    },
    suggestions: [suggestionSchema],
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Problem", problemSchema);
