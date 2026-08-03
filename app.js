import express from "express";
import { configDotenv } from "dotenv";
configDotenv();
const app = express();
const port = process.env.PUERTO || 3006;

app.get("/", (req, res) => {
    res.send("Aprendiz ficha 3407182, Tecnologo ADSO");
});

app.listen(port, () => {
    console.log(`Servidor en funcionamiento en el puerto: ${port}`);
});