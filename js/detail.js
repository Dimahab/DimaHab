(async () => {
  await window.siteReady;
  const target = document.getElementById("place-detail");
  if (!target) return;

  const escape = value => String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
  const read = key => {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return Array.isArray(value) ? value : [];
    } catch { return []; }
  };
  const webUrl = value => {
    try {
      const url = new URL(value);
      return ["https:", "http:"].includes(url.protocol) ? url.href : "";
    } catch { return ""; }
  };
  const normalize = value => String(value || "").toLocaleLowerCase("ru").replace(/[«»"'“”]/g, "").trim();
  const priceLabel = price => price === 0 ? "Бесплатно" : Number.isFinite(price) ? "От " + price.toLocaleString("ru") + " ₽" : "Стоимость необходимо уточнить";
  const id = new URLSearchParams(location.search).get("id");
  const place = [...places, ...(window.serverData ? [] : read("citySportCustomPlaces"))].find(item => String(item.id) === id || item.aliases?.some(alias => String(alias) === id));
  if (!place) {
    target.innerHTML = '<a class="back-link" href="places.html">← Все парки</a><section class="not-found"><h1>Парк не найден</h1><a class="button button-dark" href="places.html">Открыть каталог</a></section>';
    return;
  }
  document.title = place.name + " — Город в движение";

  const serviceData = typeof parkServices === "undefined" ? {} : parkServices[place.id] || {};
  const services = serviceData.services || [];
  const activities = {...place.activities};
  if (!place.activities && place.sport) activities[place.sport] = normalize(place.price) === "бесплатно" ? 0 : null;
  const rates = new Map();
  for (const service of services) {
    if (!service.sport || service.matching === false) continue;
    if (!Object.hasOwn(activities, service.sport)) activities[service.sport] = null;
    if (Number.isFinite(service.price)) rates.set(service.sport, Math.min(rates.get(service.sport) ?? Infinity, service.price));
  }
  for (const [sport, price] of rates) activities[sport] = price;
  const sources = [...new Set([...(place.sources || []), ...(serviceData.sources || [])])].map(webUrl).filter(Boolean);
  const free = services.filter(service => service.price === 0);
  const paid = services.filter(service => service.price > 0 || service.paid);
  const unknown = services.filter(service => service.price !== 0 && !(service.price > 0) && !service.paid);
  const checked = services.map(service => service.checkedAt).filter(Boolean).sort().at(-1);

  let nearest = null;
  if (Number.isFinite(place.lat) && Number.isFinite(place.lon)) {
    for (const station of metroStations) {
      const distance = distanceKm(place.lat, place.lon, station.lat, station.lon);
      if (!nearest || distance < nearest.distance) nearest = {...station, distance};
    }
  }
  if (Number.isFinite(place.metroLat) && Number.isFinite(place.metroLon)) {
    nearest = {name:place.metro || "Станция метро", lat:place.metroLat, lon:place.metroLon,
      distance:distanceKm(place.lat,place.lon,place.metroLat,place.metroLon)};
  }
  const arrivalLat = Number.isFinite(place.entranceLat) ? place.entranceLat : place.lat;
  const arrivalLon = Number.isFinite(place.entranceLon) ? place.entranceLon : place.lon;
  const mapPoint = arrivalLon + "," + arrivalLat;
  const mapParams = new URLSearchParams({ll: mapPoint, z: "14", lang: "ru_RU", pt: mapPoint + ",pm2gnm" + (nearest ? "~" + nearest.lon + "," + nearest.lat + ",pm2rdm" : "")});
  const mapUrl = "https://yandex.ru/map-widget/v1/?" + mapParams;
  const yandexUrl = "https://yandex.ru/maps/?" + new URLSearchParams({ll: mapPoint, z: "15", pt: mapPoint});
  const routeUrl = nearest ? "https://yandex.ru/maps/?" + new URLSearchParams({rtext: nearest.lat + "," + nearest.lon + "~" + arrivalLat + "," + arrivalLon, rtt: "pd"}) : "";

  function serviceCard(service) {
    const source = webUrl(service.source);
    return '<article class="service-card"><h3>' + escape(service.name) + '</h3><p class="service-rate">' + escape(service.tariff || priceLabel(service.price)) + '</p>' +
      (service.terms ? '<p>' + escape(service.terms) + '</p>' : '') +
      (service.season ? '<p class="service-season">' + escape(service.season) + '</p>' : '') +
      '<p class="data-note">' + (service.checkedAt ? 'Проверено ' + escape(service.checkedAt) + ' · ' : '') +
      (source ? '<a class="text-link" href="' + escape(source) + '" target="_blank" rel="noopener">Источник ↗</a>' : 'Источник необходимо уточнить') + '</p></article>';
  }
  function serviceSection(title, items) {
    return '<section class="detail-service-group"><h2>' + title + '</h2>' + (items.length ? '<div class="service-list">' + items.map(serviceCard).join("") + '</div>' : '<p class="detail-empty">Подтверждённых сведений пока нет.</p>') + '</section>';
  }

  const hiddenEvents = window.serverData ? [] : read("citySportHiddenEvents");
  const events = [...(typeof parkEvents === "undefined" ? [] : parkEvents).filter(event => !hiddenEvents.includes(event.id)), ...(window.serverData ? [] : read("citySportCustomEvents"))]
    .filter(event => {
      const starts = Date.parse(event.start);
      const ends = Date.parse(event.end);
      const scheduled = Number.isFinite(starts) && (event.end ? ends > starts && ends > Date.now() : starts > Date.now());
      const names = [place.name, ...(place.eventNames || [])].map(normalize);
      const parkMatches = event.parkId != null ? String(event.parkId) === String(place.id) : names.some(name => normalize(event.park) === name || normalize(event.park).includes(name + ",") || normalize(event.park).endsWith("«" + name + "»") || normalize(event.park).endsWith(name));
      return scheduled && parkMatches && webUrl(event.source);
    }).sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
  const date = new Intl.DateTimeFormat("ru-RU", {day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Moscow"});
  const eventsHtml = events.map(event => '<article class="park-event-card"><p class="eyebrow">' + escape(date.format(new Date(event.start))) + ' · МСК</p><h3>' + escape(event.title) + '</h3><p>' + escape(event.description) + '</p><p class="service-rate">' + escape(event.price || "Стоимость необходимо уточнить") + '</p><a class="button button-outline" href="' + escape(webUrl(event.source)) + '" target="_blank" rel="noopener">Афиша и регистрация ↗</a></article>').join("");
  const sportHtml = Object.entries(activities).map(([sport, price]) => '<li><span>' + escape(sport) + '</span><b>' + escape(priceLabel(price)) + '</b></li>').join("");
  const sourceLinks = sources.map(source => '<a class="text-link" href="' + escape(source) + '" target="_blank" rel="noopener">' + escape(new URL(source).hostname.replace(/^www\./, "")) + ' ↗</a>').join("");
  const metadata = [
    ["Площадь", place.area ? place.area+" га" : ""],
    ["Расстояние от метро", place.distanceKm ? place.distanceKm+" км" : ""],
    ["Пешком от метро", place.walkMinutes ? place.walkMinutes+" мин" : ""]
  ].filter(([,value]) => value).map(([label,value]) => '<div><dt>'+escape(label)+'</dt><dd>'+escape(value)+'</dd></div>').join("");
  const gallery = (place.photos || []).map(photo => typeof photo === "string" ? photo : photo.url)
    .filter(url => typeof url === "string" && (url.startsWith("images/") || url.startsWith("uploads/") || url.startsWith("/uploads/") || Boolean(webUrl(url))))
    .map(url => '<a href="'+escape(url)+'" target="_blank" rel="noopener"><img src="'+escape(url)+'" alt="'+escape(place.name)+'" loading="lazy" decoding="async"></a>').join("");
  const sportDetails = (place.sportDetails || []).map(item =>
    '<article class="service-card"><h3>'+escape(item.sport)+'</h3><p>'+escape(item.description || "")+'</p>'+
    (item.count ? '<p>Площадок: '+escape(item.count)+'</p>' : "")+
    '<p>'+escape([item.season,item.terms].filter(Boolean).join(" · "))+'</p></article>').join("");
  const official = webUrl(place.website) ? '<p><a class="text-link" href="'+escape(webUrl(place.website))+'" target="_blank" rel="noopener">Официальный сайт ↗</a></p>' : "";
  const imageSource = place.imageCreditUrl && webUrl(place.imageCreditUrl);
  const imageCredit = place.imageCredit ? '<p class="photo-credit">Фото · ' + (imageSource ? '<a href="' + escape(imageSource) + '" target="_blank" rel="noopener">' + escape(place.imageCredit) + '</a>' : escape(place.imageCredit)) + '</p>' : '';
  const photo = place.imageUrl && /^(?:images\/|uploads\/|\/uploads\/|https?:\/\/)/.test(place.imageUrl) ? '<img class="detail-photo" src="' + escape(place.imageUrl) + '" alt="' + escape(place.name) + '" fetchpriority="high" decoding="async" onerror="this.hidden=true">' : '';

  target.innerHTML = '<a class="back-link" href="places.html">← Все парки</a>' +
    '<section class="park-detail-hero">' + photo + '<div class="park-detail-heading"><p class="eyebrow">' + escape(place.district || "Москва") + '</p><h1>' + escape(place.name) + '</h1><p>' + escape(place.address || "Адрес необходимо уточнить") + '</p>' +
    (nearest ? '<p class="detail-metro">Ⓜ ' + escape(nearest.name) + ' · ' + nearest.distance.toFixed(1) + ' км по прямой</p>' : '') + '</div></section>' + imageCredit +
    '<div class="park-detail-tabs" role="tablist" aria-label="Информация о парке">' +
    [['about', 'О парке'], ['sports', 'Спорт'], ['services', 'Услуги'], ['events', 'Мероприятия']].map(([key, title], index) => '<button id="tab-' + key + '" type="button" role="tab" aria-selected="' + (index === 0) + '" aria-controls="panel-' + key + '" tabindex="' + (index === 0 ? 0 : -1) + '">' + title + '</button>').join("") + '</div>' +
    '<div class="park-detail-layout"><div class="park-detail-panels">' +
    '<section id="panel-about" class="park-tab-panel" role="tabpanel" aria-labelledby="tab-about" tabindex="0"><h2>О парке</h2><p class="detail-body-copy">' + escape(place.description) + '</p><dl class="detail-about-facts"><div><dt>Район</dt><dd>' + escape(place.district || "Не указан") + '</dd></div><div><dt>Режим работы</dt><dd>' + escape(place.hours || "Режим территории и спортивных площадок уточняйте у администрации.") + '</dd></div>'+metadata+'</dl>'+official+(gallery ? '<div class="park-gallery">'+gallery+'</div>' : '')+'<h3>Инфраструктура и дополнительные возможности</h3><p>Подтверждённые удобства указаны в описании парка и условиях каждой услуги.</p>' + ((serviceData.facilities || place.amenities)?.length ? '<div class="amenity-tags">' + (serviceData.facilities || place.amenities).map(amenity => '<span>' + escape(amenity) + '</span>').join("") + '</div>' : '') + '<div class="detail-source-links">' + sourceLinks + '</div>' + (checked ? '<p class="data-note">Сведения об услугах проверены ' + escape(checked) + '.</p>' : '') + '</section>' +
    '<section id="panel-sports" class="park-tab-panel" role="tabpanel" aria-labelledby="tab-sports" tabindex="0" hidden><h2>Спортивные занятия</h2>' + (sportHtml ? '<ul class="activity-list">' + sportHtml + '</ul>' : '<p>Подтверждённых занятий пока нет.</p>') + sportDetails + '<p class="data-note">Тарифы зависят от времени и формата занятия. Условия площадок приведены во вкладке «Услуги».</p></section>' +
    '<section id="panel-services" class="park-tab-panel" role="tabpanel" aria-labelledby="tab-services" tabindex="0" hidden>' + serviceSection('Бесплатные возможности', free) + serviceSection('Платные услуги', paid) + serviceSection('Услуги с уточняемой стоимостью', unknown) + '</section>' +
    '<section id="panel-events" class="park-tab-panel" role="tabpanel" aria-labelledby="tab-events" tabindex="0" hidden><h2>События этого парка</h2>' + (eventsHtml || '<p class="detail-empty">Подтверждённых предстоящих событий этого парка пока нет.</p>') + '</section></div>' +
    '<aside class="park-map-aside"><h2>Как добраться</h2>' + (nearest ? '<p>От станции «' + escape(nearest.name) + '»</p>' : '') +
    (Number.isFinite(place.lat) && Number.isFinite(place.lon) ? '<iframe src="' + escape(mapUrl) + '" title="Яндекс Карты — ' + escape(place.name) + '" loading="lazy" allowfullscreen></iframe><p class="data-note">Зелёная метка — парк, красная — ближайшая станция. Расстояние указано по прямой.</p><a class="button button-dark" href="' + escape(routeUrl || yandexUrl) + '" target="_blank" rel="noopener">' + (routeUrl ? 'Пеший маршрут в Яндекс Картах ↗' : 'Открыть Яндекс Карты ↗') + '</a>' : '<p>Координаты необходимо уточнить.</p>') + '</aside></div>';

  const tabs = [...target.querySelectorAll('[role="tab"]')];
  function activate(tab) {
    for (const item of tabs) {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
      document.getElementById(item.getAttribute("aria-controls")).hidden = !selected;
    }
  }
  for (const tab of tabs) {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", event => {
      const index = tabs.indexOf(tab);
      const positions = {ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1};
      if (!Object.hasOwn(positions, event.key)) return;
      event.preventDefault();
      const next = tabs[positions[event.key]];
      activate(next);
      next.focus();
    });
  }
})();
