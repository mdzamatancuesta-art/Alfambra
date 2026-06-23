export interface Product {
  id: string;
  name: string;
  subtitle: string;
  strength: string;
  strengthLevel: number;
  capa: string;
  origen: string;
  formatos: string;
  longitud: string;
  cepo: string;
  historia: string;
  maridajes: string;
  color: string;
}

export const products: Product[] = [
  {
    id: "brujito",
    name: "El Brujito",
    subtitle: "10º Aniversario · Edición Conmemorativa",
    strength: "Media-Fuerte",
    strengthLevel: 4,
    capa: "Habano maduro seleccionado",
    origen: "Nicaragua — Valle de Jalapa",
    formatos: "Robusto, Toro, Gordito",
    longitud: "124–152 mm",
    cepo: "50–60",
    historia:
      "Inspirada en los mitos ancestrales y la fuerza mística de las primeras ligadas americanas, El Brujito nació como un homenaje a los torcedores que guardaron en secreto las mezclas originales de la casa. La caja conmemorativa de diez años, tallada en cedro oscuro con relieves dorados, custodia cada vitola como una pieza de colección. Cada cigarro fermenta un mínimo de dieciocho meses antes de salir de la galera.",
    maridajes:
      "Ron añejo Gran Reserva, café negro de origen único, chocolate negro 75 %.",
    color: "#7B3F2B",
  },
  {
    id: "verde",
    name: "Alfambra Verde",
    subtitle: "La Columna Vertebral de la Casa",
    strength: "Media",
    strengthLevel: 2,
    capa: "Connecticut de excelente elasticidad",
    origen: "Nicaragua — Estelí",
    formatos: "Corona, Pirámide, Churchill",
    longitud: "140–178 mm",
    cepo: "42–50",
    historia:
      "Alfambra Verde es el símbolo de equilibrio que ha definido la identidad de la tabacalera desde sus primeros años. Su capa Connecticut aporta una suavidad sedosa que envuelve una tripa de Estelí con carácter propio. Ligada regular, consistente en cada lote, pensada para quienes valoran la armonía por encima de la intensidad. Una fumada que acompaña sin imponerse.",
    maridajes:
      "Whisky de malta suave, té negro Assam, queso curado semicurado.",
    color: "#0E4F2E",
  },
  {
    id: "naranja",
    name: "Alfambra Naranja",
    subtitle: "Especiada y de Retrogusto Largo",
    strength: "Media-Alta",
    strengthLevel: 3,
    capa: "Criollo nicaragüense",
    origen: "Nicaragua — Condega",
    formatos: "Robusto Largo, Torpedo",
    longitud: "152–165 mm",
    cepo: "52–54",
    historia:
      "Diseñada para los paladares que exigen algo más que suavidad, Alfambra Naranja entrega desde el primer tercio notas especiadas de pimienta blanca y madera tostada. El Criollo nicaragüense de su capa aporta un retrogusto largo y persistente con reminiscencias de cacao y cuero noble. Cada vitola es revisada individualmente antes del embalaje para garantizar una combustión perfecta.",
    maridajes:
      "Bourbon americano añejo, café con especias, frutos secos tostados.",
    color: "#B85C1A",
  },
  {
    id: "seleccion",
    name: "Alfambra Selección",
    subtitle: "Triple Fermentación · Cinco Años de Añejamiento",
    strength: "Elegante y Compleja",
    strengthLevel: 3,
    capa: "Habano 2000",
    origen: "Nicaragua — Jalapa y Estelí blend",
    formatos: "Gran Toro, Doble Corona",
    longitud: "165–194 mm",
    cepo: "54–50",
    historia:
      "El tiempo es el ingrediente principal de Alfambra Selección. Solo las hojas que han superado tres fermentaciones sucesivas y un añejamiento mínimo de cinco años en galera climatizada merecen la anilla plateada de esta línea. La complejidad aromática que emerge es la de un cigarro que ha tenido la paciencia de evolucionar: cuero curtido, cedro, vainilla y un fondo mineral que permanece largo tiempo en el paladar.",
    maridajes:
      "Cognac XO, Armagnac, chocolate negro 85 %, vino de Oporto tawny.",
    color: "#8B6914",
  },
  {
    id: "gener",
    name: "José Gener",
    subtitle: "Homenaje a la Tradición del Habano Clásico",
    strength: "Suave-Media",
    strengthLevel: 2,
    capa: "Capa clara seleccionada por finura de venas",
    origen: "Nicaragua — Estelí",
    formatos: "Pirámides, Robustos",
    longitud: "140–157 mm",
    cepo: "52–50",
    historia:
      "José Gener es un homenaje explícito a los grandes nombres propios que cimentaron el prestigio mundial del cigarro premium. Presentada en caja celeste de tonos suaves con un suntuoso sello interior circular dorado, cada cigarro ofrece una fumada armónica, sumamente aromática y accesible para fumadores exigentes que prefieren la elegancia a la potencia. La capa clara, seleccionada por la finura de sus venas, envuelve una tripa equilibrada con alma clásica.",
    maridajes:
      "Cava brut nature, champagne Blanc de Blancs, té verde japonés matcha.",
    color: "#2A6496",
  },
  {
    id: "mata",
    name: "Alejandro Mata",
    subtitle: "Creación de Autor · Producción Limitada Anual",
    strength: "Fuerte",
    strengthLevel: 5,
    capa: "Maduro de alta densidad",
    origen: "Nicaragua — Jalapa",
    formatos: "Único especial",
    longitud: "178 mm",
    cepo: "58",
    historia:
      "Alejandro Mata es la obra maestra que solo puede firmar una casa con décadas de experiencia y el valor de guardar silencio sobre su fórmula. Ligada secreta, de producción anual limitada a menos de dos mil unidades, numeradas individualmente. El Maduro de alta densidad de su capa ofrece un brillo aceitoso natural inconfundible y una textura que anticipa la intensidad de cada calada. Solo para coleccionistas y paladares sumamente experimentados.",
    maridajes:
      "Single malt Islay (ahumado), espresso doble de tostado oscuro, chocolate negro 90 %.",
    color: "#1A1A2E",
  },
];
