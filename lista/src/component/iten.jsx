import PropTypes from "prop-types";
function iten({tarea, marcar, eliminar}) {
    return (
        <li className={tarea.completado ? "completado" : ""}>
            <label>
            <input 
            type="checkbox" 
            checked={tarea.completado}
            onChange={() => marcar(tarea.id)}
            />
            <span>{tarea.texto}</span>
            </label>
            <button onClick={() =>{
                if(confirm("¿Estás seguro de eliminar la tarea?")){
                    eliminar(tarea.id)
                }
            }}>
                Eliminar
            </button>       
        </li>
    );
}
iten.prototype = {
    tarea: PropTypes.object.isRequired,
    marcar: PropTypes.func.isRequired,
    eliminar: PropTypes.func.isRequired,
};

export default iten;