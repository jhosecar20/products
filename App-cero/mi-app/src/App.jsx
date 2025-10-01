import { MyButton } from './components/MyButton';
import Tareas from './components/Tareas';

function App() {
  const handleClick = () => {
    console.log('Botón presionado');
    // Aquí podrías agregar lógica para agregar tareas, abrir modales, etc.
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Mi Lista de Tareas</h1>
      <Tareas />
      <MyButton title="Agregar tarea" onClick={handleClick} />
    </div>
  );
}

export default App;
