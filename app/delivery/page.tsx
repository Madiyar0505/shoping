export default function DeliveryPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Доставка</h1>
      
      <div className="prose max-w-none">
        <p className="text-lg text-gray-600 mb-8">
          Мы предлагаем несколько способов доставки, чтобы вы могли выбрать наиболее удобный для вас вариант.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Способы доставки</h2>
        
        <div className="grid gap-6 mb-8">
          {/* Курьерская доставка */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Курьерская доставка</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Доставка по Алматы: 1-2 рабочих дня</li>
              <li>• Стоимость: бесплатно при заказе от 20 000 ₸</li>
              <li>• При заказе до 20 000 ₸: 1 500 ₸</li>
            </ul>
          </div>

          {/* Доставка по Казахстану */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Доставка по Казахстану</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Крупные города: 2-4 рабочих дня</li>
              <li>• Остальные населенные пункты: 3-7 рабочих дней</li>
              <li>• Стоимость: от 2 000 ₸ (зависит от веса и размера)</li>
            </ul>
          </div>

          {/* Самовывоз */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Самовывоз</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Доступен в пунктах выдачи в Алматы</li>
              <li>• Срок хранения: 3 рабочих дня</li>
              <li>• Стоимость: бесплатно</li>
            </ul>
          </div>
        </div>

        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Важная информация</h2>
        <ul className="space-y-3 mb-8 text-gray-600">
          <li>• Доставка осуществляется только после полной оплаты заказа</li>
          <li>• Время доставки может варьироваться в зависимости от загруженности курьерской службы</li>
          <li>• При получении необходимо проверить товар и подписать документы</li>
          <li>• В случае обнаружения повреждений, сообщите об этом курьеру</li>
        </ul>

        <div className="bg-blue-50 p-6 rounded-lg">
          <h2 className="text-xl font-semibold text-blue-900 mb-3">Отслеживание заказа</h2>
          <p className="text-blue-800 mb-4">
            После оформления заказа вы получите трек-номер для отслеживания статуса доставки.
            Отследить заказ можно в личном кабинете или через службу поддержки.
          </p>
          <p className="text-blue-800">
            По всем вопросам доставки обращайтесь по телефону: <br />
            <strong>+7 (777) 777-77-77</strong>
          </p>
        </div>
      </div>
    </div>
  );
} 