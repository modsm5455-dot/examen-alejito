import { useState } from "react";

export const Formulario = () => {

    const [usuario, setUsuario] = useState({
        nombre: "",
        email: "",
        edad: ""
    });

    const handleChange = (e: any) => {

        setUsuario({
            ...usuario,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e: any) => {

        e.preventDefault();

        await fetch("http://localhost:3000/usuarios", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(usuario)

        });

        alert("Usuario creado correctamente");

    };


    return (

        <div className="container">

            <div className="header">

                <h2>Formulario Usuarios</h2>

                <p>Ingrese los datos correctamente</p>

            </div>

            <form onSubmit={handleSubmit}>

                <input
                    name="nombre"
                    placeholder="Nombre"
                    onChange={handleChange}
                />

                <input
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                />

                <input
                    name="edad"
                    placeholder="Edad"
                    onChange={handleChange}
                />

                <button type="submit">
                    Guardar Usuario
                </button>

            </form>

        </div>

    );

};