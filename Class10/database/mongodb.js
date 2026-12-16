import mongoose from "mongoose";

async function connectDB() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/BCAsectionA');

        console.log('MongoDB has connected successfully..');
    } catch (error) {
        console.error('failed to connect to DB', error)
    }
}

export default connectDB