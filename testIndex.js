import "dotenv/config";
import connectDB from "./db.js";
import User from "./models/User.js";

const testIndex = async () => {
  try {
    await connectDB();

    const result = await User.find({ age: { $gt: 20 } }).explain(
      "executionStats",
    );

    console.log(result.executionStats);

    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

testIndex();
