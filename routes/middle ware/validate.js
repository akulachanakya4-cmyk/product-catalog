const { body, validationResult } = require("express-validator");

const validateProduct = [

    body("name")
        .notEmpty()
        .withMessage("Product name is required"),

    body("category")
        .notEmpty()
        .withMessage("Category is required"),

    body("price")
        .isNumeric()
        .withMessage("Price must be numeric"),

    body("stock")
        .optional()
        .isNumeric()
        .withMessage("Stock must be numeric"),

    (req, res, next) => {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {

            return res.status(400).json({
                errors: errors.array()
            });
        }

        next();
    }
];

module.exports = validateProduct;