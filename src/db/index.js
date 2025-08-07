import mongoose from 'mongoose';

const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log("DB Connected Successfully");
    } catch (error) {
        console.error("DB Connection Failed", error);
        process.exit(1);  //ensures server stops running
    }
};

export default connectDB;