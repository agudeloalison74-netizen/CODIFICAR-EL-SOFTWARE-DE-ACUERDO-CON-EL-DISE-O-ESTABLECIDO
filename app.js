import express from "express";
import { configDotenv } from "dotenv";
configDotenv();
const app = express();
const port = process.env.PUERTO || 3030;

app.get("/", (_, res) => {
    res.send("Aprendiz ficha 3407182, Tecnologo ADSO");
});
app.get("/rutas", (req, res) => {
    res.send("<h1>Página web </h1>");
});

app.get ("/ruta2", (req, res) => {
    res.json({ "institucion": "sena" });
});

app.get ("/ruta3", (req, res) => {
    res.json({ "datos personales": { "name": "Alison", "lastname": "Agudelo", "age": 17},
        "programacion": {"nombre":"ADSOS", "ficha": 3407182}
    });
});

app.listen(port, () => {
    console.log(`Servidor en funcionamiento en el puerto: ${port}`);
});