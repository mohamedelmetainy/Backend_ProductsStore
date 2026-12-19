import Category from "../models/Category.js";

// ==================== GET ALL CATEGORIES ====================

export const getAllCategories = async (req, res, next) => {
    try {
        const categories = await Category.find();

        return res.status(200).json({
            success: true,
            count: categories.length,
            data: categories
        });
    } catch (error) {
        next(error);
    }
};


// ==================== CREATE CATEGORY ====================

export const createCategory = async (req, res, next) => {
    try {
        const category = await Category.create(req.body);

        return res.status(201).json({
            success: true,
            message: "Category created successfully",
            data: category
        });
    } catch (error) {
        next(error);
    }
};