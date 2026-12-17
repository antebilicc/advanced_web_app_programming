
require("dotenv").config();

const express = require("express");
const { connectDatabase } = require("./db");
const cors = require("cors");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());
app.use("/api/categories", require("./routes/categories"));
app.use("/api/cars", require("./routes/cars"));

app.use("/api", (_req, res) => {
    res.status(404).json({
        message: "API ruta nije pronađena."
    });
});

app.get("/", (_req, res) => {
    res.send("NPWA API server radi!");
});

async function startServer() {
    try {
        await connectDatabase();

        app.listen(port, "127.0.0.1", () => {
            console.log(
                `NPWA API radi na http://127.0.0.1:${port}`
            );
        });

    } catch (error) {
        console.error(
            "MongoDB nije dostupan. Provjeri je li pokrenut i je li MONGO_URI ispravan."
        );

        console.error(error.message);
        process.exitCode = 1;
    }
}

startServer();
