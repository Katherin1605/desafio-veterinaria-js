const fs = require("fs");

const registrar = (nombre, edad, animal, color, enfermedad) => {
  let citas = [];
  try {
    const contenido = fs.readFileSync("citas.json", "utf8").trim();
    citas = contenido ? JSON.parse(contenido) : [];
  } catch (e) {
    citas = [];
  }

  citas.push({ nombre, edad, animal, color, enfermedad });
  fs.writeFileSync("citas.json", JSON.stringify(citas, null, 2), "utf8");
};
const leer = () => {
  const citas = JSON.parse(fs.readFileSync("citas.json", "utf8"));
  console.log(citas);
};

module.exports = { registrar, leer };