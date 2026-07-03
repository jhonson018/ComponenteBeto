import fs  from "node:fs/promises";
import path from "node:path";

const EXTENSIONES_IMAGEN = [".jpg", ".jpeg", ".png", ".webp"]

const carpetaDestino =prompt("Introduce la ruta de la carpeta", "./output");
// Si el usuario cancela o no introduce nada, detenemos el programa aquí mismo
if (!carpetaDestino) {
  console.log('❌ Operación cancelada o no se especificó ninguna carpeta. Saliendo...');
  process.exit(1); // Detiene la ejecución de Bun de forma segura
}

// Si el código pasa de este punto, TypeScript SABE con 100% de certeza 
// que 'carpetaDestino' es un string y nunca será null.
console.log(`carpeta guardada en el destino: "${carpetaDestino}"`);
// Definimos el límite de tamaño: 500 MB expresados en Bytes
const LIMITE_TAMANO_BYTES = 500 * 1024 * 1024;

console.log(`El límite es de: ${LIMITE_TAMANO_BYTES} Bytes`);
// Resultado en consola: 524288000 Bytes
// Definimos el tiempo mínimo: 2 minutos expresados en milisegundos
const TIEMPO_MINIMO_MS = 2 * 60 * 1000;

console.log(`El tiempo mínimo es de: ${TIEMPO_MINIMO_MS} ms`);
// Resultado en consola: 120000 ms


setInterval(async() => {
  console.log('Iniciando busqueda')
  const archivos = await fs.readdir("./origen");
  console.log(archivos);
  for (const archivo of archivos) {
  // Aquí adentro trabajaremos con cada archivo individual
  const rutaCompleta = path.join("./origen", archivo);
  const info =await fs.stat(rutaCompleta);
  const extension = path.extname(archivo).toLowerCase();

  if (EXTENSIONES_IMAGEN.includes(extension)&&info.size >= LIMITE_TAMANO_BYTES) {
    console.log(`¡Imagen pesada encontrada!: ${archivo}`);
    await fs.mkdir(carpetaDestino, { recursive: true });
    const nuevaRuta = path.join(carpetaDestino, archivo);
    await fs.rename(rutaCompleta, nuevaRuta);
    console.log(`✅ Archivo movido con éxito a: ${nuevaRuta}`);
  }
  
}
}, TIEMPO_MINIMO_MS); 

