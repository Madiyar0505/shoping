'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ_ITEMS = [
  {
    question: 'Как оформить заказ?',
    answer: 'Чтобы оформить заказ, выберите нужный товар, добавьте его в корзину, перейдите в корзину и нажмите "Оформить заказ". Заполните необходимые данные и выберите способ доставки и оплаты.'
  },
  {
    question: 'Какие способы оплаты вы принимаете?',
    answer: 'Мы принимаем оплату наличными при получении, банковскими картами (Visa, MasterCard), через онлайн-банкинг и электронные кошельки.'
  },
  {
    question: 'Сколько времени занимает доставка?',
    answer: 'Доставка по Алматы занимает 1-2 рабочих дня. Доставка в другие города Казахстана может занять от 2 до 7 рабочих дней в зависимости от региона.'
  },
  {
    question: 'Есть ли гарантия на товары?',
    answer: 'Да, на все товары предоставляется официальная гарантия производителя. Срок гарантии зависит от категории товара и указан в карточке товара.'
  },
  {
    question: 'Можно ли вернуть товар?',
    answer: 'Да, вы можете вернуть товар в течение 14 дней с момента получения, если он не был в использовании и сохранил товарный вид. Для возврата свяжитесь с нашей службой поддержки.'
  },
  {
    question: 'Как отследить статус заказа?',
    answer: 'После оформления заказа вы получите трек-номер. Отследить статус можно в личном кабинете или через службу поддержки по телефону.'
  },
  {
    question: 'Есть ли у вас самовывоз?',
    answer: 'Да, вы можете забрать заказ самостоятельно из наших пунктов выдачи в Алматы. Это бесплатно.'
  },
  {
    question: 'Как проверить подлинность товара?',
    answer: 'Мы работаем только с официальными поставщиками и гарантируем подлинность всех товаров. Каждый товар имеет сертификат подлинности и официальную гарантию.'
  }
];

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Часто задаваемые вопросы</h1>
      
      <div className="max-w-3xl mx-auto">
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => (
            <div 
              key={index}
              className="border border-gray-200 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full flex items-center justify-between p-4 text-left bg-white hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg font-semibold text-gray-900">{item.question}</span>
                {openItems.includes(index) ? (
                  <ChevronUp className="h-5 w-5 text-gray-500" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-500" />
                )}
              </button>
              
              {openItems.includes(index) && (
                <div className="p-4 bg-gray-50 border-t border-gray-200">
                  <p className="text-gray-600">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 bg-blue-50 rounded-lg">
          <h2 className="text-xl font-semibold text-blue-900 mb-3">
            Не нашли ответ на свой вопрос?
          </h2>
          <p className="text-blue-800 mb-4">
            Свяжитесь с нашей службой поддержки, и мы с радостью поможем вам.
          </p>
          <div className="space-y-2">
            <p className="text-blue-800">
              <strong>Телефон:</strong> +7 (777) 777-77-77
            </p>
            <p className="text-blue-800">
              <strong>Email:</strong> support@tovarplus.kz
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