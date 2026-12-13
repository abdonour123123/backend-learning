import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    content: {
      type: String,
      required: true,
    },

    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

postSchema.index({ author: 1, createdAt: -1 });

const Post = mongoose.model("Post", postSchema);
export const getPosts = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const sort = req.query.sort;

    const category = req.query.category;
    const filter = category ? { category } : {};

    const sortOption = sort === "oldest" ? { createdAt: 1 } : { createdAt: -1 };

    const skip = (page - 1) * limit;

    const posts = await Post.find(filter)
      .skip(skip)
      .limit(limit)
      .sort(sortOption)
      .select("title, category, created at");

    const totalPosts = await Post.countDocuments(filter);

    const totalPages = Math.ceil(totalPosts / limit);

    res.status(200).json({
      totalPosts,
      totalPages,
      currentPage: page,
      posts,
    });
  } catch (error) {
    next(error);
  }
};

export default Post;
