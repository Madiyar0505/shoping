export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">О нас</h1>
      
      <div className="prose max-w-none">
        <p className="text-lg text-gray-600 mb-6">
          TovarPlus.kz - ваш надежный интернет-магазин качественных товаров от ведущих мировых брендов. 
          Мы работаем с 2024 года и за это время завоевали доверие тысяч клиентов по всему Казахстану.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Наши преимущества</h2>
        <ul className="space-y-4 mb-8">
          <li className="flex items-start">
            <span className="text-blue-600 font-bold mr-2">✓</span>
            <div>
              <h3 className="font-semibold">Только оригинальная продукция</h3>
              <p className="text-gray-600">Мы работаем напрямую с официальными поставщиками и гарантируем подлинность каждого товара</p>
            </div>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 font-bold mr-2">✓</span>
            <div>
              <h3 className="font-semibold">Быстрая доставка</h3>
              <p className="text-gray-600">Доставляем заказы по всему Казахстану в кратчайшие сроки</p>
            </div>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 font-bold mr-2">✓</span>
            <div>
              <h3 className="font-semibold">Гарантия качества</h3>
              <p className="text-gray-600">На все товары предоставляется официальная гарантия производителя</p>
            </div>
          </li>
          <li className="flex items-start">
            <span className="text-blue-600 font-bold mr-2">✓</span>
            <div>
              <h3 className="font-semibold">Удобная оплата</h3>
              <p className="text-gray-600">Принимаем различные способы оплаты: наличные, банковские карты, онлайн-платежи</p>
            </div>
          </li>
        </ul>

        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Наша миссия</h2>
        <p className="text-lg text-gray-600 mb-8">
          Мы стремимся сделать современные технологии и качественные товары доступными для каждого жителя Казахстана. 
          Наша цель - обеспечить клиентов лучшими продуктами по конкурентным ценам с превосходным сервисом.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Контакты</h2>
        <div className="bg-gray-50 p-6 rounded-lg">
          <p className="mb-2"><strong>Адрес:</strong> г. Алматы, ул. Примерная 123</p>
          <p className="mb-2"><strong>Телефон:</strong> +7 (777) 777-77-77</p>
          <p className="mb-2"><strong>Email:</strong> info@tovarplus.kz</p>
          <p><strong>Режим работы:</strong> Пн-Вс с 9:00 до 21:00</p>
        </div>
      </div>
    </div>
  );
} 