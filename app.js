// import the express module
import express from 'express';

//create an epress application
const app = express();

//define port number where the server will listen
const PORT = 3000;

//define a route for the root URL
app.get('/', (req, res) => {
    res.send('Hola Mundo!');
});

//start the server and listen on the defined port
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

