import express from "express";

import {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} from "../controllers/productController.js";

import validateId from "../middlewares/validateId.js";

const router = express.Router();

// GET all products
router.get("/", getAllProducts);

// GET one product
router.get("/:id", validateId, getProductById);

// CREATE product
router.post("/", createProduct);

// UPDATE product
router.put("/:id", validateId, updateProduct);

// DELETE product
router.delete("/:id", validateId, deleteProduct);

export default router;