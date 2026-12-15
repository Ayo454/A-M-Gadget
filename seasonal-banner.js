const newYearBanners = document.querySelectorAll("[data-new-year-banner]");
const newYearStart = Date.parse("2027-01-01T12:00:00+01:00");
const newYearEnd = Date.parse("2027-02-01T00:00:00+01:00");
let newYearTimer = null;

function updateNewYearBanners() {
  window.clearTimeout(newYearTimer);
  const now = Date.now();
  const visible = now >= newYearStart && now < newYearEnd;
  newYearBanners.forEach(banner => {
    banner.hidden = !visible;
  });

  const nextChange = now < newYearStart ? newYearStart : now < newYearEnd ? newYearEnd : null;
  newYearTimer = nextChange
    ? window.setTimeout(updateNewYearBanners, Math.min(nextChange - now, 2147483647))
    : null;
}

document.addEventListener("visibilitychange", updateNewYearBanners);
window.addEventListener("focus", updateNewYearBanners);
updateNewYearBanners();
