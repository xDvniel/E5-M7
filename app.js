const sequelize = require('./database');
const Producto = require('./producto');

async function main() {

  try {

    // crear tabla si no existe
    await sequelize.sync();

    console.log("Tabla sincronizada");

    // CREATE
    const nuevoProducto = await Producto.create({
      nombre: "Laptop",
      precio: 1200.50
    });

    console.log("Producto creado:", nuevoProducto.toJSON());

    // READ (todos)
    const productos = await Producto.findAll();
    console.log("Todos los productos:", productos.map(p => p.toJSON()));

    // READ (por id)
    const producto = await Producto.findByPk(1);
    console.log("Producto con ID 1:", producto?.toJSON());

    // UPDATE
    await Producto.update(
      { precio: 1100 },
      { where: { id: 1 } }
    );

    console.log("Producto actualizado");

    // DELETE
    await Producto.destroy({
      where: { id: 1 }
    });

    console.log("Producto eliminado");

  } catch (error) {
    console.error("Error:", error);
  }

}

main();