import { createContext, useState } from "react";

export const UsuarioContext = createContext<any>(null);

export const UsuarioProvider = ({ children }: any) => {

    const [usuario, setUsuario] = useState(null);

    return (

        <UsuarioContext.Provider value={{ usuario, setUsuario }}>

            {children}

        </UsuarioContext.Provider>

    );

};