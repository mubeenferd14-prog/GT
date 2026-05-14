const TIME_ZONES = [
  { label: "India Standard Time", city: "Kolkata", zone: "Asia/Kolkata" },
  { label: "Coordinated Universal Time", city: "UTC", zone: "UTC" },
  { label: "Eastern Time", city: "New York", zone: "America/New_York" },
  { label: "Pacific Time", city: "Los Angeles", zone: "America/Los_Angeles" },
  { label: "Greenwich Mean Time", city: "London", zone: "Europe/London" },
  { label: "Central European Time", city: "Paris", zone: "Europe/Paris" },
  { label: "Gulf Standard Time", city: "Dubai", zone: "Asia/Dubai" },
  { label: "Singapore Time", city: "Singapore", zone: "Asia/Singapore" },
  { label: "Japan Standard Time", city: "Tokyo", zone: "Asia/Tokyo" },
  { label: "Australian Eastern Time", city: "Sydney", zone: "Australia/Sydney" },
  { label: "Eastern Time", city: "Toronto", zone: "America/Toronto" },
  { label: "Brasília Time", city: "São Paulo", zone: "America/Sao_Paulo" },
];

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  year: "numeric",
  month: "short",
  day: "numeric",
});

const localTimeElement = document.querySelector("[data-local-time]");
const localDateElement = document.querySelector("[data-local-date]");
const timezoneGrid = document.querySelector("[data-timezone-grid]");

function formatTimeInZone(date, timeZone) {
  return new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone,
  }).format(date);
}

function formatDateInZone(date, timeZone) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone,
  }).format(date);
}

function createTimezoneCard(timezone) {
  const article = document.createElement("article");
  article.className = "timezone-card";

  const title = document.createElement("h3");
  title.className = "timezone-name";
  title.textContent = timezone.label;

  const city = document.createElement("p");
  city.className = "timezone-city";
  city.textContent = `${timezone.city} • ${timezone.zone}`;

  const time = document.createElement("p");
  time.className = "timezone-time";
  time.dataset.timezoneTime = timezone.zone;
  time.textContent = "--:--:--";

  const date = document.createElement("p");
  date.className = "timezone-date";
  date.dataset.timezoneDate = timezone.zone;
  date.textContent = "Loading date...";

  article.append(title, city, time, date);
  return article;
}

function renderTimezoneCards() {
  const fragment = document.createDocumentFragment();

  TIME_ZONES.forEach((timezone) => {
    fragment.appendChild(createTimezoneCard(timezone));
  });

  timezoneGrid.appendChild(fragment);
}

function updateClocks() {
  const now = new Date();

  localTimeElement.textContent = timeFormatter.format(now);
  localDateElement.textContent = dateFormatter.format(now);

  TIME_ZONES.forEach(({ zone }) => {
    const timeElement = document.querySelector(`[data-timezone-time="${zone}"]`);
    const dateElement = document.querySelector(`[data-timezone-date="${zone}"]`);

    timeElement.textContent = formatTimeInZone(now, zone);
    dateElement.textContent = formatDateInZone(now, zone);
  });
}

renderTimezoneCards();
updateClocks();
setInterval(updateClocks, 1000);

if (typeof module !== "undefined") {
  module.exports = { TIME_ZONES, formatTimeInZone, formatDateInZone };
}
