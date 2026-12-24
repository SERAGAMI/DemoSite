const WHATSAPP_NUMBER = "996703380217";

const translations = {
  ru: {
    skip:"К содержанию",language:"Язык",theme_barber:"Барбершоп",theme_flowers:"Цветы",theme_furniture:"Мебель",
    nav_services:"Услуги",nav_booking:"Запись",nav_contacts:"Контакты",nav_catalog:"Каталог",nav_story:"О нас",nav_project:"Проект",
    barber_location:"Бишкек",barber_title:"Ровная стрижка к вашему часу",barber_lead:"Запись в WhatsApp, цены в сомах.",
    whatsapp:"Написать в WhatsApp",view_services:"Смотреть услуги",barber_services:"Услуги и цены",barber_services_lead:"Шесть работ. Сумма на карточке — окончательная.",
    kgs:"сом",service_haircut:"Мужская стрижка",service_haircut_desc:"Фейд или классика, машинка и ножницы.",
    service_hair_beard:"Стрижка и борода",service_hair_beard_desc:"Волосы и борода за один визит.",service_beard:"Моделирование бороды",
    service_beard_desc:"Контур, длина и чистое бритьё шеи.",service_shave:"Бритьё",service_shave_desc:"Опасная бритва и горячее полотенце.",
    service_kids:"Детская стрижка",service_kids_desc:"До 12 лет, в спокойном темпе.",service_style:"Укладка",service_style_desc:"Сушим и укладываем под ваш день.",
    barber_booking_lead:"Имя, телефон и удобное время откроются в WhatsApp готовым сообщением.",name:"Имя",phone:"Телефон",time:"Удобное время",
    book_whatsapp:"Записаться в WhatsApp",barber_address:"г. Бишкек, мкр. Демо, д. 1",hours_everyday:"Пн–Вс, 10:00–21:00",open_2gis:"Открыть в 2GIS",
    flower_kicker:"Свежие композиции",flower_title:"Цветы, которые говорят за вас",flower_lead:"Авторские букеты и цветочные подарки с доставкой по Бишкеку.",
    choose_bouquet:"Выбрать букет",flower_benefit1:"Свежие цветы каждый день",flower_benefit2:"Доставка за 2 часа",flower_benefit3:"Оформление с любовью",
    flower_collection:"Новая коллекция",flower_picks:"Популярные букеты",custom_order:"Заказать по концепции",bouquet_pink:"Нежный рассвет",bouquet_white:"Белая история",
    bouquet_spring:"Весенний свет",flower_story_kicker:"Наш подход",flower_story_title:"Создаём цветы без шаблонов",
    flower_story_text:"Каждая композиция собирается вручную. Мы выбираем фактуру, цвет и настроение для конкретного человека и важного момента.",
    ask_florist:"Спросить флориста",footer_tagline:"Цветы для важных моментов.",order_whatsapp:"Заказать в WhatsApp",
    furniture_brand:"интерьер",furniture_kicker:"Коллекция 2026",furniture_title:"Пространство для спокойной жизни",
    furniture_lead:"Мебель из натуральных материалов для дома и работы.",view_catalog:"Смотреть каталог",interior_project:"О проекте интерьера",
    furniture_edit:"Редакция",furniture_selected:"Избранные предметы",product_sofa:"Модульный диван LINE",product_table:"Стол ATELIER",
    product_chair:"Стул FRAME",product_desk:"Стол WORK 120",project_kicker:"Пространство под ключ",project_title:"Подберём мебель для вашего интерьера",
    project_text:"Приедем с образцами, измерим помещение и составим план расстановки с учётом света и ритма жизни.",
    project1:"Бесплатная консультация",project2:"3D-планировка",project3:"Доставка и сборка",footer_furniture:"Мебель для настоящего дома.",consult_whatsapp:"Получить консультацию"
  },
  en: {
    skip:"Skip to content",language:"Language",theme_barber:"Barbershop",theme_flowers:"Flowers",theme_furniture:"Furniture",
    nav_services:"Services",nav_booking:"Booking",nav_contacts:"Contacts",nav_catalog:"Catalog",nav_story:"About",nav_project:"Project",
    barber_location:"Bishkek",barber_title:"A sharp cut, right on time",barber_lead:"Book on WhatsApp. Prices in KGS.",
    whatsapp:"Message on WhatsApp",view_services:"View services",barber_services:"Services & prices",barber_services_lead:"Six services. The card shows the final price.",
    kgs:"KGS",service_haircut:"Men's haircut",service_haircut_desc:"Fade or classic, clippers and scissors.",
    service_hair_beard:"Haircut & beard",service_hair_beard_desc:"Hair and beard in one visit.",service_beard:"Beard styling",
    service_beard_desc:"Contour, length and a clean neckline.",service_shave:"Hot towel shave",service_shave_desc:"Straight razor and hot towel.",
    service_kids:"Kids' haircut",service_kids_desc:"A relaxed cut for children under 12.",service_style:"Styling",service_style_desc:"Dry and style for your day.",
    barber_booking_lead:"Name, phone and preferred time open a ready WhatsApp message.",name:"Name",phone:"Phone",time:"Preferred time",
    book_whatsapp:"Book on WhatsApp",barber_address:"Bishkek, Demo District, 1",hours_everyday:"Mon–Sun, 10:00–21:00",open_2gis:"Open in 2GIS",
    flower_kicker:"Fresh arrangements",flower_title:"Flowers that speak for you",flower_lead:"Signature bouquets and floral gifts delivered across Bishkek.",
    choose_bouquet:"Choose a bouquet",flower_benefit1:"Fresh flowers every day",flower_benefit2:"Delivery in 2 hours",flower_benefit3:"Made with love",
    flower_collection:"New collection",flower_picks:"Popular bouquets",custom_order:"Request a custom design",bouquet_pink:"Soft dawn",bouquet_white:"White story",
    bouquet_spring:"Spring light",flower_story_kicker:"Our approach",flower_story_title:"We create flowers without templates",
    flower_story_text:"Every arrangement is made by hand. We choose texture, color and mood for a particular person and meaningful moment.",
    ask_florist:"Ask a florist",footer_tagline:"Flowers for meaningful moments.",order_whatsapp:"Order on WhatsApp",
    furniture_brand:"interiors",furniture_kicker:"Collection 2026",furniture_title:"Space for a quieter life",
    furniture_lead:"Furniture from natural materials for home and work.",view_catalog:"View catalog",interior_project:"Interior project",
    furniture_edit:"Edit",furniture_selected:"Selected pieces",product_sofa:"LINE modular sofa",product_table:"ATELIER table",
    product_chair:"FRAME chair",product_desk:"WORK 120 desk",project_kicker:"Turnkey space",project_title:"Find furniture for your interior",
    project_text:"We bring samples, measure the room and create a layout plan around natural light and everyday life.",
    project1:"Free consultation",project2:"3D planning",project3:"Delivery and assembly",footer_furniture:"Furniture for real homes.",consult_whatsapp:"Get a consultation"
  },
  ko: {
    skip:"본문으로 이동",language:"언어",theme_barber:"이발소",theme_flowers:"꽃",theme_furniture:"가구",
    nav_services:"서비스",nav_booking:"예약",nav_contacts:"연락처",nav_catalog:"카탈로그",nav_story:"소개",nav_project:"프로젝트",
    barber_location:"비슈케크",barber_title:"정확한 시간에 깔끔한 스타일",barber_lead:"WhatsApp으로 예약하고 소믈 가격을 확인하세요.",
    whatsapp:"WhatsApp으로 문의",view_services:"서비스 보기",barber_services:"서비스 및 가격",barber_services_lead:"총 6가지 서비스이며 카드의 가격이 최종 가격입니다.",
    kgs:"솜",service_haircut:"남성 커트",service_haircut_desc:"페이드 또는 클래식, 클리퍼와 가위.",
    service_hair_beard:"커트 + 수염",service_hair_beard_desc:"한 번에 헤어와 수염 관리.",service_beard:"수염 스타일링",
    service_beard_desc:"윤곽과 길이를 정리하고 목선을 깔끔하게.",service_shave:"면도",service_shave_desc:"면도기와 뜨거운 수건.",
    service_kids:"어린이 커트",service_kids_desc:"12세 이하 아이를 위한 차분한 커트.",service_style:"헤어 스타일링",service_style_desc:"건조와 일상에 맞는 스타일링.",
    barber_booking_lead:"이름, 전화번호와 시간을 입력하면 WhatsApp 메시지가 준비됩니다.",name:"이름",phone:"전화번호",time:"희망 시간",
    book_whatsapp:"WhatsApp 예약",barber_address:"비슈케크 데모 지역 1번지",hours_everyday:"월–일, 10:00–21:00",open_2gis:"2GIS에서 보기",
    flower_kicker:"신선한 꽃다발",flower_title:"마음을 대신 전하는 꽃",flower_lead:"비슈케크 전역 배송 가능한 감각적인 꽃다발과 선물.",
    choose_bouquet:"꽃다발 선택",flower_benefit1:"매일 신선한 꽃",flower_benefit2:"2시간 배송",flower_benefit3:"마음을 담은 포장",
    flower_collection:"신규 컬렉션",flower_picks:"인기 꽃다발",custom_order:"맞춤 주문",bouquet_pink:"부드러운 새벽",bouquet_white:"화이트 스토리",
    bouquet_spring:"봄빛",flower_story_kicker:"우리의 방식",flower_story_title:"틀에 박힌 꽃은 만들지 않습니다",
    flower_story_text:"모든 구성은 정성을 다해 손으로 만들어집니다. 사람과 특별한 순간에 어울리는 질감, 색과 분위기를 선택합니다.",
    ask_florist:"플로리스트 문의",footer_tagline:"소중한 순간을 위한 꽃.",order_whatsapp:"WhatsApp으로 주문",
    furniture_brand:"인테리어",furniture_kicker:"2026 컬렉션",furniture_title:"차분한 삶을 위한 공간",
    furniture_lead:"집과 업무 공간을 위한 천연 소재 가구.",view_catalog:"카탈로그 보기",interior_project:"인테리어 프로젝트",
    furniture_edit:"선정",furniture_selected:"추천 제품",product_sofa:"LINE 모듈 소파",product_table:"ATELIER 테이블",
    product_chair:"FRAME 의자",product_desk:"WORK 120 책상",project_kicker:"원스톱 공간",project_title:"인테리어에 맞는 가구를 찾습니다",
    project_text:"샘플을 가져와 공간을 측정하고 빛과 생활 동선에 맞는 배치 계획을 제공합니다.",
    project1:"무료 상담",project2:"3D 인테리어 계획",project3:"배송 및 조립",footer_furniture:"진짜 집을 위한 가구.",consult_whatsapp:"상담 받기"
  },
  ky: {
    skip:"Мазмунга өтүү",language:"Тил",theme_barber:"Барбер",theme_flowers:"Гүлдөр",theme_furniture:"Эмерек",
    nav_services:"Кызматтар",nav_booking:"Жазылуу",nav_contacts:"Байланыш",nav_catalog:"Каталог",nav_story:"Биз жөнүндө",nav_project:"Долбоор",
    barber_location:"Бишкек",barber_title:"Туура убакытта так чач тараш",barber_lead:"WhatsApp аркылуу жазылыңыз, баалар сомдо.",
    whatsapp:"WhatsApp аркылуу жазуу",view_services:"Кызматтарды көрүү",barber_services:"Кызматтар жана баалар",barber_services_lead:"Алты кызмат. Карточкадагы сумма акыркы баа.",
    kgs:"сом",service_haircut:"Эркек чачын тараш",service_haircut_desc:"Фейд же классика, машина жана кайчы.",
    service_hair_beard:"Чач жана сакал",service_hair_beard_desc:"Чачты жана сакалды бир жолу коюу.",service_beard:"Сакалды формалоо",
    service_beard_desc:"Контур, узундук жана моюнду тазалоо.",service_shave:"Кырынуу",service_shave_desc:"Адаттык устура жана ысык сүртүү.",
    service_kids:"Балдар чачы",service_kids_desc:"12 жашка чейинки балдарга.",service_style:"Тартуу",service_style_desc:"Күндүк тарзыңызга ылайык тартуу.",
    barber_booking_lead:"Аты, телефон жана ыңгайлуу убакыт WhatsApp билдирүүсүнө даярданат.",name:"Аты",phone:"Телефон",time:"Ыңгайлуу убакыт",
    book_whatsapp:"WhatsApp аркылуу жазылуу",barber_address:"Бишкек, Демо м-н, 1",hours_everyday:"Дш–Жк, 10:00–21:00",open_2gis:"2GISте ачуу",
    flower_kicker:"Жаңы гүл композициялары",flower_title:"Сиздин атынан сүйлөгөн гүлдөр",flower_lead:"Автордук букеттер жана гүл даражаларын Бишкекке жеткирүү.",
    choose_bouquet:"Букет тандоо",flower_benefit1:"Күн сайын жаңы гүлдөр",flower_benefit2:"2 саатта жеткирүү",flower_benefit3:"Жүрөктөн жасалган",
    flower_collection:"Жаңы коллекция",flower_picks:"Популярдуу букеттер",custom_order:"Концепция боюнча заказ",bouquet_pink:"Жумшак таң",bouquet_white:"Ак окуя",
    bouquet_spring:"Көктөм нуру",flower_story_kicker:"Биздин ыкма",flower_story_title:"Шаблонсуз гүл композициялары",
    flower_story_text:"Ар бир композиция кол менен жыйналат. Фактураны, түстү жана маанайды конкреттүү адамга жана маңыздуу сәтке ылайыкташтырабыз.",
    ask_florist:"Флористке суроо",footer_tagline:"Маанилүү кездер үчүн гүлдөр.",order_whatsapp:"WhatsApp аркылуу заказ",
    furniture_brand:"интерьер",furniture_kicker:"2026 коллекция",furniture_title:"Тынч жашоо үчүн мейкиндик",
    furniture_lead:"Үй жана иш үчүн табигый материалдардан эмеректер.",view_catalog:"Каталогду көрүү",interior_project:"Интерьер долбоору",
    furniture_edit:"Сунуштар",furniture_selected:"Тандалган буюмдар",product_sofa:"LINE модулдук диван",product_table:"ATELIER стол",
    product_chair:"FRAME отургуч",product_desk:"WORK 120 стол",project_kicker:"Мейкиндик толук даяр",project_title:"Интерьериңизге эмерек тандап беребиз",
    project_text:"Үлгүлөрүбүздү алып келип, бөлмөнү өлчөп, жарыкка жана жашоо ритминде ыңгайлуу жайгаштыруу планын түзөбүз.",
    project1:"Акысыз консультация",project2:"3D пландаштыруу",project3:"Жеткирүү жана чогултуу",footer_furniture:"Чыныгы үй үчүн эмерек.",consult_whatsapp:"Консультация алуу"
  }
};

function whatsappUrl(text) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
}

function bindWhatsappLinks() {
  document.querySelectorAll("[data-wa-text]").forEach(function (link) {
    link.href = whatsappUrl(link.getAttribute("data-wa-text"));
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}

document.querySelectorAll("[data-theme-target]").forEach(function (button) {
  button.addEventListener("click", function () {
    const theme = button.dataset.themeTarget;
    document.body.dataset.theme = theme;
    document.querySelectorAll("[data-theme-target]").forEach(function (item) {
      item.classList.toggle("active", item === button);
    });
    document.querySelectorAll("[data-theme-page]").forEach(function (page) {
      page.classList.toggle("active", page.dataset.themePage === theme);
    });
    history.replaceState(null, "", "#" + theme);
  });
});

function applyLanguage(language) {
  const dictionary = translations[language] || translations.ru;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(function (element) {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.textContent = dictionary[key];
  });
  localStorage.setItem("demo-language", language);
}

const languageSelect = document.querySelector("#language-select");
const savedLanguage = localStorage.getItem("demo-language") || "ru";
languageSelect.value = savedLanguage;
languageSelect.addEventListener("change", function () {
  applyLanguage(languageSelect.value);
});

const initialTheme = ["barber","flowers","furniture"].includes(location.hash.slice(1))
  ? location.hash.slice(1)
  : "barber";
const initialButton = document.querySelector('[data-theme-target="' + initialTheme + '"]');
if (initialButton) initialButton.click();

applyLanguage(savedLanguage);
bindWhatsappLinks();

const bookingForm = document.querySelector("#booking-form");
bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const data = new FormData(bookingForm);
  const name = String(data.get("name") || "").trim();
  const phone = String(data.get("phone") || "").trim();
  const time = String(data.get("time") || "").trim();
  if (!name || !phone || !time) {
    bookingForm.reportValidity();
    return;
  }
  const language = document.documentElement.lang;
  const greeting = language === "en" ? "Hello! I would like to book at Demo Barbershop."
    : language === "ko" ? "안녕하세요! Demo Barbershop 예약을 원합니다."
    : language === "ky" ? "Салам! Demo Barbershopко жазылгам келеди."
    : "Здравствуйте! Хочу записаться в Demo Barbershop.";
  const text = [greeting, (language === "en" ? "Name" : language === "ko" ? "이름" : language === "ky" ? "Аты" : "Имя") + ": " + name,
    (language === "en" ? "Phone" : language === "ko" ? "전화번호" : language === "ky" ? "Телефон" : "Телефон") + ": " + phone,
    (language === "en" ? "Preferred time" : language === "ko" ? "희망 시간" : language === "ky" ? "Ыңгайлуу убакыт" : "Удобное время") + ": " + time].join("\n");
  window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
  bookingForm.reset();
});
