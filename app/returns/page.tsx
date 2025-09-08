export default function ReturnsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Возврат товара</h1>
      
      <div className="prose max-w-none">
        <p className="text-lg text-gray-600 mb-8">
          Мы стремимся обеспечить наилучший сервис для наших клиентов. Если вы не полностью удовлетворены 
          покупкой, вы можете вернуть товар в течение 14 дней с момента получения.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Условия возврата</h2>
        <div className="bg-white p-6 rounded-lg border border-gray-200 mb-8">
          <ul className="space-y-3 text-gray-600">
            <li>• Товар не был в использовании</li>
            <li>• Сохранены оригинальная упаковка и все комплектующие</li>
            <li>• Имеются документы о покупке (чек, гарантийный талон)</li>
            <li>• Товар не имеет следов эксплуатации и повреждений</li>
            <li>• Сохранены все ярлыки и этикетки</li>
          </ul>
        </div>

        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Процесс возврата</h2>
        <div className="grid gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Оформление заявки</h3>
            <p className="text-gray-600">
              Свяжитесь с нашей службой поддержки по телефону или email для оформления заявки на возврат.
              Вам необходимо будет указать номер заказа и причину возврата.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Проверка товара</h3>
            <p className="text-gray-600">
              После получения заявки мы проверим соответствие товара условиям возврата.
              В случае одобрения мы предоставим вам инструкции по отправке товара.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Возврат средств</h3>
            <p className="text-gray-600">
              После получения и проверки возвращенного товара мы осуществим возврат средств
              тем же способом, которым была произведена оплата, в течение 3-5 рабочих дней.
            </p>
          </div>
        </div>

        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Исключения</h2>
        <div className="bg-white p-6 rounded-lg border border-gray-200 mb-8">
          <p className="text-gray-600 mb-4">
            Возврат не принимается в следующих случаях:
          </p>
          <ul className="space-y-2 text-gray-600">
            <li>• Товар был в использовании</li>
            <li>• Нарушена целостность упаковки</li>
            <li>• Отсутствуют комплектующие или документы</li>
            <li>• Имеются механические повреждения</li>
            <li>• Прошло более 14 дней с момента получения</li>
          </ul>
        </div>

        <div className="bg-blue-50 p-6 rounded-lg">
          <h2 className="text-xl font-semibold text-blue-900 mb-3">Нужна помощь?</h2>
          <p className="text-blue-800 mb-4">
            Если у вас возникли вопросы по возврату товара, наша служба поддержки всегда готова помочь.
          </p>
          <div className="space-y-2">
            <p className="text-blue-800">
              <strong>Телефон:</strong> +7 (777) 777-77-77
            </p>
            <p className="text-blue-800">
              <strong>Email:</strong> returns@tovarplus.kz
            </p>
            <p className="text-blue-800">
              <strong>Время работы:</strong> Пн-Вс с 9:00 до 21:00
            </p>
          </div>
        </div>
      </div>
    </div>
  );
} 