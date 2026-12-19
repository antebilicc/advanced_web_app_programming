const express = require("express");
const router = express.Router();

const Car = require("../models/Car");

router.get("/", async (req, res) => {
    try {
        const cars = await Car.find().select("-_id");
        if(cars.length === 0) {
            return res.status(404).json({
                message: "Nema auta"
            });
        }
        res.json(cars);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
