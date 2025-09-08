export const categories = [
  {
    id: 'smartphones',
    name: 'Смартфоны',
    description: 'Современные смартфоны и мобильные устройства',
    image: '/images/categories/smartphones.jpg'
  },
  {
    id: 'laptops',
    name: 'Ноутбуки',
    description: 'Ноутбуки и компьютеры для работы и учебы',
    image: '/images/categories/laptops.jpg'
  },
  {
    id: 'audio',
    name: 'Аудио',
    description: 'Наушники, колонки и аудио оборудование',
    image: '/images/categories/audio.jpg'
  },
  {
    id: 'smart-home',
    name: 'Умный дом',
    description: 'Умные устройства для дома',
    image: '/images/categories/smart-home.jpg'
  },
  {
    id: 'clothing',
    name: 'Одежда',
    description: 'Модная одежда и аксессуары',
    image: '/images/categories/clothing.jpg'
  },
  {
    id: 'accessories',
    name: 'Аксессуары',
    description: 'Аксессуары для техники и повседневного использования',
    image: '/images/categories/accessories.jpg'
  },
  {
    id: 'photo-video',
    name: 'Фото и видео',
    description: 'Фотоаппараты, видеокамеры и оборудование',
    image: '/images/categories/photo-video.jpg'
  },
  {
    id: 'gifts',
    name: 'Подарки',
    description: 'Идеи для подарков на любой случай',
    image: '/images/categories/gifts.jpg'
  }
];

export const products = [
  // Смартфоны
  {
    _id: '1',
    title: 'iPhone 15 Pro Max',
    description: 'Новый iPhone с мощным процессором и камерой',
    price: 1299.99,
    image: '/images/products/iphone-15-pro.jpg',
    category: 'smartphones',
    brand: 'Apple',
    stock: 10
  },
  {
    _id: '2',
    title: 'Samsung Galaxy S24 Ultra',
    description: 'Флагманский смартфон с S Pen',
    price: 1199.99,
    image: '/images/products/samsung-s24.jpg',
    category: 'smartphones',
    brand: 'Samsung',
    stock: 15
  },
  {
    _id: '3',
    title: 'Xiaomi 14 Pro',
    description: 'Мощный смартфон с отличной камерой',
    price: 999.99,
    image: '/images/products/xiaomi-14.jpg',
    category: 'smartphones',
    brand: 'Xiaomi',
    stock: 20
  },

  // Ноутбуки
  {
    _id: '4',
    title: 'MacBook Pro 16"',
    description: 'Профессиональный ноутбук для творчества',
    price: 2499.99,
    image: '/images/products/macbook-pro.jpg',
    category: 'laptops',
    brand: 'Apple',
    stock: 8
  },
  {
    _id: '5',
    title: 'Dell XPS 15',
    description: 'Мощный ноутбук для работы и учебы',
    price: 1799.99,
    image: '/images/products/dell-xps.jpg',
    category: 'laptops',
    brand: 'Dell',
    stock: 12
  },
  {
    _id: '6',
    title: 'Lenovo ThinkPad X1',
    description: 'Бизнес-ноутбук с отличной производительностью',
    price: 1599.99,
    image: '/images/products/lenovo-thinkpad.jpg',
    category: 'laptops',
    brand: 'Lenovo',
    stock: 15
  },

  // Аудио
  {
    _id: '7',
    title: 'AirPods Pro',
    description: 'Беспроводные наушники с шумоподавлением',
    price: 249.99,
    image: '/images/products/airpods-pro.jpg',
    category: 'audio',
    brand: 'Apple',
    stock: 30
  },
  {
    _id: '8',
    title: 'Sony WH-1000XM5',
    description: 'Премиальные наушники с активным шумоподавлением',
    price: 399.99,
    image: '/images/products/sony-wh1000xm5.jpg',
    category: 'audio',
    brand: 'Sony',
    stock: 25
  },
  {
    _id: '9',
    title: 'JBL Flip 6',
    description: 'Портативная Bluetooth-колонка',
    price: 129.99,
    image: '/images/products/jbl-flip6.jpg',
    category: 'audio',
    brand: 'JBL',
    stock: 40
  },

  // Умный дом
  {
    _id: '10',
    title: 'Philips Hue Starter Kit',
    description: 'Набор умного освещения',
    price: 199.99,
    image: '/images/products/philips-hue.jpg',
    category: 'smart-home',
    brand: 'Philips',
    stock: 20
  },
  {
    _id: '11',
    title: 'Nest Thermostat',
    description: 'Умный термостат с обучением',
    price: 249.99,
    image: '/images/products/nest-thermostat.jpg',
    category: 'smart-home',
    brand: 'Google',
    stock: 15
  },
  {
    _id: '12',
    title: 'Ring Video Doorbell',
    description: 'Умная видеодомофонная система',
    price: 199.99,
    image: '/images/products/ring-doorbell.jpg',
    category: 'smart-home',
    brand: 'Ring',
    stock: 25
  },

  // Одежда
  {
    _id: '13',
    title: 'Nike Air Max',
    description: 'Спортивные кроссовки',
    price: 129.99,
    image: '/images/products/nike-airmax.jpg',
    category: 'clothing',
    brand: 'Nike',
    stock: 50
  },
  {
    _id: '14',
    title: 'Levi\'s 501',
    description: 'Классические джинсы',
    price: 79.99,
    image: '/images/products/levis-501.jpg',
    category: 'clothing',
    brand: 'Levi\'s',
    stock: 100
  },
  {
    _id: '15',
    title: 'Adidas Hoodie',
    description: 'Спортивный худи',
    price: 59.99,
    image: '/images/products/adidas-hoodie.jpg',
    category: 'clothing',
    brand: 'Adidas',
    stock: 75
  },

  // Аксессуары
  {
    _id: '16',
    title: 'Apple Watch Series 9',
    description: 'Умные часы с отслеживанием здоровья',
    price: 399.99,
    image: '/images/products/apple-watch.jpg',
    category: 'accessories',
    brand: 'Apple',
    stock: 20
  },
  {
    _id: '17',
    title: 'Samsung Galaxy Watch 6',
    description: 'Умные часы с расширенным функционалом',
    price: 299.99,
    image: '/images/products/samsung-watch.jpg',
    category: 'accessories',
    brand: 'Samsung',
    stock: 25
  },
  {
    _id: '18',
    title: 'Power Bank 20000mAh',
    description: 'Портативное зарядное устройство',
    price: 49.99,
    image: '/images/products/power-bank.jpg',
    category: 'accessories',
    brand: 'Anker',
    stock: 100
  },

  // Фото и видео
  {
    _id: '19',
    title: 'Sony A7 IV',
    description: 'Зеркальная камера для профессионалов',
    price: 2499.99,
    image: '/images/products/sony-a7iv.jpg',
    category: 'photo-video',
    brand: 'Sony',
    stock: 10
  },
  {
    _id: '20',
    title: 'DJI Mini 3 Pro',
    description: 'Компактный дрон с камерой 4K',
    price: 759.99,
    image: '/images/products/dji-mini3.jpg',
    category: 'photo-video',
    brand: 'DJI',
    stock: 15
  },
  {
    _id: '21',
    title: 'GoPro HERO 12',
    description: 'Экшн-камера для активного отдыха',
    price: 399.99,
    image: '/images/products/gopro-hero12.jpg',
    category: 'photo-video',
    brand: 'GoPro',
    stock: 30
  },

  // Подарки
  {
    _id: '22',
    title: 'Nintendo Switch OLED',
    description: 'Портативная игровая консоль',
    price: 349.99,
    image: '/images/products/nintendo-switch.jpg',
    category: 'gifts',
    brand: 'Nintendo',
    stock: 25
  },
  {
    _id: '23',
    title: 'Kindle Paperwhite',
    description: 'Электронная книга с подсветкой',
    price: 139.99,
    image: '/images/products/kindle-paperwhite.jpg',
    category: 'gifts',
    brand: 'Amazon',
    stock: 40
  },
  {
    _id: '24',
    title: 'LEGO Star Wars Set',
    description: 'Конструктор для фанатов Звездных войн',
    price: 79.99,
    image: '/images/products/lego-starwars.jpg',
    category: 'gifts',
    brand: 'LEGO',
    stock: 60
  }
]; 