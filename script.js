const WHATSAPP_NUMBER = "996703380217";

const translations = {
  ru: {
    skip:"К содержанию",language:"Язык",brand_barber:"Барбершоп",brand_flowers:"Цветы",brand_furniture:"Мебель",
    nav_services:"Услуги",nav_work:"Работы",nav_booking:"Запись",nav_catalog:"Коллекция",nav_story:"История",nav_contacts:"Контакты",nav_project:"Проект",
    book_now:"ЗАПИСАТЬСЯ",barber_kicker:"BARBERSHOP / БИШКЕК",barber_title:"CUT.<br>SHARP.<br>YOU.",barber_lead:"Чёткий силуэт. Время, которое принадлежит только вам.",
    barber_booking:"Записаться",view_services:"Услуги",barber_services_title:"ВЫБЕРИ СВОЙ ВИД",service_haircut:"Мужская стрижка",haircut_desc:"Фейд, классика или текстура",
    service_beard:"Стрижка + борода",beard_desc:"Волосы и борода за один визит",service_shave:"Традиционное бритьё",shave_desc:"Горячее полотенце и опасная бритва",
    service_kids:"Детская стрижка",kids_desc:"До 12 лет, спокойно и бережно",kgs:"сом",barber_work_title:"НЕ МАССА.<br>ИНДИВИДУАЛЬНОСТЬ.",
    barber_style1:"Clean fade",barber_style2:"Classic shape",barber_time:"ВОСПОЛЬЗУЙТЕСЬ СВОИМ ВРЕМЕНЕМ.",name:"Имя",phone:"Телефон",time:"Время",
    book_whatsapp:"ОТКРЫТЬ WHATSAPP",barber_address:"Бишкек, ул. Демо, 1 · Пн—Вс 10:00—21:00",
    flower_studio:"floral studio",cart:"Корзина",flower_kicker:"Доставка по Бишкеку · ежедневно",
    flower_title:"Цветы для<br><em>слова и молчания</em>",flower_lead:"Авторские букеты из сезонных цветов, собранные по настроению и человеку.",
    choose_bouquet:"Выбрать букет",flower_note:"Свежий срез · ручная сборка · бережная доставка",flower_collection:"Сезонная коллекция",
    flower_picks:"Выбор флориста",bouquet_pink:"Нежный рассвет",bouquet_white:"Белая история",bouquet_spring:"Весенний свет",
    flower_story_kicker:"О мастерской",flower_story_title:"Без повторов.<br>Без шаблонов.",flower_story_text:"Мы собираем композицию вокруг человека, а не вокруг коробки. Каждая форма и цветовая нота имеют смысл.",
    ask_florist:"Задать вопрос флористу →",flower_footer:"Пн—Вс · с 09:00 до 21:00 · Бишкек",order_whatsapp:"Заказать в WhatsApp",
    flower_request_kicker:"FLEUR / ЗАПРОС",flower_request_title:"Заказать букет",furniture_request_kicker:"FORM / ЗАПРОС",
    furniture_request_title:"Выбрать мебель",request_name:"Имя",request_contact:"Контакт для связи",request_item:"Предмет или комментарий",
    request_message:"Комментарий",request_prepare:"Подготовить запрос",request_local_notice:"Форма работает локально: данные не отправляются и не сохраняются.",
    request_prepared:"Запрос подготовлен локально. Для отправки используйте прямой канал связи магазина.",
    furniture:"Мебель",furniture_kicker:"НОВАЯ КОЛЛЕКЦИЯ / 2026",furniture_title:"Пространство<br>с правильными<br><i>линиями.</i>",
    view_catalog:"Смотреть коллекцию",furniture_material:"Дуб · буковый шпон · натуральная ткань",furniture_edit:"Коллекция 01",
    furniture_selected:"Предметы для дома",product_sofa:"Диван Line",product_table:"Стол Atelier",product_chair:"Стул Frame",
    project_kicker:"ИНДИВИДУАЛЬНЫЙ ПРОЕКТ",project_title:"Мебель должна подходить не только комнате.",project_consult:"Консультация",
    project_plan:"Планировка",project_delivery:"Доставка и сборка",furniture_footer:"Мебель для интерьера и жизни.",consult_whatsapp:"Обсудить проект ↗"
  },
  en: {
    skip:"Skip to content",language:"Language",brand_barber:"Barbershop",brand_flowers:"Flowers",brand_furniture:"Furniture",
    nav_services:"Services",nav_work:"Work",nav_booking:"Booking",nav_catalog:"Collection",nav_story:"Story",nav_contacts:"Contacts",nav_project:"Project",
    book_now:"BOOK NOW",barber_kicker:"BARBERSHOP / BISHKEK",barber_title:"CUT.<br>SHARP.<br>YOU.",barber_lead:"A precise silhouette. Time that belongs only to you.",
    barber_booking:"Book a visit",view_services:"Services",barber_services_title:"CHOOSE YOUR STYLE",service_haircut:"Men's haircut",haircut_desc:"Fade, classic or textured",
    service_beard:"Haircut + beard",beard_desc:"Hair and beard in one visit",service_shave:"Traditional shave",shave_desc:"Hot towel and straight razor",
    service_kids:"Kids' haircut",kids_desc:"Calm and careful, for children under 12",kgs:"KGS",barber_work_title:"NOT MORE.<br>MORE YOU.",
    barber_style1:"Clean fade",barber_style2:"Classic shape",barber_time:"MAKE TIME YOURS.",name:"Name",phone:"Phone",time:"Time",
    book_whatsapp:"OPEN WHATSAPP",barber_address:"Bishkek, 1 Demo St · Mon—Sun 10:00—21:00",
    flower_studio:"floral studio",cart:"Cart",flower_kicker:"Bishkek delivery · every day",
    flower_title:"Flowers for<br><em>words and silence</em>",flower_lead:"Signature bouquets made from seasonal flowers, shaped around mood and the person.",
    choose_bouquet:"Choose a bouquet",flower_note:"Fresh stems · hand-arranged · careful delivery",flower_collection:"Seasonal collection",
    flower_picks:"Florist's choice",bouquet_pink:"Soft sunrise",bouquet_white:"White story",bouquet_spring:"Spring light",
    flower_story_kicker:"The workshop",flower_story_title:"Never repeated.<br>Never generic.",flower_story_text:"We build each composition around a person, not around a box. Every shape and color has meaning.",
    ask_florist:"Ask the florist →",flower_footer:"Mon—Sun · 09:00—21:00 · Bishkek",order_whatsapp:"Order on WhatsApp",
    flower_request_kicker:"FLEUR / REQUEST",flower_request_title:"Order flowers",furniture_request_kicker:"FORM / REQUEST",
    furniture_request_title:"Choose furniture",request_name:"Name",request_contact:"Contact",request_item:"Item or room",
    request_message:"Message",request_prepare:"Prepare request",request_local_notice:"This local form does not send or store any data.",
    request_prepared:"Request prepared locally. Use a direct store contact channel to send it.",
    furniture:"Furniture",furniture_kicker:"NEW COLLECTION / 2026",furniture_title:"Space with<br>the right<br><i>lines.</i>",
    view_catalog:"View collection",furniture_material:"Oak · beech veneer · natural textile",furniture_edit:"Collection 01",
    furniture_selected:"Pieces for the home",product_sofa:"Line sofa",product_table:"Atelier table",product_chair:"Frame chair",
    project_kicker:"BESPOKE PROJECT",project_title:"Furniture should suit more than a room.",project_consult:"Consultation",
    project_plan:"Planning",project_delivery:"Delivery & assembly",furniture_footer:"Furniture for interiors and life.",consult_whatsapp:"Discuss a project ↗"
  },
  ko: {
    skip:"본문으로 이동",language:"언어",brand_barber:"이발소",brand_flowers:"꽃",brand_furniture:"가구",
    nav_services:"서비스",nav_work:"작품",nav_booking:"예약",nav_catalog:"컬렉션",nav_story:"스토리",nav_contacts:"연락처",nav_project:"프로젝트",
    book_now:"예약하기",barber_kicker:"BARBERSHOP / 비슈케크",barber_title:"CUT.<br>SHARP.<br>YOU.",barber_lead:"정확한 실루엣과 오직 나만을 위한 시간.",
    barber_booking:"예약하기",view_services:"서비스",barber_services_title:"스타일을 선택하세요",service_haircut:"남성 커트",haircut_desc:"페이드, 클래식 또는 텍스처",
    service_beard:"커트 + 수염",beard_desc:"헤어와 수염을 한 번에",service_shave:"전통 면도",shave_desc:"뜨거운 수건과 면도기",
    service_kids:"어린이 커트",kids_desc:"12세 이하 아이를 위한 차분한 커트",kgs:"솜",barber_work_title:"대량이 아닌.<br>나만의 스타일.",
    barber_style1:"클린 페이드",barber_style2:"클래식 형태",barber_time:"나만의 시간을 찾으세요.",name:"이름",phone:"전화번호",time:"시간",
    book_whatsapp:"WhatsApp 열기",barber_address:"비슈케크 데모 거리 1 · 월—일 10:00—21:00",
    flower_studio:"플로럴 스튜디오",cart:"장바구니",flower_kicker:"비슈케크 당일·매일 배송",
    flower_title:"말과 침묵을 위한<br><em>꽃</em>",flower_lead:"계절 꽃으로 만드는 감성 꽃다발.",
    choose_bouquet:"꽃다발 선택",flower_note:"신선한 줄기 · 손으로 조화 · 정성스러운 배송",flower_collection:"시즌 컬렉션",
    flower_picks:"플로리스트 추천",bouquet_pink:"부드러운 새벽",bouquet_white:"화이트 스토리",bouquet_spring:"봄빛",
    flower_story_kicker:"워크숍 소개",flower_story_title:"반복 없음.<br>틀에 박힌 디자인 없음.",flower_story_text:"상자보다 사람을 먼저 생각합니다. 모든 형태와 색에는 의미가 있습니다.",
    ask_florist:"플로리스트에게 문의 →",flower_footer:"월—일 · 09:00—21:00 · 비슈케크",order_whatsapp:"WhatsApp으로 주문",
    flower_request_kicker:"FLEUR / 요청",flower_request_title:"꽃다발 주문",furniture_request_kicker:"FORM / 요청",
    furniture_request_title:"가구 선택",request_name:"이름",request_contact:"연락처",request_item:"제품 또는 방",
    request_message:"메시지",request_prepare:"요청 준비",request_local_notice:"이 폼은 로컬로만 동작하며 데이터를 보내거나 저장하지 않습니다.",
    request_prepared:"요청이 로컬에 준비되었습니다. 매장에 직접 보내세요.",
    furniture:"가구",furniture_kicker:"신규 컬렉션 / 2026",furniture_title:"올바른<br>라인의<br><i>공간.</i>",
    view_catalog:"컬렉션 보기",furniture_material:"오크 · 너도밤나무 베니어 · 천연 직물",furniture_edit:"컬렉션 01",
    furniture_selected:"집을 위한 가구",product_sofa:"라인 소파",product_table:"아틀리에 테이블",product_chair:"프레임 의자",
    project_kicker:"맞춤 프로젝트",project_title:"가구는 방이 아닌 생활에 맞아야 합니다.",project_consult:"컨설팅",
    project_plan:"공간 계획",project_delivery:"배송 및 조립",furniture_footer:"인테리어와 삶을 위한 가구.",consult_whatsapp:"프로젝트 문의 ↗"
  },
  ky: {
    skip:"Мазмунга өтүү",language:"Тил",brand_barber:"Барбершоп",brand_flowers:"Гүлдөр",brand_furniture:"Эмерек",
    nav_services:"Кызматтар",nav_work:"Иштер",nav_booking:"Жазылуу",nav_catalog:"Коллекция",nav_story:"Окуя",nav_contacts:"Байланыш",nav_project:"Долбоор",
    book_now:"ЖАЗЫЛУУ",barber_kicker:"BARBERSHOP / БИШКЕК",barber_title:"CUT.<br>SHARP.<br>YOU.",barber_lead:"Так формасы жана сизге гана таандык убакыт.",
    barber_booking:"Жазылуу",view_services:"Кызматтар",barber_services_title:"СТИЛИН ТАНДАҢЫЗ",service_haircut:"Эркек чачы",haircut_desc:"Фейд, классика же текстура",
    service_beard:"Чач + сакал",beard_desc:"Чач жана сакал бир жолу",service_shave:"Салттуу кырынуу",shave_desc:"Ысык сүлгү жана курч кыраяк",
    service_kids:"Балдардын чачы",kids_desc:"12 жашка чейинки балдарга",kgs:"сом",barber_work_title:"КӨП ЭМЕС.<br>СИЗГА.",
    barber_style1:"Clean fade",barber_style2:"Classic shape",barber_time:"ӨЗ УБАКЫТЫҢЫЗДЫ КОЛДОНУҢУЗ.",name:"Аты",phone:"Телефон",time:"Убакыт",
    book_whatsapp:"WHATSAPP АЧУУ",barber_address:"Бишкек, Демо көчөсү 1 · Дш—Жк 10:00—21:00",
    flower_studio:"гүл студиясы",cart:"Корзина",flower_kicker:"Бишкекке жеткирүү · күн сайын",
    flower_title:"Сөз жана унчукпоо үчүн<br><em>гүлдөр</em>",flower_lead:"Мезгил гүлдөрүнөн автордук букеттер.",
    choose_bouquet:"Букет тандоо",flower_note:"Жаңы гүл · кол менен жыйноо · камкордук жеткирүү",flower_collection:"Мезгилдик коллекция",
    flower_picks:"Флорист тандоосу",bouquet_pink:"Жумшак таң",bouquet_white:"Ак окуя",bouquet_spring:"Көктөм нуру",
    flower_story_kicker:"Шеберчилик",flower_story_title:"Кайталоо жок.<br>Шаблон жок.",flower_story_text:"Ар бир композицияны куту эмес, адамга ылайык жыйнабыз.",
    ask_florist:"Флористке суроо →",flower_footer:"Дш—Жк · 09:00—21:00 · Бишкек",order_whatsapp:"WhatsApp аркылуу заказ",
    flower_request_kicker:"FLEUR / СУРОО",flower_request_title:"Букет заказ кылуу",furniture_request_kicker:"FORM / СУРОО",
    furniture_request_title:"Эмерек тандоо",request_name:"Аты",request_contact:"Байланыш",request_item:"Буюм же бөлмө",
    request_message:"Комментарий",request_prepare:"Суроо даярдоо",request_local_notice:"Форма локалдык иштейт: маалымат жөнөтүлбөйт жана сакталбайт.",
    request_prepared:"Суроо локалдык даярдалды. Жөнөтүү үчүн магазиндин түз каналын колдонуңуз.",
    furniture:"Эмерек",furniture_kicker:"ЖАҢЫ КОЛЛЕКЦИЯ / 2026",furniture_title:"Туура сызыктар<br>менен<br><i>мейкиндик.</i>",
    view_catalog:"Коллекцияны көрүү",furniture_material:"Эмен · бук капталка · табигый кездеме",furniture_edit:"Коллекция 01",
    furniture_selected:"Үй үчүн буюмдар",product_sofa:"Line диван",product_table:"Atelier стол",product_chair:"Frame отургуч",
    project_kicker:"ЖЕКЕЧЕ ДОЛБООР",project_title:"Эмерек бөлмөнү эмес, жашооңузду жакташы керек.",project_consult:"Консультация",
    project_plan:"Пландоо",project_delivery:"Жеткирүү жана чогултуу",furniture_footer:"Интерьер жана жашоо үчүн эмерек.",consult_whatsapp:"Долбоорду талкуулоо ↗"
  }
};

function whatsappUrl(text) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
}

function bindWhatsappLinks() {
  document.querySelectorAll("[data-wa-text]").forEach(function (link) {
    link.href = whatsappUrl(link.dataset.waText);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}

function applyLanguage(language) {
  const dictionary = translations[language] || translations.ru;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(function (element) {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.innerHTML = dictionary[key];
  });
  localStorage.setItem("house-language", language);
  bindWhatsappLinks();
}

function setTheme(theme, updateHash) {
  if (!["barber","flowers","furniture"].includes(theme)) theme = "barber";
  document.body.dataset.theme = theme;
  document.querySelectorAll("[data-theme-target]").forEach(function (button) {
    button.classList.toggle("is-active", button.dataset.themeTarget === theme);
  });
  document.querySelectorAll("[data-theme-page]").forEach(function (page) {
    page.classList.toggle("is-active", page.dataset.themePage === theme);
  });
  const themes = {
    barber: ["#101115", "Demo Barbershop"],
    flowers: ["#314934", "Fleur Floral Studio"],
    furniture: ["#302e29", "FORM Furniture"]
  };
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themes[theme][0]);
  document.title = themes[theme][1];
  if (updateHash) history.replaceState(null, "", "#" + theme);
  window.scrollTo({ top: 0, behavior: "auto" });
}

document.querySelectorAll("[data-theme-target]").forEach(function (button) {
  button.addEventListener("click", function () {
    setTheme(button.dataset.themeTarget, true);
  });
});

const languageSelect = document.querySelector("#language-select");
const savedLanguage = localStorage.getItem("house-language") || "ru";
languageSelect.value = savedLanguage;
languageSelect.addEventListener("change", function () {
  applyLanguage(languageSelect.value);
});

function themeFromHash() {
  const hashTheme = location.hash.slice(1).split("/")[0].split(":")[0];
  return ["barber","flowers","furniture"].includes(hashTheme) ? hashTheme : "barber";
}

const initialTheme = themeFromHash();
setTheme(initialTheme, false);
applyLanguage(savedLanguage);

const initialHashParts = location.hash.slice(1).split("/");
if (initialHashParts[1]) {
  const initialTarget = document.getElementById(initialHashParts[1]);
  if (initialTarget) requestAnimationFrame(function () {
    initialTarget.scrollIntoView({ behavior: "auto", block: "start" });
  });
}

function syncThemeFromLocation() {
  setTheme(themeFromHash(), false);
}

window.addEventListener("popstate", syncThemeFromLocation);
window.addEventListener("hashchange", syncThemeFromLocation);

document.querySelectorAll('.site-page a[href^="#"]').forEach(function (link) {
  link.addEventListener("click", function (event) {
    const page = link.closest("[data-theme-page]");
    const targetId = link.getAttribute("href").slice(1);
    const target = document.getElementById(targetId);
    if (!page || !target) return;
    event.preventDefault();
    history.replaceState(null, "", "#" + page.dataset.themePage + "/" + targetId);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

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
  const lang = document.documentElement.lang;
  const greeting = lang === "en" ? "Hello! I would like to book at Demo Barbershop."
    : lang === "ko" ? "안녕하세요! Demo Barbershop 예약을 원합니다."
    : lang === "ky" ? "Салам! Demo Barbershopко жазылгам келеди."
    : "Здравствуйте! Хочу записаться в Demo Barbershop.";
  const labels = lang === "en" ? ["Name","Phone","Preferred time"]
    : lang === "ko" ? ["이름","전화번호","희망 시간"]
    : lang === "ky" ? ["Аты","Телефон","Ыңгайлуу убакыт"]
    : ["Имя","Телефон","Удобное время"];
  const text = [greeting, labels[0] + ": " + name, labels[1] + ": " + phone, labels[2] + ": " + time].join("\n");
  window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
  bookingForm.reset();
});

function openThemeRequest(button) {
  const type = button.dataset.openRequest;
  const theme = type === "flower" ? "flowers" : type;
  const page = button.closest("[data-theme-page]");
  if (page && !page.classList.contains("is-active")) return;
  if (document.body.dataset.theme !== theme) return;

  const dialogId = type === "flower" ? "flower-request-dialog" : "furniture-request-dialog";
  const itemId = type === "flower" ? "flower-request-item" : "furniture-request-item";
  const dialog = document.getElementById(dialogId);
  const itemInput = document.getElementById(itemId);

  if (itemInput) {
    itemInput.value = button.dataset.requestItem || "";
  }

  if (!dialog) return;
  if (typeof dialog.showModal === "function") {
    if (!dialog.open) dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

document.addEventListener("click", function (event) {
  const requestButton = event.target.closest("[data-open-request]");
  if (requestButton) {
    event.preventDefault();
    openThemeRequest(requestButton);
    return;
  }

  const closeButton = event.target.closest("[data-close-dialog]");
  if (closeButton) {
    const dialog = closeButton.closest("dialog");
    if (dialog) {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    }
  }
});

document.querySelectorAll("dialog.request-dialog").forEach(function (dialog) {
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) {
      if (typeof dialog.close === "function") dialog.close();
      else dialog.removeAttribute("open");
    }
  });
});

["flower","furniture"].forEach(function (type) {
  const form = document.getElementById(type + "-request-form");
  if (!form) return;
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const status = form.querySelector(".request-status");
    const dictionary = translations[document.documentElement.lang] || translations.ru;
    status.textContent = dictionary.request_prepared;
  });
});
