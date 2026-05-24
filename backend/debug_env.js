import 'dotenv/config';

console.log("Checking Admin Credentials from .env:");
console.log("Email:", process.env.ADMIN_EMAIL);
console.log("Password Length:", process.env.ADMIN_PASSWORD ? process.env.ADMIN_PASSWORD.length : 0);
console.log("Password starts with:", process.env.ADMIN_PASSWORD ? process.env.ADMIN_PASSWORD.substring(0, 3) : "N/A");
console.log("JWT Secret set:", process.env.JWT_SECRET ? "Yes" : "No");
