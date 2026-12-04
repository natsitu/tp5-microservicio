const express = require('express');
const { ObjectId } = require('mongodb');
const conectarDB = require('./db');

const app = express();
const port = 3000;

async function iniciarServidor() {
  const db = await conectarDB();
  const libros = db.collection('libros');

app.get('/api/libros/:id', async (req, res) => {
  const {id} = req.params;


if(!ObjectId.isValid(id)) {
  return res.status(404).json({
    error: "el libro no existe o no tiene stock"
    });
  }


try {
  const libro = await libros.findOne({
    _id: new ObjectId(id), // coincide con el id recibido en la URL
    stock: { $gt: 0 } //exige que el stock sea mayor a 0
  });

  if(!libro) {
    return res.status(404).json({
      error:"El libro no existe o no tiene stock"
    })
  }

  return res.status(200).json({
    ...libro, // copia las propiedades del libro
    id: libro._id.toHexString() // el identificador lo convierte a texto
  });

}catch(error) {
  console.error("error al consultar el libro", error);

  return res.status(500).json({
    error:"error al consultar el catalogo"
  });
}

});

app.listen(port, () => {
    console.log(`servicio de catalogo en http://localhost:${port}`);
  });
}

iniciarServidor().catch((error) => {
  console.error("no se pudo iniciar el catalogo:", error);
  process.exit(1);
});