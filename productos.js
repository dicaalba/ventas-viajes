// ====== CONFIGURACIÓN ======
// Tu número de WhatsApp con código de país, sin "+" ni espacios (ejemplo: 51999888777)
const WHATSAPP = "51942935803";
const TITULO = "Productos traidos de mi viaje a USA";
const SUBTITULO = "Escríbeme por WhatsApp para reservar.";
const MONEDA = "S/"; // Cambia según tu moneda: "$", "S/", "€", etc.

// ====== ARTÍCULOS ======
// Para agregar uno, copia un bloque y cambia los datos.
// "imagen": ruta a una foto dentro de la carpeta "fotos" (ej: "fotos/bolso.jpg"). Si la dejas vacía se muestra un recuadro.
// "vendido": true marca el artículo como vendido.
const PRODUCTOS = [
  {
    nombre: "Apple iPhone 18 Pro",
    descripcion: "256 GB, color borgoña. Traído de USA.",
    precio: 5250,
    imagen: "fotos/iphone-18-pro-max.png",
    vendido: false,
  },
  {
    nombre: "Depilador Philips Lumea 9000 IPL",
    descripcion: "Depilación con luz pulsada para cuerpo, rostro, bikini y axilas.",
    precio: 2750,
    imagen: "fotos/philips-lumea.png",
    vendido: false,
  },
  {
    nombre: "Apple AirPods Pro 3",
    descripcion: "Audífonos inalámbricos con cancelación activa de ruido.",
    precio: 800,
    imagen: "fotos/airpods-pro-3.png",
    vendido: false,
  },
  {
    nombre: "Apple Watch SE 3",
    descripcion: "Reloj inteligente en color beige.",
    precio: 1100,
    imagen: "fotos/apple-watch-se3.png",
    vendido: false,
  },
  {
    nombre: "Kindle Oasis",
    descripcion: "Lector de libros electrónicos con 32 GB de almacenamiento.",
    precio: 990,
    imagen: "fotos/kindle-oasis.png",
    vendido: false,
  },
  {
    nombre: "Zapatillas PUMA Foreverrun Nitro",
    descripcion: "Zapatillas de running para hombre. Talla 9 US / 42 EUR.",
    precio: 600,
    imagen: "fotos/puma.png",
    vendido: false,
  },
  {
    nombre: "Short Nike Standard Fit",
    descripcion: "Talla 30, color celeste.",
    precio: 140,
    imagen: "",
    vendido: false,
  },
  {
    nombre: "eos Shea Better, loción corporal",
    descripcion: "Aroma Vanilla Cashmere. Frasco de 473 ml.",
    precio: 75,
    imagen: "fotos/eos-locion.png",
    vendido: false,
  },
  {
    nombre: "TheraBreath enjuague bucal blanqueador",
    descripcion: "Sabor Dazzling Mint. Botella de 1 litro.",
    precio: 110,
    imagen: "fotos/therabreath-enjuague.png",
    vendido: false,
  },
  {
    nombre: "TheraBreath enjuague bucal (tamaño pequeño)",
    descripcion: "Presentación pequeña, práctica para llevar.",
    precio: 25,
    imagen: "",
    vendido: false,
  },
  {
    nombre: "TheraBreath pasta de dientes blanqueadora",
    descripcion: "Pack de 2 unidades.",
    precio: 120,
    imagen: "fotos/therabreath-pasta.png",
    vendido: false,
  },
  {
    nombre: "Crest pasta de dientes blanqueadora",
    descripcion: "Crest 3D White Brilliance (Ultrawhite).",
    precio: 63,
    imagen: "fotos/crest-pasta.png",
    vendido: false,
  },
  {
    nombre: "CeraVe loción hidratante para rostro y cuerpo",
    descripcion: "Para piel normal a seca. 87 ml.",
    precio: 45,
    imagen: "fotos/cerave-locion-hidratante.png",
    vendido: false,
  },
  {
    nombre: "CeraVe limpiador facial espumoso",
    descripcion: "Con ácido hialurónico y niacinamida. Para piel grasa. 87 ml.",
    precio: 45,
    imagen: "fotos/cerave-limpiador-espumoso.png",
    vendido: false,
  },
  {
    nombre: "CeraVe limpiador facial hidratante",
    descripcion: "Con ácido hialurónico y glicerina. Para piel normal a seca. 87 ml.",
    precio: 45,
    imagen: "fotos/cerave-limpiador-hidratante.png",
    vendido: false,
  },
  {
    nombre: "La Roche-Posay crema facial hidratante Double Repair",
    descripcion: "Crema hidratante para el rostro. 75 ml.",
    precio: 130,
    imagen: "fotos/la-roche-posay-crema.png",
    vendido: false,
  },
];
