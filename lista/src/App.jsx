import { useState } from "react";
import Luz from "./component/button";
import Agregar from "./component/texto";
import Lista from "./component/lista";
function App() {

  const [count, setCount] = useState(0);
  const [tareas, setTareas] = useState([]);

  const agregarT = (texto) => {
    const nuevaT ={id: Date.now(), texto, completado: false}
    setTareas([...tareas, nuevaT]);
    

  }

  const marcar =  (id) => {
    setTareas(tareas.map(tarea => 
      id === id ? {...tarea, completado: !tarea.completado} : tarea
    ))
  }

  const eliminar = (id) => {
    setTareas(tareas.filter(tarea => tarea.id !== id))
  }
  console.log(tareas) 

  return (
    <div className="App">
      <h1>Counter: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <Luz />
      <Agregar agregarT={agregarT}/>
      <Lista
        tareas={tareas}
        marcar={marcar}
        eliminar={eliminar}
        
      />

    </div>

    
  );
};

export default App;