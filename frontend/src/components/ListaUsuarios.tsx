import { useEffect, useState } from "react";
import type { Usuario } from "../types/Usuario";

export const ListaUsuarios = () => {

    const [usuarios, setUsuarios] = useState<Usuario[]>([]);
    const [editando, setEditando] = useState<Usuario | null>(null);

    const obtenerUsuarios = () => {

        fetch("http://localhost:3000/usuarios")
        .then(res => res.json())
        .then(data => setUsuarios(data));

    };
    

    useEffect(() => {
        obtenerUsuarios();
    }, []);


    const eliminarUsuario = async (id: number) => {
        
        const confirmar = confirm(
            "¿Está seguro de eliminar este usuario?"
        )

        if (!confirmar) return;

        await fetch(`http://localhost:3000/usuarios/${id}`, {

            method: "DELETE"

        });

        obtenerUsuarios();

    };

    

    const editarUsuario = async () => {

        await fetch(`http://localhost:3000/usuarios/${editando?.id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(editando)

        });

        setEditando(null);

        obtenerUsuarios();

    };


    return (

        <div>

            <h2>Lista Usuarios</h2>

            {

                usuarios.map(u => (

                    <div key={u.id} className="card">

                        <p>{u.nombre}</p>
                        <p>{u.email}</p>
                        <p>{u.edad}</p>

                        <button
                        onClick={() => eliminarUsuario(u.id!)}
                        >
                            Eliminar
                        </button>

                        <button
                        onClick={() => setEditando(u)}
                        >
                            Editar
                        </button>

                    </div>

                ))

            }


            {

                editando && (

                    <div>

                        <h3>Editando usuario</h3>

                        <input
                        value={editando.nombre}
                        onChange={(e) =>
                            setEditando({
                                ...editando,
                                nombre: e.target.value
                            })
                        }
                        />

                        <button onClick={editarUsuario}>
                            Guardar cambios
                        </button>

                    </div>

                )

            }

        </div>

    );

};