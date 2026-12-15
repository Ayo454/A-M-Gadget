const christmasBanners = document.querySelectorAll("[data-christmas-banner]");
const newYearBanners = document.querySelectorAll("[data-new-year-banner]");
const christmasStart = Date.parse("2026-12-15T00:00:00+01:00");
const newYearStart = Date.parse("2027-01-01T12:00:00+01:00");
const newYearEnd = Date.parse("2027-02-01T00:00:00+01:00");
let newYearTimer = null;

function updateNewYearBanners() {
  window.clearTimeout(newYearTimer);
  const now = Date.now();
  const showChristmas = now >= christmasStart && now < newYearStart;
  const showNewYear = now >= newYearStart && now < newYearEnd;
  christmasBanners.forEach(banner => {
    banner.hidden = !showChristmas;
  });
  newYearBanners.forEach(banner => {
    banner.hidden = !showNewYear;
  });

  const nextChange = now < christmasStart ? christmasStart
    : now < newYearStart ? newYearStart
      : now < newYearEnd ? newYearEnd
        : null;
  newYearTimer = nextChange
    ? window.setTimeout(updateNewYearBanners, Math.min(nextChange - now, 2147483647))
    : null;
}

document.addEventListener("visibilitychange", updateNewYearBanners);
window.addEventListener("focus", updateNewYearBanners);
updateNewYearBanners();
