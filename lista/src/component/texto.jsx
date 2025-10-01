import { useState } from "react";

function Agregar ({ agregarT }) {
    const [input, setInput] = useState("");
        const manejarSubmit = (e) => {
        e.preventDefault();
        agregarT(input);
        setInput("");
    }   

    return(
        <form onSubmit={manejarSubmit}>
            <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
             placeholder="Agregar tarea"/>
             <button type="submit">Agregar</button>
        </form>
    )
}

export default Agregar;