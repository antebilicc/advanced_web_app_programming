
require("dotenv").config();

const fs = require("node:fs/promises");
const path = require("node:path");
const mongoose = require("mongoose");

const { connectDatabase } = require("./db");
const Category = require("./models/Category");
const Car = require("./models/Car");

async function importData() {
    try {
        const categoriesFile = path.join(__dirname, "data", "categories.json");
        const carsFile = path.join(__dirname, "data", "cars.json");

        const categories = JSON.parse(
            await fs.readFile(categoriesFile, "utf8")
        );

        const cars = JSON.parse(
            await fs.readFile(carsFile, "utf8")
        );

        await connectDatabase();

        await Category.init();
        await Car.init();

        await Category.bulkWrite(
            categories.map((category) => ({
                updateOne: {
                    filter: { id: category.id },
                    update: { $set: category },
                    upsert: true
                }
            }))
        );

        await Car.bulkWrite(
            cars.map((car) => ({
                updateOne: {
                    filter: { id: car.id },
                    update: { $set: car },
                    upsert: true
                }
            }))
        );

        console.log("Uvoz podataka uspješno završen!");
        console.log("Uvezeno kategorija: " + categories.length);
        console.log("Uvezeno automobila: " + cars.length);

    } catch (error) {
        console.error("Uvoz nije uspio:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

importData();
