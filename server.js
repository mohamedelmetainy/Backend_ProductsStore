import express from "express";
import dotenv from "dotenv";

import connectDB from "./config/database.js";

import productRoutes from "./routes/productRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";

import errorHandler from "./middlewares/errorHandler.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

// ==================== MIDDLEWARES ====================

// Parse incoming JSON requests
app.use(express.json());

// ==================== ROUTES ====================

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Product Management API is running"
    });
});

app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);

// ==================== ERROR HANDLER ====================

app.use(errorHandler);

// ==================== START SERVER ====================

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();