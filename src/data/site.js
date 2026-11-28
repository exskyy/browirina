// Данные для замены. Пути к фотографиям указываются относительно index.html.
export const telegram = {
  username: "", // Введите имя без @, чтобы появилась ссылка на ваш профиль.
  qrImage: ""   // Например: "images/telegram-qr.png"
};

// Добавляйте или копируйте записи внутри массивов.
export const reviews = [
  { author: "Имя клиента", text: "Здесь будет текст отзыва клиента." }
];
export const certificates = [
  {
    title: "Пудровые аппаратные техники",
    issuer: "Юлия Комардина · 2026",
    image: "./images/certificates/powder-techniques.webp"
  },
  {
    title: "Permanent Make-Up PRO",
    issuer: "Knyazhna Darya Academy · 2024",
    image: "./images/certificates/permanent-makeup-pro.webp"
  },
  {
    title: "Ультразвуковая чистка",
    issuer: "Depiltouch Professional · 2024",
    image: "./images/certificates/ultrasonic-cleansing.webp"
  },
  {
    title: "Ламинирование ресниц",
    issuer: "О. И. Разварова",
    image: "./images/certificates/lash-lamination.webp"
  },
  {
    title: "Деликатная восковая депиляция лица",
    issuer: "Depiltouch Professional · 2024",
    image: "./images/certificates/face-waxing.webp"
  },
  {
    title: "Диплом о профессиональной переподготовке «Медицинская логопедия»",
    issuer: "«Арсенал знаний» · 2025",
    image: "./images/certificates/medical-speech-therapy.webp"
  },
  {
    title: "Свидетельство об обучении по профессии «Бровист»",
    issuer: "Учебный центр службы занятости Орловской области · 2024",
    image: "./images/certificates/brow-specialist.webp"
  },
  {
    title: "Перманентный макияж бровей",
    issuer: "Анна Бубнова · 2026",
    image: "./images/certificates/permanent-brows.webp"
  }
];

export const services = {
  lamination: {
    name: "Ламинирование ресниц", price: "1 300 ₽",
    summary: "Придаём натуральным ресницам заметный изгиб.",
    detail: "Подбираем изгиб с учётом длины и направления роста ваших ресниц.",
    folder: "ламинирование ресниц",
    photos: ["brow-02.webp", "brow-12.webp"]
  },
  tint: {
    name: "Окрашивание и коррекция", price: "от 300 ₽",
    summary: "Оформляем брови и подбираем оттенок под цвет волос.",
    detail: "Согласуем форму и насыщенность оттенка, затем корректируем и окрашиваем брови.",
    folder: "окрашивание и коррекция",
    photos: ["brow-01.webp", "brow-03.webp", "brow-04.webp", "brow-05.webp", "brow-06.webp",
      "brow-07.webp", "brow-09.webp", "brow-11.webp", "brow-13.webp"]
  },
  permanent: {
    name: "Перманентный макияж", price: "от 1 300 ₽",
    summary: "Подчёркиваем форму бровей, линию век или оттенок губ.",
    detail: "Перед процедурой Ирина согласует с вами форму, оттенок и эскиз. Для аппаратного перманентного макияжа бровей, век и губ мастер использует сертифицированные минеральные и гибридные пигменты NE PIGMENTS Е. Нечаевой, Etalon Mix А. Лазаревой, Peinto и Fase.",
    folder: "перманентный макияж",
    photos: ["brow-08.webp", "brow-10.webp"]
  }
};

export const additionalServices = [
  { name: "Перманентный макияж бровей", price: "1 300 ₽" },
  { name: "Перманентный макияж век (межресничка)", price: "1 300 ₽" },
  { name: "Перманентный макияж век (стрелка с растушёвкой, теневая)", price: "1 500 ₽" },
  { name: "Перманентный макияж губ", price: "1 500 ₽" },
  { name: "Рефреш перманентного макияжа бровей, век, губ через 1,5–2 года", price: "1 300 ₽" },
  { name: "Коррекция через 1,5 месяца после первой процедуры перманентного макияжа бровей, век, губ", price: "1 000 ₽" },
  { name: "Ламинирование бровей", price: "1 000 ₽" },
  { name: "Окрашивание ресниц красителем", price: "250 ₽" },
  { name: "Окрашивание бровей красителем", price: "300 ₽" },
  { name: "Коррекция бровей пинцетом и воском", price: "300 ₽" },
  { name: "Ваксинг бровей", price: "250 ₽" },
  { name: "Депиляция плёночным воском над верхней губой", price: "200 ₽" },
  { name: "Депиляция плёночным воском подбородка", price: "300 ₽" },
  { name: "Депиляция плёночным воском скул", price: "400 ₽" },
  { name: "Депиляция плёночным воском ушей", price: "200 ₽" },
  { name: "Депиляция плёночным воском носа", price: "200 ₽" },
  { name: "Депиляция плёночным воском подмышек", price: "500 ₽" },
  { name: "Парафиновая ванночка для рук", price: "300 ₽" },
  { name: "Аппаратная ультразвуковая чистка лица", price: "800 ₽" },
  { name: "Пилинг с миндальной кислотой", price: "300 ₽" },
  { name: "Пилинг лица миндальной кислотой", price: "250 ₽" },
  { name: "Альгинатная маска", price: "250 ₽" },
  { name: "Альгинатная маска (лимфодренажная, противовоспалительная)", price: "350 ₽" },
  { name: "Сыворотка с ДМАЕ и гиалуроновой кислотой", price: "250 ₽" },
  { name: "Карбокситерапия неинвазивная Depiltouch", price: "350 ₽" },
  { name: "Отбеливающий комплекс с транексамовой кислотой Depiltouch", price: "350 ₽" }
];

export function workImage(service, file) {
  return `./work/${service.folder}/${file}`;
}

export const works = Object.entries(services).flatMap(([category, service]) =>
  service.photos.map(file => ({ category, file, src: workImage(service, file) }))
).sort((a, b) => a.file.localeCompare(b.file));
