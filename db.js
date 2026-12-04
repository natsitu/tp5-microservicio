const {MongoClient} = require('mongodb');

const client = new MongoClient('mongodb://localhost:27017');

async function conectarDB() {
  await client.connect();
  console.log('conexion a Mongodb exitosa');

  return client.db('biblioteca_unsta');
}

module.exports = conectarDB;