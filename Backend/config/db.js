import mongoose, { connect, mongo } from "mongoose";
import "dotenv/config";

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_DB_URL);
    console.log("MongoDb connected successfully");
  } catch (error) {
    console.error("Error occurred while connecting with MongoDB:", error);
    process.exit(1);
  }
};

export {connectDb}
