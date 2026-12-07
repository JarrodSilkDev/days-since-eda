(function () {
  const DAY = 24 * 60 * 60 * 1000;

  // "YYYY-MM-DD" is parsed as UTC by browsers; treat it as local midnight instead.
  function parseDate(str) {
    return new Date(/^\d{4}-\d{2}-\d{2}$/.test(str) ? str + "T00:00" : str);
  }

  const incidents = (window.INCIDENTS || [])
    .map(i => ({ ...i, when: parseDate(i.date) }))
    .filter(i => !isNaN(i.when))
    .sort((a, b) => b.when - a.when); // newest first

  const $ = id => document.getElementById(id);
  const pad = n => String(n).padStart(2, "0");

  if (!incidents.length) {
    $("days").textContent = "∞";
    $("days-word").textContent = "days";
    $("ticker").textContent = "No incidents on record. Suspicious.";
    document.querySelector(".report").hidden = true;
    return;
  }

  const latest = incidents[0];

  // Longest gap between past incidents = the record to beat
  let record = 0;
  let recordApprox = false;
  for (let i = 0; i < incidents.length - 1; i++) {
    const gap = Math.floor((incidents[i].when - incidents[i + 1].when) / DAY);
    if (gap > record) {
      record = gap;
      recordApprox = !!(incidents[i].approx || incidents[i + 1].approx);
    }
  }
  const recLabel = (recordApprox ? "~" : "") + record + (record === 1 ? " day" : " days");

  function tick() {
    const elapsed = Math.max(0, Date.now() - latest.when);
    const days = Math.floor(elapsed / DAY);
    const rest = elapsed % DAY;
    const h = Math.floor(rest / 3600000);
    const m = Math.floor((rest % 3600000) / 60000);
    const s = Math.floor((rest % 60000) / 1000);

    $("days").textContent = days;
    $("days-word").textContent = days === 1 ? "day" : "days";
    $("ticker").textContent = `+ ${pad(h)}h ${pad(m)}m ${pad(s)}s`;

    const rec = $("record");
    if (incidents.length < 2) {
      rec.textContent = "First recorded incident. A legend begins.";
    } else if (days > record) {
      rec.textContent = `★ New record! Previous best: ${recLabel} ★`;
      rec.classList.add("record--new");
    } else {
      const toGo = record - days + 1;
      rec.textContent = `Record to beat: ${recLabel} (${toGo} more ${toGo === 1 ? "day" : "days"} to beat it)`;
      rec.classList.remove("record--new");
    }
  }

  const fmtDate = inc =>
    inc.approx
      ? "Around " + inc.when.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }) + " (exact date unknown)"
      : inc.when.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" }) +
        " at " + inc.when.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });

  // Fill the incident report
  $("report-no").textContent = "#" + String(incidents.length).padStart(3, "0");
  $("r-date").textContent = fmtDate(latest);

  const loc = $("r-location");
  loc.textContent = latest.location || "Undisclosed";
  if (latest.encounter) {
    const enc = document.createElement("span");
    enc.className = "encounter";
    enc.textContent = latest.encounter;
    loc.append(enc);
  }

  const witnesses = latest.witnesses && latest.witnesses.length ? latest.witnesses : ["None (allegedly)"];
  witnesses.forEach(w => {
    const li = document.createElement("li");
    li.textContent = w;
    $("r-witnesses").append(li);
  });

  $("r-summary").textContent = latest.summary || "Details remain classified.";
  if (latest.outcome) $("r-outcome").textContent = latest.outcome;
  else $("r-outcome-wrap").hidden = true;

  // Older incidents
  if (incidents.length > 1) {
    $("log-section").hidden = false;
    const log = $("log");
    incidents.slice(1).forEach((inc, idx) => {
      const li = document.createElement("li");
      const no = incidents.length - 1 - idx;

      const head = document.createElement("div");
      head.className = "log-head";
      const num = document.createElement("span");
      num.className = "log-no";
      num.textContent = "#" + String(no).padStart(3, "0");
      const when = document.createElement("time");
      when.dateTime = inc.when.toISOString();
      when.textContent = inc.approx
        ? "Date unknown (~" + inc.when.toLocaleDateString(undefined, { month: "short", day: "numeric" }) + ")"
        : inc.when.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
      const where = [inc.location || "Undisclosed", inc.encounter].filter(Boolean).join(", ");
      head.append(num, when, document.createTextNode(" · " + where));

      const body = document.createElement("p");
      body.textContent = inc.summary || "";
      const wit = document.createElement("p");
      wit.className = "log-wit";
      wit.textContent = "Witnessed by: " + ((inc.witnesses && inc.witnesses.join(", ")) || "nobody, allegedly");

      li.append(head, body, wit);
      log.append(li);
    });
  }

  tick();
  setInterval(tick, 1000);
})();
