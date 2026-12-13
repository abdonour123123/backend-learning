import "dotenv/config";
import connectDB from "./db.js";
import User from "./models/User.js";
const runAggregation = async () => {
  try {
    await connectDB();

    const result = await User.aggregate([
      {
        $group: {
          _id: "$role",
          AverageAge: { $avg: "$age" },
          sumAge: { $sum: "$age" },
        },
      },
      {
        $sort: {
          AverageAge: -1,
        },
      },
      {
        $project: {
          _id: 1,
          AverageAge: 1,
          sumAge: 1,
        },
      },
    ]);

    console.log(result);
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

runAggregation();
