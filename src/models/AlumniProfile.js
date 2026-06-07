import mongoose from "mongoose";

const AlumniProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  company: {
    type: String,
    default: "",
  },
  location: {
    type: String,
    default: "Global",
  },
  jobTitle: {
    type: String,
    default: "",
  },
  experienceYears: {
    type: Number,
    default: 0,
  },
  skills: {
    type: [String],
    default: [],
  },
  bio: {
    type: String,
    default: "",
  },
  mentorshipAvailable: {
    type: Boolean,
    default: false,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.AlumniProfile || mongoose.model("AlumniProfile", AlumniProfileSchema);
