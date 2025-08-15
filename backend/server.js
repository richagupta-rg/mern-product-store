import express from 'express';
import dotenv from "dotenv";
import path from "path";
import { connectDB } from './config/db.js';

import productRoutes from "./routes/product.route.js";


dotenv.config();

console.log('MONGO_URI loaded:', process.env.MONGO_URI ? 'Yes' : 'No');

const app = express();
const PORT = process.env.PORT || 5000

const __dirname = path.resolve();

app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// add this test route here:
app.get('/test', (req, res) => {
    res.json({ message: 'Server is working!' });
});

app.use("/api/products", productRoutes);

app.use(express.static(path.join(__dirname, "/frontend/dist")));

// add this 404 handlet at the end:
// app.use((req, res) => {
//     res.status(404).json({ 
//         success: false, 
//         message: `Route ${req.originalUrl} not found` 
//     });
// });

// Always serve static files (since we built the frontend)


app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
})

//Postman desktop app

app.listen(PORT, () => {
    connectDB();
    console.log("Server started at http://localhost:" + PORT);
});

