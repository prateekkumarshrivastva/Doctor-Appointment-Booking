import mongoose from 'mongoose';
import 'dotenv/config';

const testConnection = async () => {
    try {
        console.log("Attempting to connect to MongoDB...");
        console.log("Using URL:", process.env.MONGODB_URL);
        
        await mongoose.connect(`${process.env.MONGODB_URL}/doctorAppointment`);
        
        console.log("Success! Database Connected.");
        
        // List collections to verify access
        const collections = await mongoose.connection.db.listCollections().toArray();
        console.log("Collections in 'doctorAppointment':", collections.map(c => c.name));
        
        await mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error("Database connection failed:");
        console.error(error);
        process.exit(1);
    }
};

testConnection();
