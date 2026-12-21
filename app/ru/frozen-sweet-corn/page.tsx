import type { Metadata } from 'next'
import Link from 'next/link'
import ProductPhoto from '@/components/ProductPhoto'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import EnquiryForm from '@/components/EnquiryForm'
import { productImages } from '@/lib/productImages'

const BASE_URL = 'https://bfffrozencorns.com'
const PATH = '/ru/frozen-sweet-corn'
const PRODUCT_NAME = 'Frozen Sweet Corn Kernels'
const WHATSAPP_URL =
  'https://wa.me/917559258750?text=' +
  encodeURIComponent('Здравствуйте! Интересует замороженная сахарная кукуруза из Индии с поставкой в Россию.')

// Russian-language landing page for importers in Russia (Yandex and Google.ru)
export const metadata: Metadata = {
  title: 'Замороженная сахарная кукуруза из Индии оптом — поставки в Россию',
  description:
    'Поставщик замороженной сахарной кукурузы IQF из Индии для импортёров, дистрибьюторов и оптовых компаний в России. Без ГМО, срок хранения 18 месяцев, рефконтейнеры 40 футов в Санкт-Петербург, Новороссийск и Владивосток.',
  keywords: [
    'замороженная кукуруза оптом',
    'замороженная сахарная кукуруза оптом',
    'кукуруза сахарная замороженная IQF',
    'поставщик замороженной кукурузы',
    'замороженная кукуруза из Индии',
    'импорт замороженной кукурузы',
    'кукуруза зерно замороженное оптом',
    'замороженные овощи из Индии оптом',
    'поставщик замороженных овощей Индия',
  ],
  alternates: {
    canonical: PATH,
    languages: {
      ru: PATH,
      en: '/frozen-sweet-corn-russia',
    },
  },
  openGraph: {
    title: 'Замороженная сахарная кукуруза из Индии оптом — Baliraja Farm Fresh',
    description:
      'Сахарная кукуруза IQF без ГМО в рефконтейнерах 40 футов для импортёров и дистрибьюторов в России.',
    url: `${BASE_URL}${PATH}`,
    type: 'website',
    locale: 'ru_RU',
    images: productImages[1]
      ? [{ url: productImages[1].src, width: productImages[1].width, height: productImages[1].height, alt: 'Замороженная сахарная кукуруза IQF из Индии' }]
      : undefined,
  },
}

const SPECS: [string, string][] = [
  ['Продукт', 'Сахарная кукуруза зерно, быстрозамороженная (IQF)'],
  ['Происхождение', 'Махараштра, Индия'],
  ['Сезон урожая', 'Июнь–август'],
  ['Брикс (при 20°C)', '12,0–13,0'],
  ['Цвет', 'Характерный жёлтый'],
  ['Вкус и аромат', 'Характерные для сахарной кукурузы'],
  ['ГМО', 'Без ГМО'],
  ['Хранение', 'При −18°C и ниже'],
  ['Срок хранения', '18 месяцев'],
  ['Упаковка', 'Пакет LDPE 10 кг в 5-слойном гофрокоробе; любая фасовка по запросу'],
  ['Загрузка 40-футового рефконтейнера', '2 300 коробов × 10 кг (около 23 т)'],
]

const FAQS = [
  {
    q: 'Вы поставляете замороженную кукурузу в Россию?',
    a: 'Да. Мы принимаем запросы от импортёров, дистрибьюторов и оптовых компаний в России. Укажите порт назначения и объём, и мы подготовим коммерческое предложение.',
  },
  {
    q: 'Какой минимальный заказ?',
    a: 'Один 40-футовый рефрижераторный контейнер сахарной кукурузы, около 23 тонн. В одном контейнере — один продукт из одной производственной партии.',
  },
  {
    q: 'В какие порты России возможна доставка?',
    a: 'Мы рассчитываем доставку в удобный для вас порт: Санкт-Петербург, Новороссийск или Владивосток. Срок и стоимость фрахта зависят от маршрута и морской линии.',
  },
  {
    q: 'Можете ли вы сделать маркировку на русском языке?',
    a: 'Да. Мы упаковываем продукцию под вашей торговой маркой и печатаем этикетки на русском языке по вашему тексту. Требования ЕАЭС к маркировке и подтверждению соответствия рекомендуем заранее уточнить у вашего таможенного брокера.',
  },
  {
    q: 'Какие документы прилагаются к поставке?',
    a: 'Фитосанитарный сертификат, сертификат происхождения, сертификат анализа, инвойс, упаковочный лист и коносамент. Другие документы, необходимые импортёру, подготовим по запросу.',
  },
  {
    q: 'На каком языке можно с вами общаться?',
    a: 'Наша экспортная команда работает на английском языке. Вы можете написать нам и на русском — мы ответим.',
  },
]

export default function FrozenSweetCornRuPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Главная', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Замороженная сахарная кукуруза', item: `${BASE_URL}${PATH}` },
    ],
  }

  return (
    <div lang="ru" className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <SiteNav />

      {/* Header */}
      <div className="bg-amber-50 border-b border-amber-100 pt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="text-sm text-gray-500 mb-4" aria-label="Навигация">
            <Link href="/" className="hover:text-amber-600 transition-colors">Главная</Link>
            <span className="mx-2">›</span>
            <span className="text-gray-800 font-medium">Замороженная сахарная кукуруза</span>
            <span className="mx-3 text-gray-300">|</span>
            <Link href="/frozen-sweet-corn-russia" hrefLang="en" className="hover:text-amber-600 transition-colors">English</Link>
          </nav>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
            <div className="lg:col-span-3">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Замороженная сахарная кукуруза из Индии оптом
              </h1>
              <div className="space-y-3 text-gray-600 leading-relaxed">
                <p>
                  Baliraja Farm Fresh — производитель быстрозамороженной (IQF) сахарной кукурузы в штате Махараштра,
                  Индия. Мы поставляем кукурузу импортёрам, дистрибьюторам замороженных продуктов, оптовым компаниям и
                  пищевым производствам и принимаем запросы от покупателей из России.
                </p>
                <p>
                  Кукуруза без ГМО собирается в период максимальной сладости и замораживается в течение нескольких часов
                  после сбора на нашем заводе мощностью 50 тонн в сутки. Производство сертифицировано по HACCP и
                  ISO 22000. Каждый контейнер — один продукт из одной производственной партии.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mt-6">
                {['Без ГМО', 'Брикс 12–13', 'Срок хранения 18 мес.', 'HACCP и ISO 22000', 'Маркировка на русском', 'Контейнер 40 футов'].map((tag) => (
                  <span key={tag} className="bg-white border border-amber-200 text-gray-700 text-sm px-3 py-1.5 rounded-full font-medium">
                    ✓ {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 mt-6">
                <a href="#enquiry" className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6 py-3 rounded-full transition-colors">
                  Запросить цену
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="bg-white border border-amber-300 text-gray-800 font-semibold px-6 py-3 rounded-full hover:border-amber-500 transition-colors">
                  Написать в WhatsApp
                </a>
              </div>
            </div>
            <div className="lg:col-span-2 relative h-64 lg:h-80 rounded-2xl overflow-hidden shadow-lg">
              <ProductPhoto src={productImages[1]} alt="Замороженная сахарная кукуруза IQF из Индии" sizes="(min-width: 1024px) 40vw, 100vw" priority />
            </div>
          </div>
        </div>
      </div>

      {/* Specs */}
      <section className="py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Характеристики продукта</h2>
          <div className="bg-gray-50 border border-gray-100 rounded-2xl divide-y divide-gray-100 max-w-3xl">
            {SPECS.map(([k, v]) => (
              <div key={k} className="flex flex-col sm:flex-row gap-1 sm:gap-4 px-6 py-3 text-sm">
                <span className="text-gray-500 font-medium sm:w-56 flex-shrink-0">{k}</span>
                <span className="text-gray-800">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shipping */}
      <section className="py-14 bg-gray-50 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Доставка из Индии в Россию</h2>
          <p className="text-gray-600 mb-8 max-w-3xl">
            Кукуруза перевозится при −18°C в 40-футовых рефрижераторных контейнерах из порта Нава-Шева (JNPT).
            Мы рассчитываем доставку в порт, удобный для вашего склада.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              ['Санкт-Петербург', 'Балтийское море', 'Для импортёров и дистрибьюторов Москвы, Санкт-Петербурга и Северо-Запада.'],
              ['Новороссийск', 'Чёрное море', 'Для покупателей юга России, Поволжья и Центральной России.'],
              ['Владивосток', 'Дальний Восток', 'Для дистрибьюторов Сибири и Дальнего Востока.'],
            ].map(([port, sea, copy]) => (
              <div key={port} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{port}</h3>
                <p className="text-xs text-amber-700 font-semibold mb-3">{sea}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Почему Baliraja Farm Fresh</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-4xl">
            {[
              'Прямые поставки с собственного завода IQF в Индии',
              'Один продукт и одна производственная партия в контейнере',
              'Мощность заморозки 50 т/сутки, холодильный склад на 2 000 т',
              'Собственная торговая марка покупателя и маркировка на русском языке',
              'Любая фасовка: короба по 10 кг, пакеты по 1 кг и розничная упаковка',
              'Полный пакет экспортных документов к каждому контейнеру',
            ].map((point) => (
              <div key={point} className="flex items-start gap-2 text-gray-700 text-sm">
                <span className="text-amber-500 font-bold mt-0.5 flex-shrink-0">✓</span>
                {point}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 bg-gray-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Часто задаваемые вопросы</h2>
          <div className="space-y-4">
            {FAQS.map(({ q, a }) => (
              <div key={q} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-2">{q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquiry" className="py-14 border-t border-gray-100 scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Запросить коммерческое предложение</h2>
          <p className="text-gray-600 mb-6">
            Укажите объём, порт назначения в России и требования к упаковке. Форма на английском языке — поля можно
            заполнить на русском. Ответим в течение 24 часов.
          </p>
          <EnquiryForm defaultProduct={PRODUCT_NAME} />
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
