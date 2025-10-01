import Iten from "./iten";
function Lista({tareas, marcar, eliminar}) {
    if (tareas.length === 0) {
        return <p>No hay tareas</p>
    }
    return(
        <ul>
            {tareas.map ((tarea) => (
                <Iten   
                key={tarea.id}
                tarea={tarea}
                marcar={marcar}
                eliminar={eliminar} 
                />
            ))}
            </ul> 
        );

}
export default Lista;