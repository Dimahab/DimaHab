(async () => {
  await window.siteReady;
  const $ = id => document.getElementById(id);
  const escape = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[c]);
  function validUrl(value) {
    try { return ["http:", "https:"].includes(new URL(value).protocol); }
    catch { return false; }
  }
  const key = "citySportCustomEvents";
  const hiddenKey = "citySportHiddenEvents";
  function read(key) {
    try { const data = JSON.parse(localStorage.getItem(key)); return Array.isArray(data) ? data : []; }
    catch { return []; }
  }
  let custom = window.serverData ? [] : read(key);
  let hidden = window.serverData ? [] : read(hiddenKey);
  const date = new Intl.DateTimeFormat("ru-RU", {day:"numeric", month:"long", year:"numeric", hour:"2-digit", minute:"2-digit", timeZone:"Europe/Moscow"});
  const planned = () => [...parkEvents.filter(event => !hidden.includes(event.id)), ...custom]
    .filter(event => validUrl(event.source) && (validUrl(event.image) || /^(?:images|uploads)\//.test(event.image || "") || (event.image || "").startsWith("/uploads/")) && (event.end ? Date.parse(event.start) < Date.parse(event.end) && Date.parse(event.end) > Date.now() : Date.parse(event.start) > Date.now()))
    .sort((a,b) => Date.parse(a.start) - Date.parse(b.start));
  function eventDetails(event) {
    const registration = validUrl(event.registrationUrl) && event.registrationRequired
      ? '<p><a class="text-link" href="'+escape(event.registrationUrl)+'">Регистрация ↗</a></p>' : "";
    const photos = (event.photos || []).map(photo => typeof photo === "string" ? photo : photo.url)
      .filter(url => typeof url === "string" && (url.startsWith("uploads/") || url.startsWith("/uploads/") || url.startsWith("images/") || validUrl(url)))
      .map(url => '<a href="'+escape(url)+'" target="_blank" rel="noopener"><img src="'+escape(url)+'" alt="" loading="lazy"></a>').join("");
    return '<p>'+escape(event.description)+'</p>'+
      (event.conditions ? '<p>'+escape(event.conditions)+'</p>' : "")+
      (event.organizer ? '<p>Организатор: '+escape(event.organizer)+'</p>' : "")+registration+
      (photos ? '<div class="park-gallery">'+photos+'</div>' : "");
  }
  function render() {
    const events = planned();
    const first = events[0];
    const nearest = $("home-nearest-event");
    if (nearest) nearest.innerHTML = first
      ? '<span class="nearest-event-label">'+(Date.parse(first.start) <= Date.now() ? "Уже идёт" : "Ближайшее событие")+'</span><b>'+escape(first.title)+'</b><span>'+escape(date.format(new Date(first.start)))+' · МСК</span>'
      : "Подтверждённых событий пока нет";
    const count = $("home-event-count");
    if (count) count.textContent = events.length ? String(events.length) : "";
    const preview = $("home-event-feature");
    if (preview) preview.textContent = first ? first.description : "Проверь афишу позже.";
    const list = $("events-list");
    if (list) {
      list.innerHTML = events.map(event => '<article class="event-full-card feed-card"><div class="event-full-art"><img class="card-photo" src="'+escape(event.image)+
        '" alt="" loading="lazy" decoding="async" onerror="this.hidden=true"><span class="art-label">'+escape(event.imageNote || "Фото события")+
        '</span></div><div class="event-full-copy"><p class="eyebrow">'+escape(event.sport)+'</p><h2>'+escape(event.title)+
        '</h2><dl><div><dt>Место</dt><dd>'+escape([event.park,event.location].filter(Boolean).join(" · "))+'</dd></div><div><dt>Дата и время · МСК</dt><dd>'+
        escape(event.end ? date.formatRange(new Date(event.start),new Date(event.end)) : date.format(new Date(event.start)))+'</dd></div><div><dt>Участие</dt><dd>'+escape(event.price)+
        '</dd></div></dl><details class="event-more"><summary>Подробнее <span>→</span></summary>'+eventDetails(event)+'<a class="button button-dark feed-link" href="'+escape(event.source)+'">Афиша и регистрация ↗</a></details></div></article>').join("") ||
        '<p class="empty-state">Подтверждённых предстоящих мероприятий пока нет.</p>';
      revealCards(list.children);
    }
  }
  const dialog = $("event-admin-dialog");
  if (dialog) {
    const status = $("event-admin-status");
    const list = $("event-manage-list");
    function save(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; }
      catch { status.textContent = "Браузер не разрешил сохранить изменения."; return false; }
    }
    function manage() {
      list.replaceChildren();
      for (const event of planned()) {
        const row = document.createElement("div");
        row.className = "event-admin-item";
        const title = document.createElement("span");
        title.textContent = event.title;
        const remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "Убрать";
        remove.onclick = () => {
          if (parkEvents.includes(event)) {
            const next = [...hidden, event.id];
            if (!save(hiddenKey, next)) return;
            hidden = next;
          } else {
            const next = custom.filter(item => item !== event);
            if (!save(key, next)) return;
            custom = next;
          }
          status.textContent = "Событие убрано.";
          manage();
          render();
        };
        row.append(title, remove);
        list.append(row);
      }
    }
    $("event-admin-open").onclick = () => { manage(); dialog.showModal(); };
    $("event-admin-close").onclick = () => dialog.close();
    $("event-admin-form").onsubmit = event => {
      event.preventDefault();
      const form = event.currentTarget;
      const data = Object.fromEntries(new FormData(form));
      data.start += ":00+03:00";
      data.end += ":00+03:00";
      if (!validUrl(data.source) || !validUrl(data.image) || !(Date.parse(data.start) < Date.parse(data.end)) || Date.parse(data.end) <= Date.now()) {
        status.textContent = "Укажи будущую дату окончания после начала и ссылки на сайт и фото.";
        return;
      }
      const next = [...custom, {...data, id:"event-"+Date.now()}];
      if (!save(key, next)) return;
      custom = next;
      form.reset();
      status.textContent = "Событие сохранено в этом браузере.";
      manage();
      render();
    };
  }
  render();
})();
