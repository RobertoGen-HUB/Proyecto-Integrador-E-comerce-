// datos de los productos de la tienda
// se basan en el filtro (Fer) y en el panel de administrador (Misael)

// categorias (las mismas del panel de administrador)
const CATEGORIAS = {
  snacks:    { nombre: 'Snacks',    emoji: '🥨' },
  bebidas:   { nombre: 'Bebidas',   emoji: '🥤' },
  tematicos: { nombre: 'Temáticos', emoji: '🎁' }
};

// lista de productos
const PRODUCTOS = [
  // productos del filtro (Fer - filtros-Base/filtros-Registros.json)
  { id: 'fer-1', nombre: 'Papas Fritas Clásicas 150g', categoria: 'snacks', subcategoria: 'Papas fritas', precio: 22.5, peso: '150 g', picor: '', stock: 120, etiqueta: 'Crunchy', estrellas: 4, img: 'img/fer-1.jpg' },
  { id: 'fer-2', nombre: 'Papas Fritas Sabor Queso 180g', categoria: 'snacks', subcategoria: 'Papas fritas', precio: 26.9, peso: '180 g', picor: '', stock: 85, etiqueta: 'Crunchy', estrellas: 4, img: 'img/fer-2.jpg' },
  { id: 'fer-3', nombre: 'Papas Rústicas con Sal Marina 200g', categoria: 'snacks', subcategoria: 'Papas fritas', precio: 28.5, peso: '200 g', picor: '', stock: 60, etiqueta: 'NaturalChips', estrellas: 5, img: 'img/fer-3.jpg' },
  { id: 'fer-4', nombre: 'Papas Fritas BBQ 160g', categoria: 'snacks', subcategoria: 'Papas fritas', precio: 24.0, peso: '160 g', picor: '', stock: 95, etiqueta: 'SnackMaster', estrellas: 4, img: 'img/fer-4.jpg' },
  { id: 'fer-5', nombre: 'Papas Fritas Light 140g', categoria: 'snacks', subcategoria: 'Papas fritas', precio: 27.9, peso: '140 g', picor: '', stock: 40, etiqueta: 'FitBite', estrellas: 4, img: 'img/fer-5.jpg' },
  { id: 'fer-6', nombre: 'Galletas de Chocolate 200g', categoria: 'snacks', subcategoria: 'Galletas', precio: 19.9, peso: '200 g', picor: '', stock: 150, etiqueta: 'DulceHogar', estrellas: 5, img: 'img/fer-6.jpg' },
  { id: 'fer-7', nombre: 'Galletas de Avena 250g', categoria: 'snacks', subcategoria: 'Galletas', precio: 23.5, peso: '250 g', picor: '', stock: 110, etiqueta: 'DulceHogar', estrellas: 4, img: 'img/fer-7.jpg' },
  { id: 'fer-8', nombre: 'Galletas María 300g', categoria: 'snacks', subcategoria: 'Galletas', precio: 16.5, peso: '300 g', picor: '', stock: 200, etiqueta: 'Clásica', estrellas: 4, img: 'img/fer-8.jpg' },
  { id: 'fer-9', nombre: 'Galletas con Chispas de Chocolate 180g', categoria: 'snacks', subcategoria: 'Galletas', precio: 25.0, peso: '180 g', picor: '', stock: 75, etiqueta: 'ChipJoy', estrellas: 5, img: 'img/fer-9.jpg' },
  { id: 'fer-10', nombre: 'Galletas de Mantequilla 220g', categoria: 'snacks', subcategoria: 'Galletas', precio: 31.9, peso: '220 g', picor: '', stock: 65, etiqueta: 'ButterGold', estrellas: 4, img: 'img/fer-10.jpg' },
  { id: 'fer-11', nombre: 'Chocolate Negro 70% Cacao 100g', categoria: 'snacks', subcategoria: 'Chocolates', precio: 42.0, peso: '100 g', picor: '', stock: 90, etiqueta: 'CacaoReal', estrellas: 5, img: 'img/fer-11.jpg' },
  { id: 'fer-12', nombre: 'Chocolate con Leche 120g', categoria: 'snacks', subcategoria: 'Chocolates', precio: 28.5, peso: '120 g', picor: '', stock: 130, etiqueta: 'DulceCacao', estrellas: 5, img: 'img/fer-12.jpg' },
  { id: 'fer-13', nombre: 'Chocolate Blanco con Almendras 100g', categoria: 'snacks', subcategoria: 'Chocolates', precio: 45.0, peso: '100 g', picor: '', stock: 55, etiqueta: 'CacaoReal', estrellas: 4, img: 'img/fer-13.jpg' },
  { id: 'fer-14', nombre: 'Bombones Surtidos 150g', categoria: 'snacks', subcategoria: 'Chocolates', precio: 54.9, peso: '150 g', picor: '', stock: 45, etiqueta: 'DulceCacao', estrellas: 5, img: 'img/fer-14.jpg' },
  { id: 'fer-15', nombre: 'Chocolate Relleno de Avellanas 110g', categoria: 'snacks', subcategoria: 'Chocolates', precio: 48.0, peso: '110 g', picor: '', stock: 70, etiqueta: 'NutChoco', estrellas: 5, img: 'img/fer-15.jpg' },
  { id: 'fer-16', nombre: 'Almendras Naturales 200g', categoria: 'snacks', subcategoria: 'Frutos secos', precio: 78.0, peso: '200 g', picor: '', stock: 80, etiqueta: 'NutLife', estrellas: 5, img: 'img/fer-16.jpg' },
  { id: 'fer-17', nombre: 'Cacahuetes Salados 250g', categoria: 'snacks', subcategoria: 'Frutos secos', precio: 45.0, peso: '250 g', picor: '', stock: 140, etiqueta: 'NutLife', estrellas: 4, img: 'img/fer-17.jpg' },
  { id: 'fer-18', nombre: 'Mix de Frutos Secos 300g', categoria: 'snacks', subcategoria: 'Frutos secos', precio: 92.0, peso: '300 g', picor: '', stock: 60, etiqueta: 'NutLife', estrellas: 5, img: 'img/fer-18.jpg' },
  { id: 'fer-19', nombre: 'Anacardos Tostados 150g', categoria: 'snacks', subcategoria: 'Frutos secos', precio: 89.9, peso: '150 g', picor: '', stock: 35, etiqueta: 'PremiumNuts', estrellas: 5, img: 'img/fer-19.jpg' },
  { id: 'fer-20', nombre: 'Nueces Peladas 180g', categoria: 'snacks', subcategoria: 'Frutos secos', precio: 84.5, peso: '180 g', picor: '', stock: 50, etiqueta: 'PremiumNuts', estrellas: 4, img: 'img/fer-20.jpg' },
  { id: 'fer-21', nombre: 'Barra de Cereal Avena y Miel 40g', categoria: 'snacks', subcategoria: 'Barras de cereal', precio: 14.0, peso: '40 g', picor: '', stock: 250, etiqueta: 'EnergyBar', estrellas: 4, img: 'img/fer-21.jpg' },
  { id: 'fer-22', nombre: 'Barra de Cereal Chocolate 45g', categoria: 'snacks', subcategoria: 'Barras de cereal', precio: 16.5, peso: '45 g', picor: '', stock: 220, etiqueta: 'EnergyBar', estrellas: 4, img: 'img/fer-22.jpg' },
  { id: 'fer-23', nombre: 'Barra Proteica de Maní 50g', categoria: 'snacks', subcategoria: 'Barras de cereal', precio: 28.0, peso: '50 g', picor: '', stock: 100, etiqueta: 'ProteinPlus', estrellas: 5, img: 'img/fer-23.jpg' },
  { id: 'fer-24', nombre: 'Barra de Granola con Frutos Rojos 45g', categoria: 'snacks', subcategoria: 'Barras de cereal', precio: 21.5, peso: '45 g', picor: '', stock: 130, etiqueta: 'NatureBar', estrellas: 4, img: 'img/fer-24.jpg' },
  { id: 'fer-25', nombre: 'Barra de Coco y Almendra 40g', categoria: 'snacks', subcategoria: 'Barras de cereal', precio: 18.9, peso: '40 g', picor: '', stock: 160, etiqueta: 'NatureBar', estrellas: 4, img: 'img/fer-25.jpg' },
  { id: 'fer-26', nombre: 'Palomitas de Maíz con Mantequilla 120g', categoria: 'snacks', subcategoria: 'Palomitas', precio: 22.0, peso: '120 g', picor: '', stock: 90, etiqueta: 'PopCornKing', estrellas: 4, img: 'img/fer-26.jpg' },
  { id: 'fer-27', nombre: 'Palomitas Caramelizadas 100g', categoria: 'snacks', subcategoria: 'Palomitas', precio: 26.5, peso: '100 g', picor: '', stock: 75, etiqueta: 'PopCornKing', estrellas: 5, img: 'img/fer-27.jpg' },
  { id: 'fer-28', nombre: 'Palomitas Light sin Sal 80g', categoria: 'snacks', subcategoria: 'Palomitas', precio: 19.9, peso: '80 g', picor: '', stock: 110, etiqueta: 'FitBite', estrellas: 4, img: 'img/fer-28.jpg' },
  { id: 'fer-29', nombre: 'Palomitas con Queso 110g', categoria: 'snacks', subcategoria: 'Palomitas', precio: 24.5, peso: '110 g', picor: '', stock: 85, etiqueta: 'PopCornKing', estrellas: 4, img: 'img/fer-29.jpg' },
  { id: 'fer-30', nombre: 'Palomitas para Microondas 3x100g', categoria: 'snacks', subcategoria: 'Palomitas', precio: 34.9, peso: '300 g', picor: '', stock: 55, etiqueta: 'MicroPop', estrellas: 4, img: 'img/fer-30.jpg' },
  { id: 'fer-31', nombre: 'Nachos de Maíz 200g', categoria: 'snacks', subcategoria: 'Nachos', precio: 24.9, peso: '200 g', picor: '', stock: 100, etiqueta: 'MexiSnack', estrellas: 4, img: 'img/fer-31.jpg' },
  { id: 'fer-32', nombre: 'Nachos con Salsa 250g', categoria: 'snacks', subcategoria: 'Nachos', precio: 32.0, peso: '250 g', picor: '', stock: 65, etiqueta: 'MexiSnack', estrellas: 5, img: 'img/fer-32.jpg' },
  { id: 'fer-33', nombre: 'Totopos de Maíz Azul 180g', categoria: 'snacks', subcategoria: 'Nachos', precio: 29.5, peso: '180 g', picor: '', stock: 45, etiqueta: 'AzulChips', estrellas: 4, img: 'img/fer-33.jpg' },
  { id: 'fer-34', nombre: 'Nachos con Queso 220g', categoria: 'snacks', subcategoria: 'Nachos', precio: 31.5, peso: '220 g', picor: '', stock: 70, etiqueta: 'MexiSnack', estrellas: 4, img: 'img/fer-34.jpg' },
  { id: 'fer-35', nombre: 'Nachos Picantes 200g', categoria: 'snacks', subcategoria: 'Nachos', precio: 27.9, peso: '200 g', picor: 'Medio', stock: 80, etiqueta: 'FuegoSnack', estrellas: 5, img: 'img/fer-35.jpg' },
  { id: 'fer-36', nombre: 'Gomitas de Frutas 150g', categoria: 'snacks', subcategoria: 'Dulces', precio: 18.5, peso: '150 g', picor: '', stock: 180, etiqueta: 'SweetJoy', estrellas: 4, img: 'img/fer-36.jpg' },
  { id: 'fer-37', nombre: 'Caramelos de Menta 100g', categoria: 'snacks', subcategoria: 'Dulces', precio: 12.9, peso: '100 g', picor: '', stock: 220, etiqueta: 'FreshMint', estrellas: 4, img: 'img/fer-37.jpg' },
  { id: 'fer-38', nombre: 'Regaliz Negro 120g', categoria: 'snacks', subcategoria: 'Dulces', precio: 21.0, peso: '120 g', picor: '', stock: 95, etiqueta: 'SweetJoy', estrellas: 4, img: 'img/fer-38.jpg' },
  { id: 'fer-39', nombre: 'Chupetines Surtidos 20u', categoria: 'snacks', subcategoria: 'Dulces', precio: 24.9, peso: '200 g', picor: '', stock: 140, etiqueta: 'LolliPop', estrellas: 4, img: 'img/fer-39.jpg' },
  { id: 'fer-40', nombre: 'Marshmallows 180g', categoria: 'snacks', subcategoria: 'Dulces', precio: 19.9, peso: '180 g', picor: '', stock: 120, etiqueta: 'CloudSweet', estrellas: 4, img: 'img/fer-40.jpg' },
  { id: 'fer-41', nombre: 'Refresco de Cola 500ml', categoria: 'bebidas', subcategoria: 'Bebidas', precio: 15.0, peso: '500 ml', picor: '', stock: 300, etiqueta: 'FizzDrink', estrellas: 4, img: 'img/fer-41.jpg' },
  { id: 'fer-42', nombre: 'Agua Mineral 600ml', categoria: 'bebidas', subcategoria: 'Bebidas', precio: 12.5, peso: '600 ml', picor: '', stock: 400, etiqueta: 'PureWater', estrellas: 4, img: 'img/fer-42.jpg' },
  { id: 'fer-43', nombre: 'Jugo de Naranja Natural 1L', categoria: 'bebidas', subcategoria: 'Bebidas', precio: 27.9, peso: '1 L', picor: '', stock: 150, etiqueta: 'FreshJuice', estrellas: 5, img: 'img/fer-43.jpg' },
  { id: 'fer-44', nombre: 'Bebida Energética 250ml', categoria: 'bebidas', subcategoria: 'Bebidas', precio: 22.0, peso: '250 ml', picor: '', stock: 180, etiqueta: 'PowerBoost', estrellas: 4, img: 'img/fer-44.jpg' },
  { id: 'fer-45', nombre: 'Té Helado Limón 500ml', categoria: 'bebidas', subcategoria: 'Bebidas', precio: 17.5, peso: '500 ml', picor: '', stock: 220, etiqueta: 'CoolTea', estrellas: 4, img: 'img/fer-45.jpg' },
  { id: 'fer-46', nombre: 'Chips de Kale al Horno 80g', categoria: 'snacks', subcategoria: 'Snacks saludables', precio: 38.9, peso: '80 g', picor: '', stock: 50, etiqueta: 'GreenBite', estrellas: 4, img: 'img/fer-46.jpg' },
  { id: 'fer-47', nombre: 'Chips de Manzana Deshidratada 60g', categoria: 'snacks', subcategoria: 'Snacks saludables', precio: 32.0, peso: '60 g', picor: '', stock: 70, etiqueta: 'FruitCrisp', estrellas: 4, img: 'img/fer-47.jpg' },
  { id: 'fer-48', nombre: 'Barritas de Quinoa y Cacao 40g', categoria: 'snacks', subcategoria: 'Snacks saludables', precio: 28.5, peso: '40 g', picor: '', stock: 90, etiqueta: 'GreenBite', estrellas: 4, img: 'img/fer-48.jpg' },
  { id: 'fer-49', nombre: 'Yogur Griego con Granola 150g', categoria: 'snacks', subcategoria: 'Snacks saludables', precio: 34.9, peso: '150 g', picor: '', stock: 60, etiqueta: 'HealthyDay', estrellas: 5, img: 'img/fer-49.jpg' },
  { id: 'fer-50', nombre: 'Galletas de Arroz Integral 100g', categoria: 'snacks', subcategoria: 'Snacks saludables', precio: 26.0, peso: '100 g', picor: '', stock: 110, etiqueta: 'RiceLight', estrellas: 4, img: 'img/fer-50.jpg' },

  // productos del panel de administrador (Misael - admin/Panel/productos.js)
  { id: 'adm-1', nombre: 'Papas sabor queso 150g', categoria: 'snacks', subcategoria: 'Papas fritas', precio: 35, peso: '150 g', picor: '', stock: 48, etiqueta: '', estrellas: 4, img: 'img/adm-1.jpg' },
  { id: 'adm-2', nombre: 'Taza temática Mario', categoria: 'tematicos', subcategoria: 'Tazas', precio: 189, peso: '1 pieza', picor: '', stock: 3, etiqueta: '', estrellas: 4, img: 'img/adm-2.jpg' },
  { id: 'adm-3', nombre: 'Bebida té de taro', categoria: 'bebidas', subcategoria: 'Bebidas', precio: 65, peso: '1 pieza', picor: '', stock: 20, etiqueta: '', estrellas: 4, img: 'img/adm-3.jpg' },
  { id: 'adm-4', nombre: 'Gomitas Ácidas 200g', categoria: 'snacks', subcategoria: 'Dulces', precio: 42, peso: '200 g', picor: '', stock: 5, etiqueta: '', estrellas: 4, img: 'img/adm-4.jpg' }
];
