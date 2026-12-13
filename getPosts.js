import "dotenv/config";
import connectDB from "./db.js";
import Post from "./models/Post.js";
import User from "./models/User.js"; // Add this

const getPosts = async () => {
  try {
    await connectDB();

    const posts = await Post.find().populate("author");

    console.log(posts);

    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

getPosts();

// Task: Write a query to find users who:
// - Are older than 20.
// - Have either the role "admin" OR the role "user".
const users = await User.find({
  age: { $gt: 30 },
  name: { $regex: /ste/i },
  role: { $nin: ["admin"] },
});
