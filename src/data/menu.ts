export type MenuPillar = 'barra' | 'burgers' | 'sushi' | 'sinalcohol';

export type MenuCategory =
  | 'spritz'
  | 'sour'
  | 'destilados'
  | 'cervezas'
  | 'hamburguesas'
  | 'veggie'
  | 'sandwiches'
  | 'sushi'
  | 'tablas'
  | 'papas'
  | 'sinalcohol';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  image?: string;
  servings: number;
  isVegetarian: boolean;
  isShareable?: boolean;
  isUpsell?: boolean;
  badge?: 'VEGGIE' | 'CASA' | 'POPULAR';
}

export interface CategoryMeta {
  id: MenuCategory;
  pillar: MenuPillar;
  label: string;
  shortNote: string;
}

export interface MenuPillarMeta {
  id: MenuPillar;
  label: string;
  subtitle: string;
  categories: MenuCategory[];
}

export interface FeaturedFamily {
  id: string;
  tag: string;
  shortLabel: string;
  title: string;
  description: string;
  targetCategory?: MenuCategory;
  targetSection?: 'eventos' | 'horarios';
  fromPrice?: number;
  plateImage: string;
  linkLabel: string;
  guestName: string;
  guestInitials: string;
  guestDate: string;
  guestRating: 5;
  guestComment: string;
}

export interface GallerySlide {
  id: string;
  menuItemId: string;
  category: MenuCategory;
  title: string;
  ingredients: string;
  image: string;
  price: number;
}

export const MENU_PILLARS: MenuPillarMeta[] = [
  {
    id: 'barra',
    label: 'Barra',
    subtitle: 'Spritz, Autor, Sour, Destilados & Schop',
    categories: ['spritz', 'sour', 'destilados', 'cervezas'],
  },
  {
    id: 'burgers',
    label: 'Burgers & Sándwiches',
    subtitle: 'Angus en brioche, Plant Based & Pan Frica',
    categories: ['hamburguesas', 'veggie', 'sandwiches'],
  },
  {
    id: 'sushi',
    label: 'Sushi & Compartir',
    subtitle: 'Rolls Especiales, Gohan, Tablas & Papas',
    categories: ['sushi', 'tablas', 'papas'],
  },
  {
    id: 'sinalcohol',
    label: 'Sin Alcohol',
    subtitle: 'Mocktails, Jugos Naturales & Limonadas',
    categories: ['sinalcohol'],
  },
];

export const MENU_CATEGORIES: CategoryMeta[] = [
  {
    id: 'spritz',
    pillar: 'barra',
    label: 'Spritz & Autor',
    shortNote: 'Aperol, Ramazzotti, St. Germain y coctelería signature del club',
  },
  {
    id: 'sour',
    pillar: 'barra',
    label: 'Sour & Clásicos',
    shortNote: 'Pisco Sour Peruano, Catedral, Mojitos, Piña Colada y clásicos de barra',
  },
  {
    id: 'destilados',
    pillar: 'barra',
    label: 'Destilados',
    shortNote: 'Piscos premium, Gin botánico, Whisky, Ron y licores',
  },
  {
    id: 'cervezas',
    pillar: 'barra',
    label: 'Schop & Vinos',
    shortNote: 'Schops Kunstmann, Kross, Austral, Altamira, vinos Gran Reserva y espumantes',
  },
  {
    id: 'hamburguesas',
    pillar: 'burgers',
    label: 'Burgers Angus & Chicken',
    shortNote: 'Servidas en pan brioche artesanal con papas fritas y salsa de la casa',
  },
  {
    id: 'veggie',
    pillar: 'burgers',
    label: 'Plant Based & Veggie',
    shortNote: 'Hamburguesas plant based y quinoa espinaca en pan brioche con papas',
  },
  {
    id: 'sandwiches',
    pillar: 'burgers',
    label: 'Sándwiches',
    shortNote: 'Servidos en pan frica acompañado de papas fritas',
  },
  {
    id: 'sushi',
    pillar: 'sushi',
    label: 'Sushi & Gohan',
    shortNote: 'Rolls especiales, furay, avocado, gohans y tablas de sushi',
  },
  {
    id: 'tablas',
    pillar: 'sushi',
    label: 'Tablas & Ceviche',
    shortNote: 'Tablas Fría, Del Mar y De Tierra junto a ceviche fresco para compartir',
  },
  {
    id: 'papas',
    pillar: 'sushi',
    label: 'Papas & Entradas',
    shortNote: 'Papas bravas, bacon, mechada, gyozas y bocados furay al centro',
  },
  {
    id: 'sinalcohol',
    pillar: 'sinalcohol',
    label: 'Mocktails & Bebidas',
    shortNote: 'Coctelería sin alcohol, jugos naturales, limonada e infusiones',
  },
];

export function getPillarForCategory(category: MenuCategory): MenuPillar {
  const found = MENU_CATEGORIES.find((c) => c.id === category);
  return found ? found.pillar : 'barra';
}

/**
 * Carta real y precios verificados desde Google Maps ("Club Urmeneta", Limache)
 * y fotografías oficiales de la carta impresa del local.
 */
export const MENU_ITEMS: MenuItem[] = [
  // SPRITZ & COCTELERÍA DE AUTOR
  {
    id: 'spritz-aperol',
    name: 'Aperol Spritz',
    category: 'spritz',
    description:
      'Aperol italiano, espumante brut bien frío, golpe de soda y rodaja fresca de naranja.',
    price: 7500,
    image: '/images/menu/bar-spritz.jpg',
    servings: 0,
    isVegetarian: true,
    isUpsell: true,
    badge: 'POPULAR',
  },
  {
    id: 'spritz-ramazzotti',
    name: 'Ramazzotti Spritz / Violetto',
    category: 'spritz',
    description:
      'Ramazzotti Rosato o Violetto con espumante brut, hielo cristalino y toque cítrico.',
    price: 7500,
    image: '/images/menu/bar-spritz.jpg',
    servings: 0,
    isVegetarian: true,
  },
  {
    id: 'spritz-st-germain',
    name: 'St. Germain Spritz',
    category: 'spritz',
    description:
      'Licor francés de flor de saúco, espumante seco, soda y twist cítrico fresco.',
    price: 7900,
    image: '/images/menu/bar-spritz.jpg',
    servings: 0,
    isVegetarian: true,
    badge: 'CASA',
  },
  {
    id: 'spritz-campari',
    name: 'Campari Spritz',
    category: 'spritz',
    description:
      'Clásico aperitivo italiano de notas amargas y cítricas con espumante y naranja.',
    price: 7500,
    servings: 0,
    isVegetarian: true,
  },
  {
    id: 'cocktail-frida',
    name: 'Frida · Espuma Rosa',
    category: 'spritz',
    description:
      'Coctelería de autor de Club Urmeneta con notas frutales frescas, cítricos y aroma a romero.',
    price: 6990,
    image: '/images/menu/bar-coctel-casa.jpg',
    servings: 0,
    isVegetarian: true,
    badge: 'CASA',
  },
  {
    id: 'cocktail-sangria',
    name: 'Sangría Urmeneta / Green Peach',
    category: 'spritz',
    description:
      'Especialidades de la casa preparadas al momento en copa balón bien fría.',
    price: 6990,
    image: '/images/menu/bar-coctel-casa.jpg',
    servings: 0,
    isVegetarian: true,
  },

  // SOUR & CLÁSICOS
  {
    id: 'sour-peruano',
    name: 'Pisco Sour Peruano',
    category: 'sour',
    description:
      'Limón sutil recién exprimido, espuma aterciopelada y gotas de Angostura. Formato Catedral disponible ($9.900).',
    price: 6900,
    servings: 0,
    isVegetarian: true,
    badge: 'POPULAR',
  },
  {
    id: 'sour-casa',
    name: 'Sour de la Casa / Whisky Sour',
    category: 'sour',
    description:
      'Preparado al momento en barra. También disponible Sour Nacional ($4.500), Sabor o Amaretto Sour ($4.900) y Chardonnay Sour ($5.500).',
    price: 5900,
    servings: 0,
    isVegetarian: true,
  },
  {
    id: 'sour-catedral',
    name: 'Sour Catedral',
    category: 'sour',
    description:
      'Formato XL del clásico sour recién batido en coctelera para alargar la conversación.',
    price: 9900,
    servings: 0,
    isVegetarian: true,
    badge: 'CASA',
  },
  {
    id: 'mojito-sabores',
    name: 'Mojito Cubano / Frutos Rojos',
    category: 'sour',
    description:
      'Ron blanco, hojas frescas de menta machacada, limón sutil, naranja y pulpa de frutos rojos o sabores.',
    price: 5900,
    image: '/images/menu/bar-mojitos.jpg',
    servings: 0,
    isVegetarian: true,
    isUpsell: true,
    badge: 'POPULAR',
  },
  {
    id: 'pina-colada',
    name: 'Piña Colada / Tequila Colada',
    category: 'sour',
    description:
      'Cremosa mezcla de ron o tequila con coco y piña natural servida en copa huracán con piña fresca.',
    price: 6500,
    image: '/images/menu/bar-pina-colada.jpg',
    servings: 0,
    isVegetarian: true,
  },
  {
    id: 'clasicos-barra',
    name: 'Negroni / Old Fashioned / Margarita',
    category: 'sour',
    description:
      'Clásicos de coctelería internacional: Negroni, Manhattan, Old Fashioned, Cosmopolitan, Daiquiri, Mai Tai y Tropical Gin.',
    price: 6900,
    servings: 0,
    isVegetarian: true,
  },

  // DESTILADOS (precios verificados de carta impresa en Google Maps)
  {
    id: 'gin-hendricks',
    name: 'Hendrick’s Gin',
    category: 'destilados',
    description:
      'Copa balón con agua tónica y botánicos frescos. También Bulldog Gin disponible ($7.900).',
    price: 8500,
    servings: 0,
    isVegetarian: true,
    badge: 'CASA',
  },
  {
    id: 'gin-clasicos',
    name: 'Tanqueray / Bombay / Beefeater',
    category: 'destilados',
    description:
      'Tanqueray clásico, Sevilla o Royale, Bombay Sapphire o Beefeater Pink servidos bien fríos con tónica.',
    price: 6900,
    servings: 0,
    isVegetarian: true,
    badge: 'POPULAR',
  },
  {
    id: 'pisco-mistral',
    name: 'Mistral 35° / Alto del Carmen 35°',
    category: 'destilados',
    description:
      'Combinado clásico chileno. Disponibles 40° ($5.600), Horcón Quemado / Los Nichos ($5.900), Nobel ($6.500) y Waqar / Kappa ($8.900).',
    price: 5200,
    servings: 0,
    isVegetarian: true,
  },
  {
    id: 'whisky-jack',
    name: 'Jack Daniel’s N°7 / Johnnie Walker Black',
    category: 'destilados',
    description:
      'Servido a elección en las rocas o combinado. También Honey·Apple·Fire ($7.900), Chivas 12 ($7.800) y Gentleman Jack ($11.000).',
    price: 7500,
    servings: 0,
    isVegetarian: true,
  },
  {
    id: 'ron-havana',
    name: 'Havana Especial / Bacardí Añejo',
    category: 'destilados',
    description:
      'Ron con bebida y limón. Disponibles Havana Reserva ($5.900), Pampero ($6.900) y Havana 7 Años ($7.500).',
    price: 5200,
    servings: 0,
    isVegetarian: true,
  },
  {
    id: 'fernet-licores',
    name: 'Fernet Branca / Jägermeister / Campari',
    category: 'destilados',
    description:
      'Licores de barra servidos al gusto. También Araucano ($4.500), Amaretto Disaronno, Baileys y Frangelico ($5.900).',
    price: 5500,
    servings: 0,
    isVegetarian: true,
  },

  // CERVEZAS, SCHOP & VINOS (precios verificados de carta impresa en Google Maps)
  {
    id: 'schop-kunstmann',
    name: 'Schop Kunstmann Torobayo',
    category: 'cervezas',
    description:
      'Pale Ale artesanal servida directo del barril. Base chelada $1.500 · Base michelada $1.800.',
    price: 5200,
    servings: 0,
    isVegetarian: true,
    isUpsell: true,
    badge: 'POPULAR',
  },
  {
    id: 'schop-kross-austral',
    name: 'Schop Austral Calafate / Kross Golden',
    category: 'cervezas',
    description:
      'Variedades artesanales nacionales bien heladas. Schop Kross 5 disponible a $5.900.',
    price: 5200,
    servings: 0,
    isVegetarian: true,
  },
  {
    id: 'cerveza-altamira',
    name: 'Cerveza Artesanal Altamira',
    category: 'cervezas',
    description:
      'Cerveza artesanal regional en botella. Cerveza botella 330 cc tradicional disponible a $3.800.',
    price: 4500,
    servings: 0,
    isVegetarian: true,
  },
  {
    id: 'vinos-gran-reserva',
    name: 'Vino Gran Reserva (750 cc)',
    category: 'cervezas',
    description:
      'Castillo de Molina o Santa Ema ($16.000), Casillero del Diablo Reserva Privada ($18.000), Tarapacá ($20.000) y Miguel Torres ($21.000).',
    price: 16000,
    servings: 0,
    isVegetarian: true,
    isShareable: true,
  },
  {
    id: 'espumantes',
    name: 'Espumante Valdivieso / Viñamar (750 cc)',
    category: 'cervezas',
    description:
      'Botella helada para brindar en mesa. Botellín Valdivieso ($4.500) y Riccadonna ($21.000).',
    price: 15000,
    servings: 0,
    isVegetarian: true,
    isShareable: true,
  },

  // HAMBURGUESAS ANGUS & CHICKEN (precios verificados Google Maps)
  {
    id: 'burger-club-urmeneta',
    name: 'Hamburguesa Club Urmeneta',
    category: 'hamburguesas',
    description:
      'Carne Angus en pan brioche artesanal con tocino crocante, queso azul, champiñones salteados, cebolla caramelizada, papas fritas y salsa de la casa.',
    price: 9490,
    image: '/images/menu/comida-burger.jpg',
    servings: 1,
    isVegetarian: false,
    badge: 'CASA',
  },
  {
    id: 'burger-champi-cheese',
    name: 'Hamburguesa Angus Champi Cheese',
    category: 'hamburguesas',
    description:
      'Hamburguesa Angus sellada a la plancha con champiñones salteados y queso fundido en pan brioche, con papas fritas y salsa de la casa.',
    price: 8990,
    image: '/images/menu/comida-burger-angus.jpg',
    servings: 1,
    isVegetarian: false,
    badge: 'POPULAR',
  },
  {
    id: 'burger-italiana-cheese',
    name: 'Hamburguesa Angus Italiana / Cheese',
    category: 'hamburguesas',
    description:
      'Carne Angus en pan brioche con palta hass fresca, tomate, mayonesa de la casa y queso cheddar opcional, acompañada de papas fritas.',
    price: 8990,
    image: '/images/menu/comida-burger.jpg',
    servings: 1,
    isVegetarian: false,
  },
  {
    id: 'burger-rodeo',
    name: 'Hamburguesa Angus Rodeo',
    category: 'hamburguesas',
    description:
      'Carne Angus en pan brioche con toque ahumado estilo rodeo, queso derretido y papas fritas crujientes. Extra hamburguesa $2.500.',
    price: 8990,
    image: '/images/menu/comida-burger-angus.jpg',
    servings: 1,
    isVegetarian: false,
  },
  {
    id: 'burger-el-cuarto',
    name: 'Hamburguesa El Cuarto / Clásica',
    category: 'hamburguesas',
    description:
      'Receta clásica americana en pan brioche tibio con queso fundido, papas fritas y salsa de la casa.',
    price: 8490,
    servings: 1,
    isVegetarian: false,
  },
  {
    id: 'burger-chicken-coleslaw',
    name: 'Chicken King Coleslaw / Clásica',
    category: 'hamburguesas',
    description:
      'Pechuga de pollo crocante en pan brioche con ensalada coleslaw cremosa o versión italiana ($8.490) y papas fritas.',
    price: 8990,
    servings: 1,
    isVegetarian: false,
  },

  // PLANT BASED & QUINOA ESPINACA (verificados en Google Maps y reseña de Carla Pereda O)
  {
    id: 'veggie-champi-cheese',
    name: 'Champi Cheese Plant Based',
    category: 'veggie',
    description:
      'Una de las favoritas de la casa: hamburguesa plant based o quinoa espinaca con champiñones salteados, queso fundido, pan brioche y papas fritas.',
    price: 9490,
    image: '/images/menu/comida-burger.jpg',
    servings: 1,
    isVegetarian: true,
    badge: 'POPULAR',
  },
  {
    id: 'veggie-pulled-mushroom',
    name: 'Pulled Mushroom BBQ',
    category: 'veggie',
    description:
      'Champiñones desmechados glaseados en salsa BBQ ahumada sobre base vegetal en pan brioche con papas fritas.',
    price: 9490,
    image: '/images/menu/comida-burger-angus.jpg',
    servings: 1,
    isVegetarian: true,
    badge: 'VEGGIE',
  },
  {
    id: 'veggie-italiana',
    name: 'Plant Based Italiana / Clásica',
    category: 'veggie',
    description:
      'Hamburguesa vegetal o quinoa espinaca con palta fresca, tomate y aderezo en pan brioche acompañada de papas fritas.',
    price: 8990,
    servings: 1,
    isVegetarian: true,
    badge: 'VEGGIE',
  },

  // SÁNDWICHES EN PAN FRICA (verificados Google Maps)
  {
    id: 'sandwich-marino',
    name: 'Sándwich Marino (Reineta Apanada)',
    category: 'sandwiches',
    description:
      'Filete de reineta apanada crujiente en pan frica tibio acompañado de papas fritas y salsa de la casa.',
    price: 9990,
    servings: 1,
    isVegetarian: false,
    badge: 'CASA',
  },
  {
    id: 'sandwich-italiano-luco',
    name: 'Sándwich Italiano / Barros Luco',
    category: 'sandwiches',
    description:
      'Clásicos chilenos servidos en pan frica con palta y tomate o abundante queso derretido, más papas fritas.',
    price: 9490,
    servings: 1,
    isVegetarian: false,
  },
  {
    id: 'sandwich-chacarero',
    name: 'Sándwich Chacarero',
    category: 'sandwiches',
    description:
      'Carne a la plancha con porotos verdes, tomate fresco y ají verde en pan frica con papas fritas.',
    price: 8990,
    servings: 1,
    isVegetarian: false,
  },

  // SUSHI & GOHAN (verificados Google Maps)
  {
    id: 'sushi-sake-crunch',
    name: 'Sake Crunch / Crunchy Roll',
    category: 'sushi',
    description:
      'Roll especial de salmón fresco y textura crocante preparado al momento en nuestra barra de sushi.',
    price: 12900,
    image: '/images/menu/comida-sushi.jpg',
    servings: 1.5,
    isVegetarian: false,
    isShareable: true,
    badge: 'POPULAR',
  },
  {
    id: 'sushi-sake-grill',
    name: 'Sake Grill / Peanut Cheese',
    category: 'sushi',
    description:
      'Rolls especiales de la casa con salmón sellado o notas cremosas de queso crema y maní tostado ($11.900).',
    price: 10990,
    image: '/images/menu/comida-sushi.jpg',
    servings: 1.5,
    isVegetarian: false,
    isShareable: true,
    badge: 'CASA',
  },
  {
    id: 'sushi-california-rainbow',
    name: 'California Rainbow / Light Roll sin Arroz',
    category: 'sushi',
    description:
      'Clásico envuelto multicolor o versión Light sin arroz ($9.990). También Tako Roll ($7.990) y Baby Spicy ($7.800).',
    price: 8990,
    image: '/images/menu/comida-sushi.jpg',
    servings: 1,
    isVegetarian: false,
  },
  {
    id: 'sushi-furay-avocado',
    name: 'Rolls Furay / Avocado / Cheese',
    category: 'sushi',
    description:
      'Rolls clásicos envueltos en panko crocante ($4.990–$5.990), palta fresca o queso crema ($5.990–$7.990).',
    price: 5990,
    image: '/images/menu/comida-sushi.jpg',
    servings: 1,
    isVegetarian: false,
  },
  {
    id: 'sushi-gohan',
    name: 'Gohan Ebi / Sake / Maguro / Tako',
    category: 'sushi',
    description:
      'Bowl de arroz de sushi tibio con proteína a elección, palta, queso crema y ciboulette ($6.990–$7.990).',
    price: 6990,
    servings: 1,
    isVegetarian: false,
  },
  {
    id: 'sushi-tablas',
    name: 'Tablas de Sushi (15, 20, 32 Hot o 42 pzs)',
    category: 'sushi',
    description:
      'Combinaciones pensadas para la mesa con rolls fríos, avocado, sésamo y calientes en panko.',
    price: 15990,
    image: '/images/menu/comida-sushi.jpg',
    servings: 2.5,
    isVegetarian: false,
    isShareable: true,
  },

  // TABLAS & CEVICHE (verificados Google Maps y reseñas reales)
  {
    id: 'ceviche-club',
    name: 'Ceviche de la Casa',
    category: 'tablas',
    description:
      'Ceviche fresco de salmón y mariscos marinados en cítricos con cebolla morada, cilantro, merkén y rosa de palta.',
    price: 12990,
    image: '/images/menu/comida-ceviche.jpg',
    servings: 1.5,
    isVegetarian: false,
    isShareable: true,
    badge: 'POPULAR',
  },
  {
    id: 'tabla-caliente-tierra',
    name: 'Tabla Caliente De Tierra',
    category: 'tablas',
    description:
      'Generosa tabla al centro con carne y champiñones salteados, chorizos en paila de greda, tenders crocantes, empanaditas de queso, pebre y salsas.',
    price: 18990,
    image: '/images/menu/comida-tabla.jpg',
    servings: 3,
    isVegetarian: false,
    isShareable: true,
    badge: 'CASA',
  },
  {
    id: 'tabla-fria',
    name: 'Tabla Fría Club Urmeneta',
    category: 'tablas',
    description:
      'Selección fría para picar junto a un vino Gran Reserva o coctelería de la barra.',
    price: 18990,
    image: '/images/menu/comida-tabla.jpg',
    servings: 2.5,
    isVegetarian: false,
    isShareable: true,
  },
  {
    id: 'especiales-tataki',
    name: 'Sakana / Maguro Tataki · Sake Teriyaki',
    category: 'tablas',
    description:
      'Especiales de cocina nikkei: Sake Teriyaki o Sakana Tataki ($12.990) y Maguro Tataki ($14.990).',
    price: 12990,
    servings: 1.5,
    isVegetarian: false,
  },

  // PAPAS FRITAS & ENTRADAS CALIENTES (verificados Google Maps)
  {
    id: 'papas-mechada',
    name: 'Papas Mechada / Bacon',
    category: 'papas',
    description:
      'Abundante fuente de papas fritas para compartir con carne mechada jugosa ($17.990) o versión Bacon ($15.990).',
    price: 17990,
    servings: 2.5,
    isVegetarian: false,
    isShareable: true,
    badge: 'POPULAR',
  },
  {
    id: 'papas-veggie',
    name: 'Papas Veggie',
    category: 'papas',
    description:
      'Papas fritas o rústicas coronadas con vegetales salteados, champiñones y salsas de la casa para compartir.',
    price: 14990,
    servings: 2,
    isVegetarian: true,
    isShareable: true,
    badge: 'VEGGIE',
  },
  {
    id: 'papas-bravas',
    name: 'Papas Bravas',
    category: 'papas',
    description:
      'Papas doradas servidas con salsa brava especiada para abrir el apetito en mesa.',
    price: 10990,
    servings: 2,
    isVegetarian: true,
    isShareable: true,
  },
  {
    id: 'entradas-furay',
    name: 'Ebi / Sake / Tako / Maguro Furay',
    category: 'papas',
    description:
      'Bocados apanados en panko crocante recién fritos, servidos con pocillo de soya y salsas.',
    price: 4380,
    image: '/images/menu/comida-entradas.jpg',
    servings: 1,
    isVegetarian: false,
    isUpsell: true,
  },
  {
    id: 'entradas-gyozas',
    name: 'Gyozas / Bocados Crispy',
    category: 'papas',
    description:
      'Empanaditas japonesas doradas o bocados crispy recién salidos de cocina con salsa de soya.',
    price: 2990,
    image: '/images/menu/comida-entradas.jpg',
    servings: 1,
    isVegetarian: true,
    isUpsell: true,
  },

  // SIN ALCOHOL & BEBIDAS (precios verificados de carta impresa en Google Maps)
  {
    id: 'mocktail-casa',
    name: 'Mocktails Sin Alcohol (Mojito / Piña Colada)',
    category: 'sinalcohol',
    description:
      'Piña Colada, Mojito, Caipiriña o Primavera preparados al momento en barra sin alcohol.',
    price: 5000,
    image: '/images/menu/bar-pina-colada.jpg',
    servings: 0,
    isVegetarian: true,
    badge: 'CASA',
  },
  {
    id: 'limonada-jugo',
    name: 'Limonada / Jugo Natural',
    category: 'sinalcohol',
    description:
      'Limonada fresca o jugo natural de fruta recién preparado en barra.',
    price: 4200,
    servings: 0,
    isVegetarian: true,
  },
  {
    id: 'redbull-infusion',
    name: 'Red Bull / Té e Infusiones',
    category: 'sinalcohol',
    description:
      'Bebida energética Red Bull ($4.000) o variedad de té e infusiones calientes ($2.000).',
    price: 4000,
    servings: 0,
    isVegetarian: true,
  },
];

/**
 * Reseñas 100% REALES y textuales extraídas directamente de Google Maps ("Club Urmeneta", Limache).
 */
export const FEATURED_FAMILIES: FeaturedFamily[] = [
  {
    id: 'featured-barra',
    tag: 'Coctelería & Spritz',
    shortLabel: 'Barra',
    title: 'Coctelería de autor, spritz y schops en Limache',
    description:
      'Aperol y Ramazzotti Spritz, Pisco Sour Peruano y Catedral, mojitos de frutos rojos, destilados premium y schops artesanales.',
    targetCategory: 'spritz',
    fromPrice: 4500,
    plateImage: '/images/menu/bar-spritz.jpg',
    linkLabel: 'Ver barra y precios',
    guestName: 'Hian',
    guestInitials: 'HI',
    guestDate: 'Reseña en Google · Hace 8 meses',
    guestRating: 5,
    guestComment:
      'Súper recomendado, súper preocupados por la experiencia de cada cliente, si pides algo lo hacen al momento. Por el lado de la comida, espectacular y mucha variedad y los tragos van por el mismo camino. Experiencia 10/10.',
  },
  {
    id: 'featured-burgers',
    tag: 'Burgers Angus & Veggie',
    shortLabel: 'Burgers',
    title: 'Hamburguesas Angus y plant based en pan brioche',
    description:
      'Desde la Club Urmeneta con queso azul y tocino hasta nuestras opciones Champi Cheese y Pulled Mushroom BBQ 100% vegetales.',
    targetCategory: 'hamburguesas',
    fromPrice: 8490,
    plateImage: '/images/menu/comida-burger.jpg',
    linkLabel: 'Ver burgers y veggie',
    guestName: 'Carla Pereda O (Nuez)',
    guestInitials: 'CP',
    guestDate: 'Reseña en Google · Hace 2 semanas',
    guestRating: 5,
    guestComment:
      'Me gusta mucho la hamburguesa champi cheese de este lugar, soy vegetariana y se agradece el que tengan algunas opciones... la última vez que fui estaba el happy hour y los tragos estaban muy ricos. La atención es muy buena igualmente.',
  },
  {
    id: 'featured-sushi',
    tag: 'Sushi, Ceviche & Tablas',
    shortLabel: 'Sushi & Tablas',
    title: 'Rolls especiales, ceviche fresco y tablas al centro',
    description:
      'Sake Crunch, California Rainbow, gohans, ceviche con rosa de palta y tablas calientes pensadas para disfrutar en grupo.',
    targetCategory: 'sushi',
    fromPrice: 5990,
    plateImage: '/images/menu/comida-sushi.jpg',
    linkLabel: 'Ver sushi y tablas',
    guestName: 'Daniela Porcel',
    guestInitials: 'DP',
    guestDate: 'Reseña en Google · Hace 1 año',
    guestRating: 5,
    guestComment:
      'Recomendable. Excelente comida (tablas), buena preparación de cocktails y buen ambiente.',
  },
  {
    id: 'featured-ambiente',
    tag: 'Loungebar & Escenario',
    shortLabel: 'Ambiente',
    title: 'Diseño rústico, patio techado y noches en vivo',
    description:
      'Muros de ladrillo, terraza con luces cálidas, escenario para bandas tributo, stand-up comedy y fiestas 90s–2000s en Av. Urmeneta 31.',
    targetSection: 'eventos',
    plateImage: '/images/ambiente-club.jpg',
    linkLabel: 'Ver noches y eventos',
    guestName: 'Francisca Gutierrez Anavalon',
    guestInitials: 'FG',
    guestDate: 'Reseña en Google · Hace 1 año',
    guestRating: 5,
    guestComment:
      'Muy linda infraestructura, la atención es muy buena, la carta tiene gran variedad, el local es higiénico y presenta un diseño único, rústico y acogedor, representa sin duda la ideosincracia de Limache.',
  },
];

export const GALLERY_SLIDES: GallerySlide[] = [
  {
    id: 'gal-1',
    menuItemId: 'spritz-aperol',
    category: 'spritz',
    title: 'Aperol & Ramazzotti Spritz',
    ingredients:
      'Servidos bien fríos con espumante brut, soda y rodaja fresca de naranja sobre nuestros posavasos de la casa.',
    image: '/images/menu/bar-spritz.jpg',
    price: 7500,
  },
  {
    id: 'gal-2',
    menuItemId: 'burger-club-urmeneta',
    category: 'hamburguesas',
    title: 'Hamburguesa Club Urmeneta',
    ingredients:
      'Pan brioche dorado con sésamo, carne Angus, queso azul, tocino crocante, champiñones, cebolla caramelizada y papas rústicas.',
    image: '/images/menu/comida-burger.jpg',
    price: 9490,
  },
  {
    id: 'gal-3',
    menuItemId: 'sushi-sake-crunch',
    category: 'sushi',
    title: 'Rolls Especiales & Furay',
    ingredients:
      'Selección de sushi recién enrollado en sésamo y panko crocante junto a nuestras salsas de la casa.',
    image: '/images/menu/comida-sushi.jpg',
    price: 12900,
  },
  {
    id: 'gal-4',
    menuItemId: 'ceviche-club',
    category: 'tablas',
    title: 'Ceviche de la Casa',
    ingredients:
      'Salmón fresco marinado en cítricos con cebolla morada, cilantro, toque de merkén y rosa de palta.',
    image: '/images/menu/comida-ceviche.jpg',
    price: 12990,
  },
  {
    id: 'gal-5',
    menuItemId: 'mojito-sabores',
    category: 'sour',
    title: 'Mojito de Frutos Rojos',
    ingredients:
      'Menta fresca machacada, naranja, hielo cristalino y pulpa frutal para acompañar el happy hour.',
    image: '/images/menu/bar-mojitos.jpg',
    price: 5900,
  },
  {
    id: 'gal-6',
    menuItemId: 'tabla-caliente-tierra',
    category: 'tablas',
    title: 'Tabla Caliente De Tierra',
    ingredients:
      'Carne y champiñones salteados, chorizos en greda, chicken tenders, empanaditas de queso, pebre y salsas.',
    image: '/images/menu/comida-tabla.jpg',
    price: 18990,
  },
  {
    id: 'gal-7',
    menuItemId: 'burger-champi-cheese',
    category: 'hamburguesas',
    title: 'Angus Champi Cheese',
    ingredients:
      'Carne Angus en pan brioche de sésamo negro, champiñones salteados, queso fundido y papas fritas crujientes.',
    image: '/images/menu/comida-burger-angus.jpg',
    price: 8990,
  },
  {
    id: 'gal-8',
    menuItemId: 'pina-colada',
    category: 'sour',
    title: 'Piña Colada de la Casa',
    ingredients:
      'Cremosa mezcla de ron o tequila con coco y piña natural servida en copa huracán con rodaja de piña fresca.',
    image: '/images/menu/bar-pina-colada.jpg',
    price: 6500,
  },
];
