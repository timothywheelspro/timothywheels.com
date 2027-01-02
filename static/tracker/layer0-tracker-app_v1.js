/* Layer 0 Budget Tracker, on-screen version 1 (Jan 2027).
   Same math as Layer0_Budget_Tracker_v2_2027-01-02.xlsx.
   Everything stays in this browser (localStorage). Nothing is sent anywhere. */
(function (root) {
  "use strict";

  var WEEKS_PER_MONTH = 4.33;
  var STORE_KEY = "layer0-tracker-v1";

  var COSTS = [
    { id: "rent", label: "Rent / mortgage", must: true },
    { id: "utilities", label: "Utilities (power, water, gas)", must: true },
    { id: "food", label: "Food / groceries", must: true },
    { id: "insurance", label: "Insurance (health, renters, car)", must: true },
    { id: "transport", label: "Transportation (bus, gas, rides)", must: true },
    { id: "medical", label: "Medical costs / prescriptions", must: true },
    { id: "phone", label: "Phone / internet", must: true },
    { id: "debt", label: "Minimum debt payments", must: true },
    { id: "subs", label: "Subscriptions and memberships", must: false },
    { id: "other", label: "Everything else", must: false }
  ];

  var BUCKETS = [
    { id: "learn", label: "Learning and skills", cyw: "VLAN 10", pct: 15 },
    { id: "network", label: "Network", cyw: "VLAN 20", pct: 20 },
    { id: "tools", label: "Tools and portfolio", cyw: "VLAN 30", pct: 10 },
    { id: "emergency", label: "Emergency fund", cyw: "VLAN 40", pct: 25 },
    { id: "bet", label: "Your biggest skill bet", cyw: "VLAN 50, Variable A", pct: 30 }
  ];

  function num(v) {
    var n = typeof v === "number" ? v : parseFloat(String(v == null ? "" : v).replace(/[$,\s]/g, ""));
    return isFinite(n) && n > 0 ? n : 0;
  }

  function defaultState() {
    var s = { hourly: "", hours: "", taxPct: 15, takeHome: "", benefits: "", side: "", savings: "", backup: "", costs: {}, buckets: {} };
    COSTS.forEach(function (c) { s.costs[c.id] = { amount: "", must: c.must }; });
    BUCKETS.forEach(function (b) { s.buckets[b.id] = b.pct; });
    return s;
  }

  // Pure calculation, tested in tools and by hand against the spreadsheet.
  function compute(s) {
    var tax = Math.min(Math.max(num(s.taxPct), 0), 60) / 100;
    var estimate = num(s.hourly) * num(s.hours) * WEEKS_PER_MONTH * (1 - tax);
    var takeHomeBlank = String(s.takeHome == null ? "" : s.takeHome).trim() === "";
    var job = takeHomeBlank ? estimate : num(s.takeHome);
    var income = job + num(s.benefits) + num(s.side);

    var total = 0, floor = 0;
    COSTS.forEach(function (c) {
      var row = (s.costs && s.costs[c.id]) || {};
      var a = num(row.amount);
      total += a;
      if (row.must) floor += a;
    });

    var surplus = income - total;
    var aboveFloor = income - floor;
    var savings = num(s.savings);
    var runway = floor > 0 ? savings / floor : null;
    var backup = num(s.backup);
    var backupShare = floor > 0 ? backup / floor : null;

    var status;
    if (income === 0 && total === 0) status = "EMPTY";
    else if (income < floor) status = "GAP";
    else if (surplus < 0) status = "TIGHT";
    else status = "STABLE";

    var toSplit = Math.max(0, surplus);
    var pctTotal = 0;
    var split = BUCKETS.map(function (b) {
      var p = Math.min(num(s.buckets ? s.buckets[b.id] : 0), 100);
      pctTotal += p;
      return { id: b.id, label: b.label, cyw: b.cyw, pct: p, amount: toSplit * p / 100 };
    });

    return {
      estimate: estimate, job: job, usingEstimate: takeHomeBlank, income: income,
      total: total, floor: floor, surplus: surplus, aboveFloor: aboveFloor,
      savings: savings, runway: runway, backup: backup, backupShare: backupShare,
      status: status, toSplit: toSplit, split: split, pctTotal: Math.round(pctTotal * 100) / 100
    };
  }

  var api = { compute: compute, defaultState: defaultState, COSTS: COSTS, BUCKETS: BUCKETS, WEEKS_PER_MONTH: WEEKS_PER_MONTH };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }
  if (typeof document === "undefined") return;

  // ---------------- Page ----------------
  var money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  var money2 = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
  function $(id) { return document.getElementById(id); }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]; }); }

  var state = load();

  function load() {
    var base = defaultState();
    try {
      var saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
      if (saved && typeof saved === "object") {
        Object.keys(base).forEach(function (k) {
          if (k === "costs" || k === "buckets") return;
          if (saved[k] !== undefined) base[k] = saved[k];
        });
        COSTS.forEach(function (c) {
          if (saved.costs && saved.costs[c.id]) {
            base.costs[c.id].amount = saved.costs[c.id].amount;
            base.costs[c.id].must = !!saved.costs[c.id].must;
          }
        });
        BUCKETS.forEach(function (b) {
          if (saved.buckets && saved.buckets[b.id] !== undefined) base.buckets[b.id] = saved.buckets[b.id];
        });
      }
    } catch (e) { /* storage off: work without saving */ }
    return base;
  }
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {} }

  function buildForm() {
    var rows = COSTS.map(function (c) {
      return '<div class="cost-row">' +
        '<label for="cost-' + c.id + '">' + esc(c.label) + '</label>' +
        '<span class="money-input"><span>$</span><input id="cost-' + c.id + '" data-cost="' + c.id + '" type="number" inputmode="decimal" min="0" step="any" placeholder="0"></span>' +
        '<label class="must"><input type="checkbox" data-must="' + c.id + '"> Must-pay</label>' +
        '</div>';
    }).join("");
    $("cost-rows").innerHTML = rows;

    var b = BUCKETS.map(function (x) {
      return '<div class="bucket-row">' +
        '<label for="bucket-' + x.id + '"><span class="swatch sw-' + x.id + '"></span>' + esc(x.label) + ' <span class="cyw">(' + esc(x.cyw) + ')</span></label>' +
        '<span class="pct-input"><input id="bucket-' + x.id + '" data-bucket="' + x.id + '" type="number" inputmode="decimal" min="0" max="100" step="1"><span>%</span></span>' +
        '<output id="bucket-amt-' + x.id + '">$0</output>' +
        '</div>';
    }).join("");
    $("bucket-rows").innerHTML = b;
  }

  function fill() {
    ["hourly", "hours", "taxPct", "takeHome", "benefits", "side", "savings", "backup"].forEach(function (k) {
      var el = $("in-" + k); if (el) el.value = state[k];
    });
    COSTS.forEach(function (c) {
      document.querySelector('[data-cost="' + c.id + '"]').value = state.costs[c.id].amount;
      document.querySelector('[data-must="' + c.id + '"]').checked = !!state.costs[c.id].must;
    });
    BUCKETS.forEach(function (x) { document.querySelector('[data-bucket="' + x.id + '"]').value = state.buckets[x.id]; });
  }

  function onInput(e) {
    var t = e.target;
    if (t.dataset.cost) state.costs[t.dataset.cost].amount = t.value;
    else if (t.dataset.must) state.costs[t.dataset.must].must = t.checked;
    else if (t.dataset.bucket) state.buckets[t.dataset.bucket] = t.value;
    else if (t.id && t.id.indexOf("in-") === 0) state[t.id.slice(3)] = t.value;
    else return;
    save(); render();
  }

  var STATUS_TEXT = {
    EMPTY: ["Enter your numbers", "Start with your take-home pay and your costs. Your status shows up here."],
    GAP: ["GAP", "Your income doesn't cover your must-pay costs yet. Close this gap before spending on growth."],
    TIGHT: ["TIGHT", "Your must-pay costs are covered, but your total spending is more than your income."],
    STABLE: ["STABLE", ""]
  };

  function bar(label, value, max, cls) {
    var w = max > 0 ? Math.max(0, Math.min(100, value / max * 100)) : 0;
    return '<div class="bar-row"><span class="bar-label">' + label + '</span>' +
      '<span class="bar-track"><span class="bar-fill ' + cls + '" style="width:' + w.toFixed(1) + '%"></span></span>' +
      '<span class="bar-value">' + money.format(value) + '</span></div>';
  }

  function render() {
    var r = compute(state);

    $("out-estimate").textContent = money2.format(r.estimate);
    $("out-job-note").textContent = !r.usingEstimate ? "Using the take-home pay you typed."
      : r.estimate > 0 ? "Using your estimated take-home pay of " + money.format(r.estimate) + "." : "";

    var st = STATUS_TEXT[r.status];
    var badge = $("status");
    badge.className = "status status-" + r.status.toLowerCase();
    $("status-word").textContent = st[0];
    $("status-text").textContent = r.status === "STABLE"
      ? "Your must-pay costs are covered, with " + money.format(r.surplus) + " a month to split on purpose."
      : st[1];

    $("out-income").textContent = money.format(r.income);
    $("out-floor").textContent = money.format(r.floor);
    $("out-total").textContent = money.format(r.total);
    $("out-surplus").textContent = (r.surplus < 0 ? "−" : "") + money.format(Math.abs(r.surplus));
    $("out-surplus").className = r.surplus < 0 ? "neg" : "";

    var max = Math.max(r.income, r.total, r.floor, 1);
    $("chart-bars").innerHTML =
      bar("Income", r.income, max, "fill-income") +
      bar("Survival floor", r.floor, max, "fill-floor") +
      bar("All costs", r.total, max, "fill-total");

    // Runway gauge: 6 months is a common goal for an emergency fund.
    var goal = 6;
    if (r.runway === null) {
      $("runway-value").textContent = "Mark at least one must-pay cost";
      $("runway-fill").style.width = "0%";
    } else {
      $("runway-value").textContent = r.runway.toFixed(1) + " months";
      $("runway-fill").style.width = Math.min(100, r.runway / goal * 100).toFixed(1) + "%";
    }
    $("backup-value").textContent = r.backupShare === null ? "Mark at least one must-pay cost" : Math.round(r.backupShare * 100) + "% of your survival floor";

    // Allocation
    $("out-split").textContent = money.format(r.toSplit);
    $("split-note").textContent = r.status === "EMPTY" ? "Fill in the numbers above first."
      : r.surplus <= 0 ? "No surplus yet. Close the gap above first." : "";
    var start = 0, stops = [];
    r.split.forEach(function (x) {
      $("bucket-amt-" + x.id).textContent = money.format(x.amount);
      var share = r.pctTotal > 0 ? x.pct / Math.max(r.pctTotal, 100) * 100 : 0;
      stops.push("var(--c-" + x.id + ") " + start.toFixed(2) + "% " + (start + share).toFixed(2) + "%");
      start += share;
    });
    if (start < 100) stops.push("#2a2a2a " + start.toFixed(2) + "% 100%");
    $("donut").style.background = "conic-gradient(" + stops.join(",") + ")";
    $("donut-center").textContent = Math.round(r.pctTotal) + "%";

    var check = $("pct-check");
    if (Math.abs(r.pctTotal - 100) < 0.01) { check.textContent = "Adds up to 100%."; check.className = "check ok"; }
    else if (r.pctTotal > 100) { check.textContent = "Over 100% by " + Math.round(r.pctTotal - 100) + "%. Lower some so you don't plan to spend money you don't have."; check.className = "check bad"; }
    else { check.textContent = "Under 100%: " + Math.round(100 - r.pctTotal) + "% isn't assigned yet."; check.className = "check warn"; }
  }

  function example() {
    state = defaultState();
    state.hourly = 17.5; state.hours = 40; state.benefits = 300;
    var ex = { rent: 1000, utilities: 150, food: 400, transport: 90, phone: 80, subs: 40, other: 200 };
    Object.keys(ex).forEach(function (k) { state.costs[k].amount = ex[k]; });
    state.savings = 1500; state.backup = 400;
    save(); fill(); render();
  }
  function clearAll() {
    if (!window.confirm("Clear all your numbers from this device?")) return;
    state = defaultState();
    try { localStorage.removeItem(STORE_KEY); } catch (e) {}
    fill(); render();
  }

  document.addEventListener("DOMContentLoaded", function () {
    buildForm(); fill(); render();
    $("tracker-app").addEventListener("input", onInput);
    $("tracker-app").addEventListener("change", onInput);
    $("btn-example").addEventListener("click", example);
    $("btn-clear").addEventListener("click", clearAll);
    $("btn-print").addEventListener("click", function () { window.print(); });
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/tracker/layer0-tracker-sw_v1.js", { scope: "/tracker/" }).catch(function () {});
    }
  });
})(this);
