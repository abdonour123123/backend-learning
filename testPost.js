import "dotenv/config";
import connectDB from "./db.js";
import User from "./models/User.js";
import Post from "./models/Post.js";

const createPost = async () => {
  try {
    await connectDB();

    const user = await User.findOne({
      email: "steven3@example.com",
    });

    if (!user) {
      console.log("User not found");
      return;
    }

    const post = await Post.create({
      title: "My First Backend Post",
      content: "I'm learning MongoDB relationships!",
      author: user._id,
    });

    console.log("Post created:", post);

    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

createPost();
