const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");

test("New Year banner appears at noon in Nigeria and hides after January", () => {
  const start = Date.parse("2027-01-01T12:00:00+01:00");
  const end = Date.parse("2027-02-01T00:00:00+01:00");
  let now = start - 1000;
  const timers = [];
  const banner = { hidden: true };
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
    querySelectorAll() {
      return [banner];
    }
  };
  const source = fs.readFileSync(path.join(__dirname, "..", "seasonal-banner.js"), "utf8");

  vm.runInNewContext(source, { Date: TestDate, document, window });
  assert.equal(banner.hidden, true);
  assert.equal(timers[0].delay, 1000);

  now = start;
  timers.shift().callback();
  assert.equal(banner.hidden, false);

  now = end - 1;
  timers.shift().callback();
  assert.equal(banner.hidden, false);

  now = end;
  timers.shift().callback();
  assert.equal(banner.hidden, true);
  assert.equal(timers.length, 0);
});
