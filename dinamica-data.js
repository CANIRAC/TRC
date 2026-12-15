// ============================================================
//  DINÁMICA: Premio al Mérito Restaurantero
//  Contenido de los dos formularios (especialidad y votaciones).
//  Para cambiar fechas, categorías o nominados, edita este archivo.
// ============================================================

export const EVENTO = {
  nombre: "Premio al Mérito Restaurantero",
  edicion: "Primera Edición",
  fecha: "12 de febrero de 2026",
  hora: "8:00 pm",
  lugar: "Centro de Convenciones de Torreón",
  cuota: 1500 // cuota de recuperación por persona (MXN)
};

// Formulario 1: especialidad del restaurante (categoría en la que participa)
export const ESPECIALIDADES = [
  "Regional Mexicana (Gorditas, Lonches, Tamales, Antojitos)",
  "Cocina Urbana (Tacos, Barbacoa, Carnitas)",
  "Restaurante Tradicional de México",
  "Americana (Hamburguesas, Hotdogs, Alitas, Papas fritas)",
  "Desayunos",
  "Árabe",
  "Italiana",
  "Oriental",
  "Pescados y Mariscos",
  "Internacional",
  "Grill",
  "Saludable",
  "Cafetería",
  "Bar",
  "Panadería",
  "Heladería",
  "Catering",
  "Comedor Industrial"
];

// Formulario 2: votaciones (un favorito por categoría)
export const CATEGORIAS_VOTO = [
  { id: "regional", nombre: "Regional Mexicana", emoji: "🌮", nominados: [
    "Gorditas La Pestaña", "Menudo Legendarios", "La Blanquita", "Tamales de la Colonia", "Tio Taco",
    "Gorditas Ranitas", "Gordymania Suc Triana", "Centro Gordero Suc Abastos", "Saldaña Tortas Suc Juarez Palacio",
    "Saldaña Tortas Suc Juarez Centro", "Gorditas Majaderas Suc El Rosario y Suc La Hacienda", "Centro Gordero Suc Fresno",
    "Gorditas La Cuaja", "Gorditas Majaderas Suc Abasolo", "La Patita", "Gordymania Suc Rosita"] },
  { id: "urbana", nombre: "Cocina Urbana", emoji: "🌯", nominados: [
    "Tacos Don Gus", "La Cabaña del Pastorcito", "Bonita Taquería de la Laguna", "Tacostao", "Taquería la Joya",
    "Taco Taco", "Carnitas el Puente", "Carnitas Laura la Mexicana", "Chalos Barbacoa de Borrego", "Los Quinques", "Foga"] },
  { id: "tradicional", nombre: "Restaurante Tradicional de México", emoji: "🫔", nominados: [
    "Pueblito O.K. Maguey", "La Cochera Fresno", "La Cocina de Vale", "Los Farolitos Suc Fresno, Gómez y Drive Thru",
    "La Majada", "Garza Cantina Social", "Restaurante Providencia", "Alma Norte", "Los Farolitos Suc Senderos", "Brassa",
    "Pollo Loco", "Restaurante la Fuente", "Frays", "Los Farolitos Suc Triangulito", "Bugo y Bogo",
    "La Cochera Suc Torreón Jardín", "Los Farolitos Suc Viñedos", "Sabor a Lerdo", "Arrachera Trc",
    "Restaurante El Vitral", "Restaurante-Bar Zopilote"] },
  { id: "americana", nombre: "Americana", emoji: "🍔", nominados: [
    "Crust Smash Burgers", "Noirs Pizza", "The Haps", "Hamburguesas de Lazaro", "Subway Suc Triana",
    "La Kahlo Wings & Beer", "Hamburguesas Lucky", "Lucky Rooster", "Churchs Chicken", "Subway Suc Diagonal", "Burgen",
    "Las Alitas", "Perros Fancy Jochos", "Full Wings", "Peter Piper Pizza", "Rocket Papas", "Burger & Beer",
    "La Quinta Pizza & Drinks", "Tombstone"] },
  { id: "desayunos", nombre: "Desayunos", emoji: "🍳", nominados: [
    "Las Marías", "Cordelia Restaurante", "Vualá", "Raadas", "Las Doñas Chilaquiles", "Romero Nuez", "Patachueca",
    "Buffet Casa Laguna", "Cayetana TRC", "Pronto", "Mesón Buen Valle"] },
  { id: "arabe", nombre: "Árabe", emoji: "🧆", nominados: ["Filo", "El Chamuco"] },
  { id: "italiana", nombre: "Italiana", emoji: "🍝", nominados: [
    "Trattoria", "Baldoria", "Puccinos", "Spiral", "Noma", "Silvestro Trattoria", "Staglio", "Mezzo", "Brooklyn Pizza",
    "Bella Napoli", "Estacion 33 Pizza & More", "Amadetti Pizzeria"] },
  { id: "oriental", nombre: "Oriental", emoji: "🍣", nominados: [
    "Sushi Star", "Yasuko", "Happy Wok!", "Shoku", "Oriental Grill", "Sushiitto", "We roll Sushi", "Bonxi", "Baby Panda"] },
  { id: "mariscos", nombre: "Pescados y Mariscos", emoji: "🦐", nominados: [
    "Riviera fish & Grill", "El Caribeño", "Los Plebes Marisquería", "Pinabete", "Los Mariskoos del Huari",
    "El Ancla de Baldemar", "Charly Beach", "Muelle 817", "El Barquito"] },
  { id: "internacional", nombre: "Internacional", emoji: "🌍", nominados: [
    "Casa del Panini", "Bistro California Cuisine", "Toto Bistro", "Casa de las Flores",
    "La Vista en Hotel Azul Talavera", "Malverde", "Bonito", "Rancho Adelitas"] },
  { id: "grill", nombre: "Grill", emoji: "🥩", nominados: [
    "Laguna Norte", "Quincho Alta Parrillería", "Steak Palenque", "Nicanor", "Mochomos", "The Mezquite",
    "La Espada Gaucha", "Umo Penthouse", "San Miguel Steak House", "1900 Steakhouse", "Garufa", "Costy Burger",
    "Mr Pampas", "D'Sam Grill"] },
  { id: "saludable", nombre: "Saludable", emoji: "🥗", nominados: [
    "Green Gourmet", "Super Salads", "Sweet and Fit", "Mercadito Gourmet", "La Bowleria", "KiwiGo", "Boru",
    "Blatt Salat Haus", "Nutrición Colectiva"] },
  { id: "cafeteria", nombre: "Cafetería", emoji: "☕", nominados: [
    "Kokof", "Loop Specialty Coffee Roasters", "Grazie", "Apapacho Café", "Sinfonía Café & Cultura", "Buzz Café",
    "The Cookie Lab", "Cinnabon", "Restaurante Hotel Fiesta Inn", "Café Casa Juarez", "Apéro Café", "Monab Café"] },
  { id: "bar", nombre: "Bar", emoji: "🍸", nominados: [
    "Zaragoza Cocktail Bar", "Sweet Caroline Piano Bar", "El Botín", "Colón 286"] },
  { id: "panaderia", nombre: "Panadería", emoji: "🥐", nominados: [
    "Cruasan Boulangerie", "Macarius", "Del Granero", "Il Bombolone Panadería"] },
  { id: "heladeria", nombre: "Heladería", emoji: "🍦", nominados: [
    "Frozen Vegan", "Capri Suc Viñedos", "Productos Dass", "Capri Suc Constitución"] },
  { id: "catering", nombre: "Catering", emoji: "🍽️", nominados: [
    "AP Catering", "Chef Orozco Catering", "Chef Gidi Catering", "Homero Arras Catering", "Catering Alberto Barajas"] },
  { id: "comedor", nombre: "Comedor Industrial", emoji: "🏭", nominados: [
    "Comedores Soleo", "Inari Comedores Industriales", "Deli Dieta"] }
];

// Para comparar restaurantes escritos distinto ("La Patita" = "la patita ")
export const normaliza = s => (s || "").toString().normalize("NFD").replace(/[̀-ͯ]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
