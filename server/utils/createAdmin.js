import dotenv from "dotenv";
import connectDB from "../config/db.js";
import User from "../models/User.js";

dotenv.config();

// Usage: node utils/createAdmin.js your@email.com yourpassword
const [email, password, name = "Admin"] = process.argv.slice(2);

const run = async () => {
  if (!email || !password) {
    console.log("Please give an email and a password.");
    console.log("Example: node utils/createAdmin.js you@example.com mypassword123");
    process.exit(1);
  }

  if (password.length < 6) {
    console.log("The password must have at least 6 characters.");
    process.exit(1);
  }

  await connectDB();

  const existing = await User.findOne({ email: email.toLowerCase() });

  if (existing) {
    existing.password = password;
    await existing.save();
    console.log("Admin already existed, so the password was reset.");
  } else {
    await User.create({ name, email, password });
    console.log("Admin account created.");
  }

  process.exit(0);
};

run();