const fs = require("fs");
const { registrar, leer } = require("./operaciones");

if (!fs.existsSync("citas.json")) {
  fs.writeFileSync("citas.json", JSON.stringify([], null, 2), "utf8");
  console.log("✅ Archivo citas.json creado correctamente.");
}

const operacion = process.argv[2];


if (operacion === "registrar" && process.argv.length < 8) {
  console.log("☠️ Error registrando la cita. Uso: node index.js registrar nombre, edad, animal, color, enfermedad");
} else if (operacion === "registrar") {
  const nombre = process.argv[3];
  const edad = process.argv[4];
  const animal = process.argv[5];
  const color = process.argv[6];
  const enfermedad = process.argv[7];

  registrar(nombre, edad, animal, color, enfermedad);
  console.log ('📋 Cita registrada correctamente');
}

if (operacion === "leer") {
  leer();
}