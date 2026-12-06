const mainSports = [
  "Бег", "Велоспорт", "Футбол", "Баскетбол", "Волейбол", "Воркаут",
  "Теннис", "Настольный теннис", "Бадминтон", "Скейтбординг",
  "Катание на коньках", "Беговые лыжи"
];
const sportVariants = {
  "Футбол": ["Мини-футбол", "Панна-футбол"],
  "Волейбол": ["Пляжный волейбол"]
};

function matchesSport(activity, sport) {
  return activity === sport || sportVariants[sport]?.includes(activity);
}

function distanceKm(aLat, aLon, bLat, bLon) {
  const rad = Math.PI / 180;
  const h = Math.sin((bLat-aLat)*rad/2)**2
    + Math.cos(aLat*rad)*Math.cos(bLat*rad)*Math.sin((bLon-aLon)*rad/2)**2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

function rankParks(parks, sport, stations, budget) {
  const rows = [];
  for (const place of parks) {
    const offers = Object.entries(place.activities);
    const candidates = sport ? offers.filter(([activity]) => matchesSport(activity, sport)) : offers;
    if (sport && !candidates.length) continue;
    const prices = candidates.map(entry => entry[1]).filter(Number.isFinite);
    const price = prices.length ? Math.min(...prices) : null;
    const distance = stations.length && Number.isFinite(place.lat) && Number.isFinite(place.lon)
      ? Math.min(...stations.map(s => distanceKm(s.lat,s.lon,place.lat,place.lon))) : null;
    const costRank = budget === null ? 0 : price === null ? 2 : Number(price > budget);
    rows.push({place, price, distance, costRank});
  }
  rows.sort((a,b) => (a.distance ?? Infinity) - (b.distance ?? Infinity)
    || a.costRank-b.costRank
    || (budget === null ? 0 : (a.price ?? Infinity)-(b.price ?? Infinity))
    || a.place.name.localeCompare(b.place.name,'ru'));
  for (const row of rows) {
    const reasons = [];
    if (stations.length && row.distance === null) reasons.push('Расстояние неизвестно');
    else if (stations.length && row.distance > rows[0].distance) reasons.push('Дальше ближайшего варианта');
    if (row.costRank === 1) reasons.push('Выше бюджета');
    if (row.costRank === 2) reasons.push('Стоимость не подтверждена');
    row.status = reasons.join(' · ') || (sport || stations.length || budget !== null ? 'Подходит по всем выбранным параметрам' : '');
  }
  return rows;
}

