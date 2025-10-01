const express = require('express')
const app = express()
const port = 3000
app.use(express.json())


// middleware para todas las rutas
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'GET, POST, PUT, DELETE');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    next();
})

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Hello World!',
    timestamp: new Date().toISOString(),
    status: 'ok'
  })
})

 // get all products
 // http://localhost:3000/products
app.get('/products', (req, res) => {
    res.json({
      messege: 'Products ',
      timestamp: new Date().toISOString(),
      status: 'success',
      products: products


    })
})

app.get('/products/:id', (req, res) => {
    const { id } = req.params
    const product = products.find((product) => product.id === id);

    if (!product) {
        return res.status(404).json({
            message: 'Product not found',
            timestamp: new Date().toISOString(),
            status: 'error'
        })
    }
    res.json({
        message: 'Product details',
        timestamp: new Date().toISOString(),
        status: 'success',
        product
    })
})

//http://localhost:3000/products
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
