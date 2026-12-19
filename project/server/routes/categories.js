const express = require("express");
const router = express.Router();

const Category = require("../models/Category");
const Car = require("../models/Car");

router.get("/", async (req, res) => {
    try {
        const categories = await Category.find().select("-_id");
        if (categories.length === 0) {
            return res.status(404).json({
                message: "Nema kategorija"
            });
        }
        res.json(categories);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get("/:categoryId", async (req, res) => {
    try {
        const category = await Category.findOne({
            id: req.params.categoryId
        }).select("-_id");

        if (!category) {
            return res.status(404).json({
                message: "Kategorija nije pronađena."
            });
        }

        res.json(category);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

router.get("/:categoryId/cars", async (req, res) => {
    try {
        const cars = await Car.find({
            categoryId: req.params.categoryId
        }).select("-_id");
        if (cars.length === 0) {
            return res.status(404).json({
                message: "Nema auta u ovoj kategoriji"
            });
        }
        res.json(cars);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get("/:categoryId/cars/:carId", async (req, res) => {
    try {
        const car = await Car.findOne({
            id: req.params.carId,
            categoryId: req.params.categoryId
        }).select("-_id");
        if (!car) {
            return res.status(404).json({
                message: "Nema takvog auta"
            });
        }
        res.json(car);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
