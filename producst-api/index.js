const express = require('express');
const products  = require('./data/products');
const app = express();
const port = 3000;

app.use(express.json());

// Middleware CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Ruta raíz
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Hello World!',
    timestamp: new Date().toISOString(),
    status: 'ok'
  });
});

// Obtener todos los productos
app.get('/products', (req, res) => {
  res.json({
    message: 'Products',
    timestamp: new Date().toISOString(),
    status: 'success',
    products: products
  });
});

// Obtener producto por ID
app.get('/products/:id', (req, res) => {
  const { id } = req.params;
  const product = products.find((product) => product.id === parseInt(id));

  if (!product) {
    return res.status(404).json({
      message: 'Product not found',
      timestamp: new Date().toISOString(),
      status: 'error'
    });
  }

  res.json({
    message: 'Product details',
    timestamp: new Date().toISOString(),
    status: 'success',
    product
  });
});

// Crear nuevo producto
app.post('/products', (req, res) => {
  const { name, price, category, stock, image } = req.body;

  // Validación de campos
  if (!name || !price || !category || !stock || !image) {
    return res.status(400).json({
      message: 'All fields are required',
      timestamp: new Date().toISOString(),
      status: 'error'
    });
  }

  const newProduct = {
    id: products.length + 1,
    name,
    price,
    category,
    stock,
    image
  };

  products.push(newProduct);

  res.status(201).json({
    message: 'Product created successfully',
    timestamp: new Date().toISOString(),
    status: 'success',
    product: newProduct
  });
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
