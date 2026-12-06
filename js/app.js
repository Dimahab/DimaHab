(async function () {
  await window.siteReady;
  const $ = (id) => document.getElementById(id);
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; } };
  const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } };
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[ch]));
  let customPlaces = window.serverData ? [] : read("citySportCustomPlaces", []);
  let extraSports = window.serverData ? [] : read("citySportSports", []);
  let extraDistricts = read("citySportDistricts", []);
  const norm = value => String(value||"").trim().toLocaleLowerCase("ru");
  const stationNames = [...new Set(metroStations.map(s => s.name))].sort((a,b)=>a.localeCompare(b,"ru"));
  function localActivities(p) {
    if (p.activities) return p.activities;
    const price = norm(p.price);
    const match = price.match(/^(\d+(?:[.,]\d+)?)\s*(?:₽|руб\.?)?$/);
    const amount = price === "бесплатно" ? 0 : match ? Number(match[1].replace(",", ".")) : null;
    return p.sport ? {[p.sport]: amount} : {};
  }
  function allPlaces() {
    return [...places,...customPlaces].map(original => {
      const review = original.sources ? original : null;
      const p = {...original};
      p.activities = {...localActivities(p)};
      p.services = parkServices[p.id]?.services || [];
      p.sources = [...new Set([...(p.sources || []), ...(parkServices[p.id]?.sources || [])])];
      const rates = new Map();
      for (const service of p.services) {
        if (!service.sport || service.matching === false) continue;
        if (!Object.hasOwn(p.activities, service.sport)) p.activities[service.sport] = null;
        if (!Number.isFinite(service.price)) continue;
        rates.set(service.sport, Math.min(rates.get(service.sport) ?? Infinity, service.price));
      }
      for (const [sport, price] of rates) p.activities[sport] = price;
      p.sport = Object.keys(p.activities).join(", ") || "Спорт не подтверждён";
      if (!review && p.amenities?.length) p.description += " Удобства: " + p.amenities.join(", ") + ".";
      if (review) {
        p.price = Object.entries(p.activities).map(([sport,price]) => sport+" — "+formatCost(price)).join("; ");
        p.hours = review.hours || "Расписание уточняйте у площадки";
        p.amenities = [];
      }
      if (!p.metro && Number.isFinite(p.lat) && Number.isFinite(p.lon)) {
        let best = Infinity;
        for (const station of metroStations) {
          const km = distanceKm(p.lat,p.lon,station.lat,station.lon);
          if (km < best) {best = km; p.metro = station.name;}
        }
      }
      return p;
    });
  }
  const formatCost = price => price === null ? "Стоимость необходимо уточнить" : price === 0 ? "бесплатно" : price.toLocaleString("ru")+" ₽";
  const art = {court:"◉",field:"▰",workout:"╱",tennis:"⌁",running:"↗",cycling:"⌁",volleyball:"◉"};
  const sports = () => [...new Set([...allPlaces().flatMap(p => Object.keys(p.activities)), ...extraSports])].sort((a,b) => a.localeCompare(b,"ru"));
  const filterSports = () => [...new Set([...mainSports, ...extraSports])];
  const districts = () => [...new Set([...allPlaces().map(p => p.district), ...extraDistricts])].sort((a,b) => a.localeCompare(b,"ru"));
  const imageStyle = p => p.imageUrl ? ` style="background-image:linear-gradient(0deg,#0c261c70,#0c261c08),url('${esc(p.imageUrl)}');background-size:cover;background-position:center;color:white"` : "";
  function card(p, i, distance, status, price, sport) {
    const url = "place.html?id=" + encodeURIComponent(p.id);
    const sports = Object.keys(p.activities);
    const selected = sport ? sports.filter(activity => matchesSport(activity, sport)) : sports.slice(0, 4);
    const photo = p.imageUrl ? '<img class="card-photo" src="'+esc(p.imageUrl)+'" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.hidden=true">' : "";
    const summary = p.description.match(/^.*?[.!?](?=\s+[А-ЯЁ]|$)/)?.[0] || p.description;
    const prices = [...Object.values(p.activities), ...p.services.map(service => service.price)];
    const cost = [];
    if (prices.includes(0)) cost.push("Есть бесплатные занятия");
    if (prices.some(value => value > 0) || p.services.some(service => service.paid)) cost.push("Есть платные услуги");
    if (cost.length && prices.includes(null)) cost.push("Часть цен нужно уточнить");
    const tags = selected.map(activity => '<span class="sport-tag">'+esc(activity)+'</span>').join("");
    const metro = p.metro ? "Метро «"+p.metro+"»" : "Ближайшая станция не указана";
    const km = distance == null ? "" : " · "+distance.toFixed(1)+" км от выбранной станции";
    const match = status ? '<p class="match-status">'+esc(status)+'</p>' : "";
    const pricedService = sport && price !== null
      ? p.services.find(service => service.price === price && service.matching !== false && matchesSport(service.sport, sport))
      : null;
    const rate = sport ? '<br>'+esc(pricedService?.tariff || (price > 0 ? "От " : "")+formatCost(price)) : "";
    return '<article class="place-card feed-card"><a class="card-art" href="'+url+'" aria-label="'+esc("Подробнее: "+p.name)+'">'+photo+
      '<span class="art-label">'+esc(p.type || "Парк")+'</span></a><div class="card-content"><h2><a href="'+url+'">'+esc(p.name)+'</a></h2>'+
      '<p class="feed-location">'+esc(metro+km)+'</p><p class="card-description">'+esc(summary)+'</p><div class="card-meta">'+(tags || "Спортивные занятия не подтверждены")+
      '</div><p class="feed-price">'+(cost.join(" · ") || "Стоимость необходимо уточнить")+rate+'</p>'+match+
      '<a class="button button-dark feed-link" href="'+url+'">Подробнее <span aria-hidden="true">↗</span></a></div></article>';
  }
  function parkRow(p, distance) {
    return `<article class="park-row"><div class="park-thumb art-${esc(p.image || "court")}"${imageStyle(p)}><span>${art[p.image] || "↗"}</span></div><div class="park-row-main"><div class="park-row-tags"><span class="sport-tag">${esc(p.sport)}</span><span>${esc(p.district)}</span></div><h3><a href="place.html?id=${encodeURIComponent(p.id)}">${esc(p.name)}</a></h3><p>Метро ${esc(p.metro || "—")} <i>·</i> ${distance==null?"":`${distance.toFixed(1)} км ·`} ${esc(p.price || p.budget || "Бесплатно")}</p><div class="amenity-tags">${(p.amenities || []).slice(0,3).map(a=>`<span>${esc(a)}</span>`).join("")}</div></div><a class="park-row-arrow" href="place.html?id=${encodeURIComponent(p.id)}" aria-label="Подробнее">↗</a></article>`;
  }
  function fillSelect(select, values, first) {
    if (!select) return;
    const selected = select.value;
    select.innerHTML = `<option value="">${esc(first)}</option>` + values.map(v=>`<option value="${esc(v)}">${esc(v)}</option>`).join("");
    if (values.includes(selected)) select.value = selected;
  }
  let refreshHome = () => {};
  let refreshParkFeed = () => {};
  function initHome() {
    const button=$("home-search"); if(!button)return;
    const metro=$("home-metro"),sport=$("home-sport"),budget=$("home-budget"),status=$("home-filter-status");
    function updateOptions(){
      fillSelect(metro,stationNames,"Любое метро");
      fillSelect(sport,filterSports(),"Любой спорт");

      const dlSport=$("sport-options"),dlDistrict=$("district-options");
      if(dlSport)dlSport.innerHTML=sports().map(s=>`<option value="${esc(s)}"></option>`).join("");
      if(dlDistrict)dlDistrict.innerHTML=districts().map(s=>`<option value="${esc(s)}"></option>`).join("");
    }
    function hasCriteria(){return Boolean(metro.value||sport.value||budget.value);}
    function render(){
      button.disabled=!hasCriteria() || !budget.validity.valid;
      status.textContent=hasCriteria()?"Параметры выбраны — можно смотреть результаты":"Выбери хотя бы один параметр";
    }
    refreshHome=()=>{updateOptions();render();};
    [metro,sport,budget].forEach(el=>el.addEventListener(el===budget?"input":"change",render));
    $("home-reset").addEventListener("click",()=>{[metro,sport,budget].forEach(el=>el.value="");render();});
    button.addEventListener("click",()=>{if(!hasCriteria())return;const params=new URLSearchParams({mode:"choose"});if(metro.value)params.set("metro",metro.value);if(sport.value)params.set("sport",sport.value);if(budget.value)params.set("budget",budget.value);location.href=`choose.html?${params.toString()}`;});
    refreshHome();
  }
  function initParkFeed(){
    const target=$("home-park-feed");if(!target)return;
    const panel=document.querySelector(".parks-column");
    if(panel)panel.addEventListener("click",event=>{if(event.target.closest("button,input,select,textarea"))return;event.preventDefault();location.href="places.html";});
    const featuredIds=[40,27,28,30,7,44];
    refreshParkFeed=()=>{
      const all=allPlaces(),featured=featuredIds.map(id=>all.find(p=>String(p.id)===String(id))).filter(Boolean);
      const custom=all.filter(p=>String(p.id).startsWith("local-")).reverse();
      const feed=[...custom,...featured].slice(0,6);
      target.innerHTML=feed.map(p=>parkRow(p,null)).join("");
    };
    refreshParkFeed();
  }
  function initCatalog() {
    const target=$("catalog-places");if(!target)return;
    const sport=$("sport-filter"), metro=$("metro-filter"), budget=$("budget-filter");
    const dataset=allPlaces();
    const params = new URLSearchParams(location.search);
    const isMatch = location.pathname.endsWith("choose.html");
    if (!isMatch) {
      const sorted = dataset.sort((a,b) => a.name.localeCompare(b.name,"ru"));
      target.innerHTML = sorted.map((place,i) => card(place,i)).join("");
      $("results-count").textContent = "Мест в каталоге: " + sorted.length;
      $("results-sort-note").textContent = "";
      revealCards(target.children);
      return;
    }
    
    
    
    document.title = "Подбор парка — Город в движение";
    fillSelect(sport,filterSports(),"Любой спорт");
    $("metro-suggestions").innerHTML=stationNames.map(name=>`<option value="${esc(name)}"></option>`).join("");
    const stationKey = value => norm(value).replace(/ё/g,"е").replace(/\s+/g," ");
    function validateMetro() {
      const entered=stationKey(metro.value);
      const station=stationNames.find(name=>stationKey(name)===entered);
      metro.setCustomValidity(entered && !station ? "Выбери станцию из подсказок или введи её полное название." : "");
      if(station)metro.value=station;
      return metro.validity.valid;
    }
    metro.addEventListener("input",()=>metro.setCustomValidity(""));
    metro.addEventListener("change",validateMetro);
    const requestedSport = params.get("sport");
    const sportGroup = filterSports().find(group => matchesSport(requestedSport, group));
    sport.value = sportGroup || "";
    metro.value=params.get("metro") || "";
    budget.value=params.get("budget") || "";
    function render() {
      if (!validateMetro()) {metro.reportValidity();return;}
      if (!budget.validity.valid) {budget.reportValidity();target.replaceChildren();$("results-count").textContent="Введите сумму от 0 ₽";$("empty-state").hidden=true;return;}
      const stations=metroStations.filter(s=>s.name===metro.value);
      const rows=rankParks(dataset,sport.value,stations,budget.value===""?null:budget.valueAsNumber);
      target.innerHTML=rows.map((r,i)=>card(r.place,i,r.distance,r.status,r.price,sport.value)).join("");
      revealCards(target.children);
      $("results-count").textContent="Найдено мест: "+rows.length;
      $("results-sort-note").textContent=metro.value?"По расстоянию от станции «"+metro.value+"»":"";
      $("empty-state").hidden=rows.length>0;
    }
    $("choose-form").addEventListener("submit",event=>{event.preventDefault();render();});
    const rail = $("catalog-places");
    $("results-prev").onclick = () => rail.scrollBy({left:-rail.clientWidth*.85,behavior:"smooth"});
    $("results-next").onclick = () => rail.scrollBy({left:rail.clientWidth*.85,behavior:"smooth"});
    $("clear-filters").onclick=()=>{sport.value=metro.value=budget.value="";metro.setCustomValidity("");render();};
    render();
  }
  function initAdmin(){const dialog=$("admin-dialog");if(!dialog)return;
    $("sport-options").innerHTML=sports().map(s=>`<option value="${esc(s)}"></option>`).join("");
    $("district-options").innerHTML=districts().map(s=>`<option value="${esc(s)}"></option>`).join("");const metroList=$("metro-options");if(metroList)metroList.innerHTML=stationNames.map(name=>`<option value="${esc(name)}"></option>`).join("");$("admin-open").addEventListener("click",()=>dialog.showModal());$("admin-close").addEventListener("click",()=>dialog.close());
    $("admin-form").addEventListener("submit",e=>{e.preventDefault();const form=e.currentTarget;const d=Object.fromEntries(new FormData(form).entries());const newPlace={id:`local-${Date.now()}`,name:d.name.trim(),sport:d.sport.trim(),district:d.district.trim(),metro:d.metro.trim(),lat:Number(d.lat),lon:Number(d.lon),address:d.address.trim(),description:d.description.trim(),price:d.price.trim(),budget:d.budget,hours:d.hours.trim(),image:"court",imageUrl:d.imageUrl.trim(),imageCredit:"Добавлено администратором",type:"Парк",amenities:d.amenities.split(",").map(x=>x.trim()).filter(Boolean)};customPlaces.push(newPlace);const saved=save("citySportCustomPlaces",customPlaces);form.reset();form.elements.price.value="Бесплатно";form.elements.hours.value="Ежедневно, 06:00–23:00";$("admin-status").textContent=saved?"Парк сохранён в этом браузере.":"Браузер не разрешил сохранение.";refreshHome();refreshParkFeed();});
    $("add-sport").addEventListener("click",()=>{const input=$("new-sport"),v=input.value.trim();if(!v)return;if(!extraSports.some(x=>x.toLocaleLowerCase("ru")===v.toLocaleLowerCase("ru")))extraSports.push(v);save("citySportSports",extraSports);input.value="";$("admin-status").textContent="Вид спорта добавлен.";refreshHome();});
    $("add-district").addEventListener("click",()=>{const input=$("new-district"),v=input.value.trim();if(!v)return;if(!extraDistricts.some(x=>x.toLocaleLowerCase("ru")===v.toLocaleLowerCase("ru")))extraDistricts.push(v);save("citySportDistricts",extraDistricts);input.value="";$("admin-status").textContent="Район добавлен.";});
  }
  const selector = $("park-selector");
  if (selector) {
    const openSelector = () => { selector.open = true; };
    document.querySelectorAll('a[href="#park-selector"]').forEach(link => {
      link.addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const show = () => {
          openSelector();
          selector.querySelector("summary").focus({preventScroll:true});
          selector.scrollIntoView({block:"start", behavior: reduced ? "instant" : "smooth"});
        };
        if (!reduced && link.id === "hero-choose" && link.animate)
          link.animate([{transform:"scale(1)"}, {transform:"scale(.96)"}, {transform:"scale(1)"}], {duration:180}).finished.then(show, show);
        else show();
      });
    });
    if (location.hash === "#park-selector") openSelector();
  }
  initHome();initParkFeed();initCatalog();initAdmin();
})();
