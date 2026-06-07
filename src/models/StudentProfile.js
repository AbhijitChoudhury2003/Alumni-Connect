import mongoose from "mongoose";

const StudentProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  university: {
    type: String,
    default: "",
  },
  major: {
    type: String,
    default: "",
  },
  graduationYear: {
    type: Number,
  },
  skills: {
    type: [String],
    default: [],
  },
  bio: {
    type: String,
    default: "",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.StudentProfile || mongoose.model("StudentProfile", StudentProfileSchema);
