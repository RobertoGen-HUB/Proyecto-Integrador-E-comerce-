// datos de los productos (de ejemplo por ahora)

// categorias
const CATEGORIAS = {
  picantes:   { nombre: 'Picantes',        emoji: '🌶️' },
  snacks:     { nombre: 'Snacks y Dulces', emoji: '🥨' },
  saludables: { nombre: 'Saludables',      emoji: '🥗' }
};

// lista de productos
const PRODUCTOS = [
  { id: 'snk-1',  nombre: 'Gomitas Mango Chamoy',         categoria: 'picantes',   subcategoria: 'Gomitas con chamoy', precio: 45, gramos: 150, picor: 'Medio',   stock: 20, etiqueta: 'Top ventas', estrellas: 5, img: 'img/picositas.jpeg' },
  { id: 'snk-2',  nombre: 'Chips de Camote Horneado',     categoria: 'saludables', subcategoria: 'Chips horneados',    precio: 55, gramos: 100, picor: '',        stock: 15, etiqueta: 'Sin sellos', estrellas: 4, img: 'img/papas.jpeg' },
  { id: 'snk-3',  nombre: 'Mix Botana Salada Fiesta',     categoria: 'snacks',     subcategoria: 'Botanas saladas',    precio: 65, gramos: 250, picor: '',        stock: 12, etiqueta: 'Para compartir', estrellas: 5, img: 'img/snacks.jpeg' },
  { id: 'snk-4',  nombre: 'Papas Enchiladas',             categoria: 'picantes',   subcategoria: 'Papas enchiladas',   precio: 35, gramos: 120, picor: 'Medio',   stock: 30, etiqueta: '', estrellas: 4, img: '' },
  { id: 'snk-5',  nombre: 'Cacahuates con Chile y Limón', categoria: 'picantes',   subcategoria: 'Cacahuates',         precio: 30, gramos: 100, picor: 'Suave',   stock: 25, etiqueta: '', estrellas: 4, img: '' },
  { id: 'snk-6',  nombre: 'Chocolate con Leche',          categoria: 'snacks',     subcategoria: 'Chocolates',         precio: 40, gramos: 90,  picor: '',        stock: 18, etiqueta: '', estrellas: 4, img: '' },
  { id: 'snk-7',  nombre: 'Mix de Nueces',                categoria: 'saludables', subcategoria: 'Frutos secos',       precio: 85, gramos: 150, picor: '',        stock: 10, etiqueta: '', estrellas: 4, img: '' },
  { id: 'snk-8',  nombre: 'Aros de Gomita Enchilados',    categoria: 'picantes',   subcategoria: 'Gomitas con chamoy', precio: 40, gramos: 150, picor: 'Extremo', stock: 14, etiqueta: '', estrellas: 4, img: '' },
  { id: 'snk-9',  nombre: 'Galletas de Avena',            categoria: 'snacks',     subcategoria: 'Galletas',           precio: 38, gramos: 180, picor: '',        stock: 22, etiqueta: '', estrellas: 4, img: '' },
  { id: 'snk-10', nombre: 'Gomitas Sin Azúcar',           categoria: 'saludables', subcategoria: 'Sin azúcar',         precio: 60, gramos: 100, picor: '',        stock: 9,  etiqueta: '', estrellas: 4, img: '' },
  { id: 'snk-11', nombre: 'Papas Fuego',                  categoria: 'picantes',   subcategoria: 'Papas enchiladas',   precio: 42, gramos: 120, picor: 'Extremo', stock: 16, etiqueta: '', estrellas: 4, img: '' },
  { id: 'snk-12', nombre: 'Pretzels Salados',             categoria: 'snacks',     subcategoria: 'Botanas saladas',    precio: 35, gramos: 140, picor: '',        stock: 20, etiqueta: '', estrellas: 4, img: '' },
  { id: 'snk-13', nombre: 'Chips de Manzana',             categoria: 'saludables', subcategoria: 'Chips horneados',    precio: 48, gramos: 80,  picor: '',        stock: 11, etiqueta: '', estrellas: 4, img: '' },
  { id: 'snk-14', nombre: 'Cacahuates Flamantes',         categoria: 'picantes',   subcategoria: 'Cacahuates',         precio: 36, gramos: 100, picor: 'Extremo', stock: 13, etiqueta: '', estrellas: 4, img: '' },
  { id: 'snk-15', nombre: 'Trufas de Cacao',              categoria: 'snacks',     subcategoria: 'Chocolates',         precio: 75, gramos: 120, picor: '',        stock: 8,  etiqueta: '', estrellas: 4, img: '' },
  { id: 'snk-16', nombre: 'Almendras Tostadas',           categoria: 'saludables', subcategoria: 'Frutos secos',       precio: 90, gramos: 150, picor: '',        stock: 10, etiqueta: '', estrellas: 4, img: '' },
  { id: 'snk-17', nombre: 'Galletas con Chispas',         categoria: 'snacks',     subcategoria: 'Galletas',           precio: 45, gramos: 170, picor: '',        stock: 19, etiqueta: '', estrellas: 4, img: '' },
  { id: 'snk-18', nombre: 'Chocolate Sin Azúcar',         categoria: 'saludables', subcategoria: 'Sin azúcar',         precio: 70, gramos: 90,  picor: '',        stock: 12, etiqueta: '', estrellas: 4, img: '' }
];