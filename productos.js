// ====== CONFIGURACIÓN ======
// Tu número de WhatsApp con código de país, sin "+" ni espacios (ejemplo: 51999888777)
const WHATSAPP = "51942935803";
const TITULO = "Productos traidos de mi viaje a USA";
const SUBTITULO = "Escríbeme por WhatsApp para reservar.";
const MONEDA = "S/"; // Cambia según tu moneda: "$", "S/", "€", etc.
// Dirección pública de la web (se usa en los enlaces que se comparten por WhatsApp).
const SITIO = "https://ventas.alfalfita.cloud/";
// ID de medición de Google Analytics 4 (formato "G-XXXXXXXXXX"). Si lo dejas vacío, no se mide nada.
const GA_ID = "G-HEZX7QQ7YL";

// ====== ARTÍCULOS ======
// Para agregar uno, copia un bloque y cambia los datos.
// "imagen": ruta a una foto dentro de la carpeta "fotos" (ej: "fotos/bolso.jpg"). Si la dejas vacía se muestra un recuadro.
// "categoria": agrupa los artículos en los filtros de la web (Tecnología, Belleza, etc.).
// "marca": nombre de la marca (dato interno, no se muestra en la tarjeta).
// "stock": unidades disponibles. Si lo omites no se muestra.
// "precioRegular": (opcional) precio en otras tiendas. Se muestra tachado con el % de ahorro; "precio" es el precio oferta.
// "incluye": convierte el artículo en un PACK. Lista los nombres EXACTOS de los artículos incluidos.
//   El precio de comparación (suma del "precioRegular" de cada artículo incluido), el stock (el menor de los incluidos) y el estado "vendido" se calculan solos.
// "vendido": true marca el artículo como vendido.
// IMPORTANTE: precioRegular y stock son DATOS DE EJEMPLO (marcados con "// EJEMPLO").
// Reemplázalos por los reales antes de compartir la web.
const PRODUCTOS = [
  {
    nombre: "Pack Apple: iPhone + Apple Watch + AirPods",
    categoria: "Packs",
    descripcion: "iPhone 18 Pro Max, Apple Watch SE 3 y AirPods Pro 3 en un solo pack.",
    precio: 7050,
    incluye: ["Apple iPhone 18 Pro Max", "Apple Watch SE 3", "Apple AirPods Pro 3"],
    imagen: "fotos/pack-apple.webp",
    vendido: true,
  },
  {
    nombre: "Apple iPhone 18 Pro Max",
    marca: "Apple",
    categoria: "Tecnología",
    descripcion: "256 GB, color borgoña. Traído de USA.",
    precio: 5250,
    precioRegular: 5990, // EJEMPLO
    stock: 1, // EJEMPLO
    imagen: "fotos/iphone-18-pro-max.webp",
    vendido: true,
  },
  {
    nombre: "Depilador Philips Lumea 9000 IPL",
    marca: "Philips",
    categoria: "Belleza",
    descripcion: "Depilación con luz pulsada para cuerpo, rostro, bikini y axilas.",
    precio: 2750,
    precioRegular: 3290, // EJEMPLO
    stock: 1, // EJEMPLO
    imagen: "fotos/philips-lumea.webp",
    vendido: false,
  },
  {
    nombre: "Apple AirPods Pro 3",
    marca: "Apple",
    categoria: "Tecnología",
    descripcion: "Audífonos inalámbricos con cancelación activa de ruido.",
    precio: 800,
    precioRegular: 949, // EJEMPLO
    stock: 1, // EJEMPLO
    imagen: "fotos/airpods-pro-3.webp",
    vendido: false,
  },
  {
    nombre: "Apple Watch SE 3",
    marca: "Apple",
    categoria: "Tecnología",
    descripcion: "Reloj inteligente en color beige.",
    precio: 1100,
    precioRegular: 1299, // EJEMPLO
    stock: 1, // EJEMPLO
    imagen: "fotos/apple-watch-se3.webp",
    vendido: true,
  },
  {
    nombre: "Kindle Oasis",
    marca: "Amazon",
    categoria: "Tecnología",
    descripcion: "Lector de libros electrónicos con 32 GB de almacenamiento.",
    precio: 990,
    precioRegular: 1190, // EJEMPLO
    stock: 1, // EJEMPLO
    imagen: "fotos/kindle-oasis.webp",
    vendido: false,
  },
  {
    nombre: "Zapatillas PUMA Foreverrun Nitro",
    marca: "PUMA",
    categoria: "Ropa y calzado",
    descripcion: "Zapatillas de running para hombre. Talla 9 US / 42 EUR.",
    precio: 600,
    precioRegular: 749, // EJEMPLO
    stock: 1, // EJEMPLO
    imagen: "fotos/puma.webp",
    vendido: false,
  },
  {
    nombre: "Short Nike Standard Fit",
    marca: "Nike",
    categoria: "Ropa y calzado",
    descripcion: "Talla 30, color celeste.",
    precio: 140,
    precioRegular: 189, // EJEMPLO
    stock: 1, // EJEMPLO
    imagen: "fotos/short-nike.webp",
    vendido: false,
  },
  {
    nombre: "eos Shea Better, loción corporal",
    marca: "eos",
    categoria: "Belleza",
    descripcion: "Aroma Vanilla Cashmere. Frasco de 473 ml.",
    precio: 80,
    precioRegular: 119, // EJEMPLO
    stock: 1, // EJEMPLO
    imagen: "fotos/eos-locion.webp",
    vendido: false,
  },
  {
    nombre: "TheraBreath enjuague bucal blanqueador",
    marca: "TheraBreath",
    categoria: "Cuidado bucal",
    descripcion: "Sabor Dazzling Mint. Botella de 1 litro.",
    precio: 110,
    precioRegular: 149, // EJEMPLO
    stock: 1, // EJEMPLO
    imagen: "fotos/therabreath-enjuague.webp",
    vendido: false,
  },
  {
    nombre: "TheraBreath enjuague bucal (tamaño pequeño)",
    marca: "TheraBreath",
    categoria: "Cuidado bucal",
    descripcion: "Presentación pequeña, práctica para llevar.",
    precio: 28,
    precioRegular: 39, // EJEMPLO
    stock: 3, // EJEMPLO
    imagen: "fotos/therabreath.webp",
    vendido: false,
  },
  {
    nombre: "TheraBreath pasta de dientes blanqueadora",
    marca: "TheraBreath",
    categoria: "Cuidado bucal",
    descripcion: "Pack de 2 unidades.",
    precio: 120,
    precioRegular: 169, // EJEMPLO
    stock: 2, // EJEMPLO
    imagen: "fotos/therabreath-pasta.webp",
    vendido: true,
  },
  {
    nombre: "Crest pasta de dientes blanqueadora",
    marca: "Crest",
    categoria: "Cuidado bucal",
    descripcion: "Crest 3D White Brilliance (Ultrawhite).",
    precio: 63,
    precioRegular: 89, // EJEMPLO
    stock: 1, // EJEMPLO
    imagen: "fotos/crest-pasta.webp",
    vendido: false,
  },
  {
    nombre: "CeraVe loción hidratante para rostro y cuerpo",
    marca: "CeraVe",
    categoria: "Belleza",
    descripcion: "Para piel normal a seca. 87 ml.",
    precio: 45,
    precioRegular: 69, // EJEMPLO
    stock: 3, // EJEMPLO
    imagen: "fotos/cerave-locion-hidratante.webp",
    vendido: false,
  },
  {
    nombre: "CeraVe limpiador facial espumoso",
    marca: "CeraVe",
    categoria: "Belleza",
    descripcion: "Con ácido hialurónico y niacinamida. Para piel grasa. 87 ml.",
    precio: 45,
    precioRegular: 69, // EJEMPLO
    stock: 2, // EJEMPLO
    imagen: "fotos/cerave-limpiador-espumoso.webp",
    vendido: false,
  },
  {
    nombre: "CeraVe limpiador facial hidratante",
    marca: "CeraVe",
    categoria: "Belleza",
    descripcion: "Con ácido hialurónico y glicerina. Para piel normal a seca. 87 ml.",
    precio: 45,
    precioRegular: 69, // EJEMPLO
    stock: 3, // EJEMPLO
    imagen: "fotos/cerave-limpiador-hidratante.webp",
    vendido: false,
  },
  {
    nombre: "Crema Redness Solutions Relief",
    marca: "Clinique",
    categoria: "Belleza",
    descripcion: "Crema para la rosácea. 50 ml.",
    precio: 200,
    precioRegular: 279, // EJEMPLO
    stock: 1, // EJEMPLO
    imagen: "fotos/crema-clinique.webp",
    vendido: true,
  },
  {
    nombre: "Zapatillas PUMA Magmax Nitro 2",
    marca: "PUMA",
    categoria: "Ropa y calzado",
    descripcion: "Zapatillas de running para hombre. Talla 10 US / 43 EUR.",
    precio: 650,
    precioRegular: 729, // EJEMPLO
    stock: 1, // EJEMPLO
    imagen: "fotos/puma-blanco.webp",
    vendido: true,
  },
  {
    nombre: "Zapatillas PUMA MagMax NITRO™ 2",
    marca: "PUMA",
    categoria: "Ropa y calzado",
    descripcion: "Zapatillas de running para hombre. Talla 10 US / 43 EUR.",
    precio: 650,
    precioRegular: 729, // EJEMPLO
    stock: 1, // EJEMPLO
    imagen: "fotos/puma-verde.webp",
    vendido: true,
  },
  {
    nombre: "Mini PC",
    marca: "Acemagician",
    categoria: "Tecnología",
    descripcion: "Con un procesador AMD Ryzen 7 6800H de 8 núcleos. 16GB de memoria DDR5 y un SSD PCIe de 512GB",
    precio: 2079,
    precioRegular: 2479, // EJEMPLO
    stock: 1, // EJEMPLO
    imagen: "fotos/pc-windows.webp",
    vendido: true,
  },
];
