export interface Product {
  id: string;
  name: string;
  strength: string;
  capa: string;
  origen: string;
  formatos: string;
  historia: string;
  maridajes: string;
}

export const products: Product[] = [
  {
    id: "brujito",
    name: "El Brujito",
    strength: "Media-Fuerte",
    capa: "Habano maduro",
    origen: "Nicaragua",
    formatos: "Robusto, Toro, Gordito",
    historia: "Inspirada en los mitos ancestrales y la fuerza mística de las primeras ligadas americanas.",
    maridajes: "Ron añejo, café negro intenso",
  },
  {
    id: "verde",
    name: "Alfambra Verde",
    strength: "Media",
    capa: "Connecticut",
    origen: "Nicaragua",
    formatos: "Corona, Pirámide, Churchill",
    historia: "La columna vertebral de nuestra casa que equilibra suavidad y carácter.",
    maridajes: "Whisky suave, té negro",
  },
  {
    id: "naranja",
    name: "Alfambra Naranja",
    strength: "Media-Alta",
    capa: "Criollo nicaragüense",
    origen: "Nicaragua",
    formatos: "Robusto Largo, Torpedo",
    historia: "Para entusiastas que buscan notas especiadas y retrogusto largo.",
    maridajes: "Bourbon, café con leche",
  },
  {
    id: "seleccion",
    name: "Alfambra Selección",
    strength: "Elegante y Compleja",
    capa: "Habano 2000",
    origen: "Nicaragua",
    formatos: "Gran Toro, Doble Corona",
    historia: "Triple fermentación y añejamiento mínimo de cinco años.",
    maridajes: "Cognac, chocolate negro 85%",
  },
  {
    id: "gener",
    name: "José Gener",
    strength: "Suave-Media",
    capa: "Capa clara",
    origen: "Nicaragua",
    formatos: "Pirámides, Robustos",
    historia: "Homenaje a los nombres que cimentaron el prestigio mundial del cigarro premium.",
    maridajes: "Cava brut, té verde japonés",
  },
  {
    id: "mata",
    name: "Alejandro Mata",
    strength: "Fuerte",
    capa: "Maduro alta densidad",
    origen: "Nicaragua",
    formatos: "Único especial",
    historia: "Creación de autor con ligada secreta de producción limitada anual.",
    maridajes: "Single malt Islay, espresso doble",
  },
];
