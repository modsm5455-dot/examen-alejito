const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


// CONEXION BASE DATOS
const db = mysql.createPool({
    host: "mysql_db",
    user: "root",
    password: "root",
    database: "usuarios_db",
    port: 3306
});

// CREAR USUARIO
app.post("/usuarios", (req, res) => {

    const { nombre, email, edad } = req.body;

    const sql = "INSERT INTO usuarios (nombre, email, edad) VALUES (?, ?, ?)";

    db.query(sql, [nombre, email, edad], (err, result) => {

        if(err){
            return res.status(500).json(err);
        }

        res.json({
            mensaje: "Usuario creado correctamente",
            id: result.insertId
        });

    });

});


// OBTENER USUARIOS
app.get("/usuarios", (req, res) => {

    const sql = "SELECT * FROM usuarios";

    db.query(sql, (err, result) => {

        if(err){
            return res.status(500).json(err);
        }

        res.json(result);

    });

});

app.put("/usuarios/:id", (req, res) => {

    const { id } = req.params;
    const { nombre, email, edad } = req.body;

    const sql = `
        UPDATE usuarios
        SET nombre = ?, email = ?, edad = ?
        WHERE id = ?
    `;

    db.query(sql, [nombre, email, edad, id], (err, result) => {

        if(err) {
            return res.status(500).json(err);
        }

        res.json({
            mensaje: "Usuario actualizado"
        });

    });

});

app.delete("/usuarios/:id", (req, res) => {

    const { id } = req.params;

    const sql = "DELETE FROM usuarios WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if(err) {
            return res.status(500).json(err);
        }

        res.json({
            mensaje: "Usuario eliminado"
        });

    });

});

app.listen(3000, () => {
    console.log("Servidor en puerto 3000");
});