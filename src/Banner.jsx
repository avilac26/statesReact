import React from "react";
import { useState } from "react";

function Banner(){

    // let precio = 100;
    const [precio, setPrecio] = useState(100);
    const [nombre, setNombre] = useState("Producto A");

    const incrementar = () => {
        setPrecio(precio+10);
        console.log("Incrementar");
    }
    
    return (
        <div>
            <h2>Welcome to the Banner Componenet</h2>
            <p>El precio es: {precio} </p>
            <p>El nombre es: {nombre} </p>
            <button onClick={incrementar}>Incrementar</button>
        </div>
    )
}

export default Banner;