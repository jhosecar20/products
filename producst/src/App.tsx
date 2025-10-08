import { useEffect } from "react";

import "./App.css";

function App() {
  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    const response = await fetch("http://localhost:3000/products");
    const data = await response.json();
    console.log(data);
  };
  
  return (
    <>
      <h1>Product List</h1>

    </>
  );
}

export default App; 