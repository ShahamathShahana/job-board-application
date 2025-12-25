import mongoose from "mongoose";

const connectDB = async () => {
try {
await mongoose.connect("mongodb+srv://seethichungath:shahamath7@cluster0.q3efh9h.mongodb.net/dbname?appName=Cluster0");
console.log("MongoDB Connected");
} catch (error) {
console.error(error);
process.exit(1);
}
};


export default connectDB;