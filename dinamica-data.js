// ============================================================
//  DINÁMICA: Premios al Mérito Restaurantero
//  Datos del evento, textos y categorías.
//  Los NOMINADOS y su tamaño (pequeño / grande) se editan en el
//  panel: pestaña 🏆 Dinámica → Nominados. La lista de aquí ("base")
//  solo es el punto de partida (edición anterior) mientras no se
//  guarde nada en el panel.
// ============================================================

export const EVENTO = {
  nombre: "Premios al Mérito Restaurantero",
  edicion: "2° Edición",
  fecha: "12 de marzo de 2027",
  hora: "8:00 pm",
  asamblea: "Asamblea General Ordinaria",
  asambleaHora: "7:00 pm",
  lugar: "Azul Talavera Country Club",
  cuota: 1000 // cuota de recuperación por persona (MXN)
};

// Clasificaciones: hay un ganador por cada una en cada categoría
export const TAMANOS = [
  { id: "p", nombre: "Restaurantes pequeños", corto: "Pequeño" },
  { id: "g", nombre: "Restaurantes grandes", corto: "Grande" }
];

// Categorías (las mismas para la especialidad y para la votación)
export const CATEGORIAS_VOTO = [
  { id: "lagunera", nombre: "Cocina Lagunera", detalle: "Gorditas", emoji: "🫓", base: [
    "Gorditas La Pestaña", "La Blanquita", "Tamales de la Colonia", "Gorditas Ranitas", "Gordymania Suc Triana",
    "Centro Gordero Suc Abastos", "Gorditas Majaderas Suc El Rosario y Suc La Hacienda", "Centro Gordero Suc Fresno",
    "Gorditas La Cuaja", "Gorditas Majaderas Suc Abasolo", "La Patita", "Gordymania Suc Rosita"] },
  { id: "urbana", nombre: "Cocina Urbana", detalle: "Lonches, Carnitas, Barbacoa, Menudo", emoji: "🌯", base: [
    "Menudo Legendarios", "Saldaña Tortas Suc Juarez Palacio", "Saldaña Tortas Suc Juarez Centro",
    "Carnitas el Puente", "Carnitas Laura la Mexicana", "Chalos Barbacoa de Borrego", "Los Quinques", "Foga"] },
  { id: "taquerias", nombre: "Taquerías", emoji: "🌮", base: [
    "Tacos Don Gus", "La Cabaña del Pastorcito", "Bonita Taquería de la Laguna", "Tacostao", "Taquería la Joya",
    "Taco Taco", "Tio Taco"] },
  { id: "tradicional", nombre: "Restaurante Tradicional de México", emoji: "🫔", base: [
    "Pueblito O.K. Maguey", "La Cochera Fresno", "La Cocina de Vale", "Los Farolitos Suc Fresno, Gómez y Drive Thru",
    "La Majada", "Garza Cantina Social", "Restaurante Providencia", "Alma Norte", "Los Farolitos Suc Senderos", "Brassa",
    "Pollo Loco", "Restaurante la Fuente", "Frays", "Los Farolitos Suc Triangulito", "Bugo y Bogo",
    "La Cochera Suc Torreón Jardín", "Los Farolitos Suc Viñedos", "Sabor a Lerdo", "Arrachera Trc",
    "Restaurante El Vitral", "Restaurante-Bar Zopilote"] },
  { id: "americana", nombre: "Americana", detalle: "Hamburguesas, Pizza, Hotdogs, Alitas, Papas fritas", emoji: "🍔", base: [
    "Crust Smash Burgers", "Noirs Pizza", "The Haps", "Hamburguesas de Lazaro", "La Kahlo Wings & Beer",
    "Hamburguesas Lucky", "Lucky Rooster", "Burgen", "Las Alitas", "Perros Fancy Jochos", "Full Wings",
    "Peter Piper Pizza", "Rocket Papas", "Burger & Beer", "La Quinta Pizza & Drinks", "Tombstone"] },
  { id: "fastfood", nombre: "Fast Food", emoji: "🍟", base: [
    "Subway Suc Triana", "Subway Suc Diagonal", "Churchs Chicken"] },
  { id: "desayunos", nombre: "Desayunos", emoji: "🍳", base: [
    "Las Marías", "Cordelia Restaurante", "Vualá", "Raadas", "Las Doñas Chilaquiles", "Romero Nuez", "Patachueca",
    "Buffet Casa Laguna", "Cayetana TRC", "Pronto", "Mesón Buen Valle"] },
  { id: "italiana", nombre: "Italiana", emoji: "🍝", base: [
    "Trattoria", "Baldoria", "Puccinos", "Spiral", "Noma", "Silvestro Trattoria", "Staglio", "Mezzo", "Brooklyn Pizza",
    "Bella Napoli", "Estacion 33 Pizza & More", "Amadetti Pizzeria"] },
  { id: "oriental", nombre: "Oriental", emoji: "🍣", base: [
    "Sushi Star", "Yasuko", "Happy Wok!", "Shoku", "Oriental Grill", "Sushiitto", "We roll Sushi", "Bonxi", "Baby Panda"] },
  { id: "mariscos", nombre: "Pescados y Mariscos", emoji: "🦐", base: [
    "Riviera fish & Grill", "El Caribeño", "Los Plebes Marisquería", "Pinabete", "Los Mariskoos del Huari",
    "El Ancla de Baldemar", "Charly Beach", "Muelle 817", "El Barquito"] },
  { id: "internacional", nombre: "Internacional", emoji: "🌍", base: [
    "Casa del Panini", "Bistro California Cuisine", "Toto Bistro", "Casa de las Flores",
    "La Vista en Hotel Azul Talavera", "Malverde", "Bonito", "Rancho Adelitas"] },
  { id: "steak", nombre: "Steak House", detalle: "especializada en cortes", emoji: "🥩", base: [
    "Steak Palenque", "San Miguel Steak House", "1900 Steakhouse"] },
  { id: "grill", nombre: "Grill", detalle: "costillitas y otras especialidades a la parrilla", emoji: "🍖", base: [
    "Laguna Norte", "Quincho Alta Parrillería", "Nicanor", "Mochomos", "The Mezquite", "La Espada Gaucha",
    "Umo Penthouse", "Garufa", "Costy Burger", "Mr Pampas", "D'Sam Grill"] },
  { id: "saludable", nombre: "Saludable", emoji: "🥗", base: [
    "Green Gourmet", "Super Salads", "Sweet and Fit", "Mercadito Gourmet", "La Bowleria", "KiwiGo", "Boru",
    "Blatt Salat Haus", "Nutrición Colectiva"] },
  { id: "barracafe", nombre: "Barra de Café", detalle: "más chico", emoji: "🧋", base: [] },
  { id: "cafeteria", nombre: "Cafetería", emoji: "☕", base: [
    "Kokof", "Loop Specialty Coffee Roasters", "Grazie", "Apapacho Café", "Sinfonía Café & Cultura", "Buzz Café",
    "The Cookie Lab", "Cinnabon", "Restaurante Hotel Fiesta Inn", "Café Casa Juarez", "Apéro Café", "Monab Café"] },
  { id: "bar", nombre: "Bar", emoji: "🍸", base: [
    "Zaragoza Cocktail Bar", "Sweet Caroline Piano Bar", "El Botín", "Colón 286"] },
  { id: "panaderia", nombre: "Panadería", emoji: "🥐", base: [
    "Cruasan Boulangerie", "Macarius", "Del Granero", "Il Bombolone Panadería"] },
  { id: "heladeria", nombre: "Heladería", emoji: "🍦", base: [
    "Frozen Vegan", "Capri Suc Viñedos", "Productos Dass", "Capri Suc Constitución"] },
  { id: "catering", nombre: "Catering", emoji: "🍽️", base: [
    "AP Catering", "Chef Orozco Catering", "Chef Gidi Catering", "Homero Arras Catering", "Catering Alberto Barajas"] },
  { id: "comedor", nombre: "Comedor Industrial", emoji: "🏭", base: [
    "Comedores Soleo", "Inari Comedores Industriales", "Deli Dieta"] }
];
export const nombreLargo = c => c.nombre + (c.detalle ? ` (${c.detalle})` : "");

// Primer formulario: especialidad del restaurante (categoría en la que participa)
export const ESPECIALIDADES = CATEGORIAS_VOTO.map(nombreLargo);

// Para comparar restaurantes escritos distinto ("La Patita" = "la patita ")
export const normaliza = s => (s || "").toString().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

// ---------- Nominados: { idCategoria: [{ n: nombre, t: "p" | "g" | "" }] } ----------
// guardado = lo que se guardó en el panel (o null). En demostración, si no hay nada
// guardado, se reparte un tamaño DE EJEMPLO para poder enseñar la votación.
export function nominadosDe(guardado, demo) {
  const out = {};
  CATEGORIAS_VOTO.forEach(c => {
    if (guardado && guardado.cats) {
      out[c.id] = (guardado.cats[c.id] || []).filter(x => x && x.n).map(x => ({ n: String(x.n), t: x.t === "p" || x.t === "g" ? x.t : "" }));
    } else {
      const base = demo && !c.base.length ? ["Nominado de ejemplo 1", "Nominado de ejemplo 2"] : c.base;
      out[c.id] = base.map((n, i) => ({ n, t: demo ? (i % 2 ? "g" : "p") : "" }));
    }
  });
  return out;
}
// La votación solo se abre cuando TODOS los nominados tienen tamaño
export function estadoNominados(noms) {
  let total = 0, faltan = 0;
  Object.values(noms).forEach(l => l.forEach(x => { total++; if (!x.t) faltan++; }));
  return { total, faltan, listo: total > 0 && faltan === 0 };
}
// Boleta: categorías con nominados, separados en pequeños y grandes
export function boleta(noms) {
  return CATEGORIAS_VOTO.map(c => ({ c, grupos: TAMANOS.map(t => ({ t, lista: noms[c.id].filter(x => x.t === t.id).map(x => x.n) })).filter(g => g.lista.length) }))
    .filter(b => b.grupos.length);
}
// Voto de una persona en una categoría y tamaño
export const votoDe = (voto, catId, t) => (voto && voto[catId] && typeof voto[catId] === "object" && voto[catId][t]) || "";
// Votos enviados antes de que existieran las clasificaciones
export const votoAnterior = voto => !!voto && Object.values(voto).some(v => typeof v === "string");
