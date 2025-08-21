// schemas/index.ts
import transmision from './transmision'
import ajustes from './ajustes' // <-- 1. IMPORTA EL NUEVO ARCHIVO

export const schema = {
  types: [transmision, ajustes], // <-- 2. AÑÁDELO A LA LISTA
}