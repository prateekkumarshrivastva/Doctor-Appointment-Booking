import mongoose from "mongoose";
import 'dotenv/config';
import doctorModel from "../models/doctorModel.js";
import bcrypt from "bcrypt";

const doctors = [
    {
        name: "Dr. Richard James",
        email: "richardjames@gmail.com",
        password: "password123",
        image: "https://res.cloudinary.com/dvzbchv0o/image/upload/v1711612345/doctor1.png",
        speciality: "General physician",
        degree: "MBBS",
        experience: "4 Years",
        about: "Dr. James has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective management of strategies.",
        fees: 50,
        address: {
            line1: "17th Cross, Richmond",
            line2: "Circle, Ring Road, London"
        }
    },
    {
        name: "Dr. Emily Larson",
        email: "emilylarson@gmail.com",
        password: "password123",
        image: "https://res.cloudinary.com/dvzbchv0o/image/upload/v1711612346/doctor2.png",
        speciality: "Gynecologist",
        degree: "MBBS",
        experience: "3 Years",
        about: "Dr. Larson is dedicated to providing specialized care for women, encompassing various health needs from adolescence through menopause.",
        fees: 60,
        address: {
            line1: "27th Cross, Richmond",
            line2: "Circle, Ring Road, London"
        }
    },
    {
        name: "Dr. Christopher Lee",
        email: "chrislee@gmail.com",
        password: "password123",
        image: "https://res.cloudinary.com/dvzbchv0o/image/upload/v1711612347/doctor3.png",
        speciality: "Dermatologist",
        degree: "MBBS",
        experience: "2 Years",
        about: "Dr. Lee focuses on diagnosing and treating various skin conditions, ensuring patients receive targeted care for healthy and vibrant skin.",
        fees: 30,
        address: {
            line1: "37th Cross, Richmond",
            line2: "Circle, Ring Road, London"
        }
    }
];

const seedDoctors = async () => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URL}/doctorAppointment`);
        console.log("Database Connected for seeding...");

        // Clear existing doctors to avoid duplicates during testing if needed
        // await doctorModel.deleteMany({}); 

        for (const doc of doctors) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(doc.password, salt);
            
            const doctorData = {
                ...doc,
                password: hashedPassword,
                date: Date.now()
            };

            const existingDoctor = await doctorModel.findOne({ email: doc.email });
            if (!existingDoctor) {
                const newDoctor = new doctorModel(doctorData);
                await newDoctor.save();
                console.log(`Seeded: ${doc.name}`);
            } else {
                console.log(`Skipped (already exists): ${doc.name}`);
            }
        }

        console.log("Seeding completed successfully.");
        await mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error("Seeding failed:", error);
        process.exit(1);
    }
};

seedDoctors();
