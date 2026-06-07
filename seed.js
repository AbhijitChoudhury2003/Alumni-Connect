const mongoose = require("mongoose");
require("dotenv").config({ path: ".env.local" });

// Load models
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String,
  createdAt: { type: Date, default: Date.now },
});
const User = mongoose.models.User || mongoose.model("User", UserSchema);

const AlumniProfileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  company: String,
  jobTitle: String,
  experienceYears: Number,
  skills: [String],
  bio: String,
  mentorshipAvailable: Boolean,
  isVerified: Boolean,
});
const AlumniProfile = mongoose.models.AlumniProfile || mongoose.model("AlumniProfile", AlumniProfileSchema);

const JobSchema = new mongoose.Schema({
  title: String,
  company: String,
  location: String,
  description: String,
  requirements: [String],
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  isActive: Boolean,
  createdAt: { type: Date, default: Date.now },
});
const Job = mongoose.models.Job || mongoose.model("Job", JobSchema);

async function seedDatabase() {
  if (!process.env.MONGODB_URI) {
    console.error("Missing MONGODB_URI in .env.local");
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB!");

    // Clear existing
    console.log("Clearing existing data...");
    await User.deleteMany({});
    await AlumniProfile.deleteMany({});
    await Job.deleteMany({});

    // Create Admin
    const admin = await User.create({
      name: "Admin User",
      email: "admin@university.edu",
      password: "password123",
      role: "Admin",
    });

    // Create Alumni
    console.log("Creating alumni...");
    const alumni1 = await User.create({
      name: "Sarah Jenkins",
      email: "sarah.j@alumni.edu",
      password: "password123",
      role: "alumni",
    });
    await AlumniProfile.create({
      user: alumni1._id,
      company: "CloudCorp",
      jobTitle: "VP of Engineering",
      experienceYears: 10,
      skills: ["System Architecture", "Leadership", "Cloud Native"],
      bio: "Passionate about building scalable systems and mentoring the next generation.",
      mentorshipAvailable: true,
      isVerified: true,
    });

    const alumni2 = await User.create({
      name: "Marcus Chen",
      email: "marcus.c@alumni.edu",
      password: "password123",
      role: "alumni",
    });
    await AlumniProfile.create({
      user: alumni2._id,
      company: "FinTech Startup",
      jobTitle: "Senior Product Manager",
      experienceYears: 5,
      skills: ["Product Strategy", "Agile", "UX Design"],
      bio: "Transitioned from engineering to product. Happy to chat about career pivots.",
      mentorshipAvailable: true,
      isVerified: true,
    });

    const alumni3 = await User.create({
      name: "Elena Rodriguez",
      email: "elena.r@alumni.edu",
      password: "password123",
      role: "alumni",
    });
    await AlumniProfile.create({
      user: alumni3._id,
      company: "Acme Corp",
      jobTitle: "Lead Designer",
      experienceYears: 7,
      skills: ["UI/UX", "Figma", "Design Systems"],
      bio: "Creating beautiful and functional interfaces.",
      mentorshipAvailable: false,
      isVerified: true,
    });

    console.log("Creating student...");
    const student1 = await User.create({
      name: "Student One",
      email: "student@university.edu",
      password: "password123",
      role: "student",
    });

    // Create Jobs
    console.log("Creating jobs...");
    await Job.create({
      title: "Frontend Engineer Intern",
      company: "CloudCorp",
      location: "San Francisco, CA (Hybrid)",
      description: "Join our core platform team to build next-generation cloud management interfaces using React and Next.js.",
      requirements: ["React", "JavaScript", "CSS"],
      postedBy: alumni1._id,
      isActive: true,
    });

    await Job.create({
      title: "Product Designer",
      company: "Acme Corp",
      location: "New York, NY (Remote)",
      description: "Looking for an enthusiastic product designer to revamp our user portal.",
      requirements: ["Figma", "UX Research", "Prototyping"],
      postedBy: alumni3._id,
      isActive: true,
    });

    console.log("Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
