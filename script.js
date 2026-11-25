const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
const currentYear = document.querySelector("#current-year");
const themeToggle = document.querySelector("#theme-toggle");
const clockTime = document.querySelector("#clock-time");
const clockHands = {
  hour: document.querySelector(".clock-hour"),
  minute: document.querySelector(".clock-minute"),
  second: document.querySelector(".clock-second"),
};

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menú" : "Cerrar menú");
    mainNav.classList.toggle("is-open", !isExpanded);
  });

  mainNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
      mainNav.classList.remove("is-open");
    }
  });
}

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if (themeToggle) {
  const themeIcon = themeToggle.querySelector(".theme-icon");
  const themeLabel = themeToggle.querySelector(".theme-label");

  themeToggle.addEventListener("click", () => {
    const isDark = document.body.dataset.theme === "dark";
    const nextTheme = isDark ? "light" : "dark";
    document.body.dataset.theme = nextTheme;
    themeToggle.setAttribute("aria-pressed", String(nextTheme === "dark"));
    themeToggle.setAttribute(
      "aria-label",
      nextTheme === "dark" ? "Cambiar al tema claro" : "Cambiar al tema oscuro",
    );

    if (themeIcon && themeLabel) {
      themeIcon.textContent = nextTheme === "dark" ? "☀" : "☾";
      themeLabel.textContent = nextTheme === "dark" ? "Claro" : "Oscuro";
    }
  });
}

if (clockTime && clockHands.hour && clockHands.minute && clockHands.second) {
  const updateClock = () => {
    const now = new Date();
    const hours = now.getHours() % 12;
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    clockHands.hour.style.setProperty("--rotation", `${(hours + minutes / 60) * 30}deg`);
    clockHands.minute.style.setProperty("--rotation", `${(minutes + seconds / 60) * 6}deg`);
    clockHands.second.style.setProperty("--rotation", `${seconds * 6}deg`);
    clockTime.dateTime = `${String(now.getHours()).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    clockTime.textContent = `Hora local: ${now.toLocaleTimeString("es-ES")}`;
  };

  updateClock();
  window.setInterval(updateClock, 1000);
}
