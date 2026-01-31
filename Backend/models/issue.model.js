import mongoose from "mongoose";
const { Schema } = mongoose;

const IssueSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    unique: true,
  },
  description: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["open", "closed"],
    default: "open",
  },
  repository: {
    required: true,
    type: Schema.Types.ObjectId,
    ref: "Repository",
  },
});

export const Issue = mongoose.model("Issue", IssueSchema);
