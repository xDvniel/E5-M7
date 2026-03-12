const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('banco', 'postgres', 'postgres123', {
  host: 'localhost',
  dialect: 'postgres'
});

async function conectarDB() {
  try {
    await sequelize.authenticate();
    console.log("Conexión exitosa a PostgreSQL");
  } catch (error) {
    console.error("Error al conectar:", error);
  }
}

conectarDB();

module.exports = sequelize;