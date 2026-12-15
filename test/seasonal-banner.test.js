const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

test("Christmas banner switches to New Year at noon in Nigeria and hides after January", () => {
  const christmasStart = Date.parse("2026-12-15T00:00:00+01:00");
  const newYearStart = Date.parse("2027-01-01T12:00:00+01:00");
  const newYearEnd = Date.parse("2027-02-01T00:00:00+01:00");
  let now = christmasStart - 1000;
  const timers = [];
  const christmasBanner = { hidden: true };
  const newYearBanner = { hidden: true };
  let nextTimerId = 0;
  class TestDate extends Date {
    static now() {
      return now;
    }
  }
  const window = {
    addEventListener() {},
    setTimeout(callback, delay) {
      const timer = { id: ++nextTimerId, callback, delay };
      timers.push(timer);
      return timer.id;
    },
    clearTimeout(id) {
      const index = timers.findIndex(timer => timer.id === id);
      if (index >= 0) timers.splice(index, 1);
    }
  };
  const document = {
    addEventListener() {},
    querySelectorAll(selector) {
      return selector === "[data-christmas-banner]" ? [christmasBanner] : [newYearBanner];
    }
  };
  const source = fs.readFileSync(path.join(__dirname, "..", "seasonal-banner.js"), "utf8");

  vm.runInNewContext(source, { Date: TestDate, document, window });
  assert.equal(christmasBanner.hidden, true);
  assert.equal(newYearBanner.hidden, true);
  assert.equal(timers[0].delay, 1000);

  now = christmasStart;
  timers.shift().callback();
  assert.equal(christmasBanner.hidden, false);
  assert.equal(newYearBanner.hidden, true);

  now = newYearStart - 1;
  timers.shift().callback();
  assert.equal(christmasBanner.hidden, false);
  assert.equal(newYearBanner.hidden, true);

  now = newYearStart;
  timers.shift().callback();
  assert.equal(christmasBanner.hidden, true);
  assert.equal(newYearBanner.hidden, false);

  now = newYearEnd - 1;
  timers.shift().callback();
  assert.equal(christmasBanner.hidden, true);
  assert.equal(newYearBanner.hidden, false);

  now = newYearEnd;
  timers.shift().callback();
  assert.equal(christmasBanner.hidden, true);
  assert.equal(newYearBanner.hidden, true);
  assert.equal(timers.length, 0);
});
