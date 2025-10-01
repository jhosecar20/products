import { useState } from "react";
function Luz() {

    const [encender, setEncender] = useState(false);

    const toggleEncender = () => {
        setEncender(!encender);
    };

    const bombillo = () => {
        if (encender) {
            return <img src="../public/pic_bulbon.gif" alt="Bombillo Encendido" style={{ width: "100px", height: "100px", marginTop: "10px" }} />;
        } else {
            return <img src="../public/pic_bulboff.gif" alt="Bombillo Apagado" style={{ width: "100px", height: "100px", marginTop: "10px" }} />;
        }
    };

    return(
        <div>
            <button onClick={toggleEncender}>{encender ? "-Apagado" : "Encendido"}</button>
            {bombillo()}
        </div>
    )
}

export default Luz;