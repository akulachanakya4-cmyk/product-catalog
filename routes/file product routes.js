const express = require("express");

const router = express.Router();

const Product = require("../models/Product");

const basicAuth = require("../middleware/auth");

const validateProduct = require("../middleware/validate");

router.use(basicAuth);



// CREATE PRODUCT
router.post("/", validateProduct, async (req, res) => {

    try {

        const product = new Product(req.body);

        const savedProduct = await product.save();

        res.status(201).json(savedProduct);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
});



// GET PRODUCTS WITH SEARCH + PAGINATION
router.get("/", async (req, res) => {

    try {

        const page = parseInt(req.query.page) || 1;

        const limit = parseInt(req.query.limit) || 5;

        const skip = (page - 1) * limit;

        const search = req.query.search || "";

        const category = req.query.category || "";

        let matchStage = {};

        if (search) {

            matchStage.name = {
                $regex: search,
                $options: "i"
            };
        }

        if (category) {

            matchStage.category = {
                $regex: category,
                $options: "i"
            };
        }

        const products = await Product.aggregate([

            {
                $match: matchStage
            },

            {
                $sort: {
                    createdAt: -1
                }
            },

            {
                $skip: skip
            },

            {
                $limit: limit
            }
        ]);

        const totalProducts =
            await Product.countDocuments(matchStage);

        res.json({

            currentPage: page,

            totalPages: Math.ceil(totalProducts / limit),

            totalProducts,

            products
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
});



// GET SINGLE PRODUCT
router.get("/:id", async (req, res) => {

    try {

        const product =
            await Product.findById(req.params.id);

        if (!product) {

            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json(product);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
});



// UPDATE PRODUCT
router.put("/:id", validateProduct, async (req, res) => {

    try {

        const updatedProduct =
            await Product.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );

        res.json(updatedProduct);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
});



// DELETE PRODUCT
router.delete("/:id", async (req, res) => {

    try {

        await Product.findByIdAndDelete(req.params.id);

        res.json({
            message: "Product deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
});

module.exports = router;