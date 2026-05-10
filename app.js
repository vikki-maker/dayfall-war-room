const storageKey = "dayfall-war-room-data";
const sheetConfigKey = "dayfall-war-room-sheet-config";
const defaultSheetConfig = {
  spreadsheetId: "1fJqhfhLp8cPnDIOe6ugyd3oihjCxMLmYXvJQOcg71qQ",
  gids: { vendors: "0", timeline: "1", marketing: "2" },
  csvUrls: {
    vendors: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRAxzS6Brkr2CA1szG22sk2jQyxIvHz1bXGHHNwuhPDKDd9y2oS7EUukeWr4R3L67Ka6KzIfwm3hn8p/pub?gid=0&single=true&output=csv",
    timeline: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRAxzS6Brkr2CA1szG22sk2jQyxIvHz1bXGHHNwuhPDKDd9y2oS7EUukeWr4R3L67Ka6KzIfwm3hn8p/pub?gid=1&single=true&output=csv",
    marketing: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRAxzS6Brkr2CA1szG22sk2jQyxIvHz1bXGHHNwuhPDKDd9y2oS7EUukeWr4R3L67Ka6KzIfwm3hn8p/pub?gid=2&single=true&output=csv",
    dashboard: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRAxzS6Brkr2CA1szG22sk2jQyxIvHz1bXGHHNwuhPDKDd9y2oS7EUukeWr4R3L67Ka6KzIfwm3hn8p/pub?gid=3&single=true&output=csv",
  },
};

const sampleData = {
  vendors: [
    {
      name: "Rooftop DJ 1",
      category: "DJs",
      owner: "Abby",
      status: "Confirmed",
      contract: "Signed",
      payment: "Deposit paid",
      insurance: "N/A",
      notes: "Golden hour opener. Needs final promo handle.",
      nextAction: "Collect artist assets by Jun 3",
    },
    {
      name: "Rooftop DJ 2",
      category: "DJs",
      owner: "Vikki",
      status: "In review",
      contract: "Missing",
      payment: "Unpaid",
      insurance: "N/A",
      notes: "Rate approved verbally. Awaiting contract redline.",
      nextAction: "Approve set time and contract terms",
    },
    {
      name: "Rooftop DJ 3",
      category: "DJs",
      owner: "Abby",
      status: "Outreach",
      contract: "Missing",
      payment: "Unpaid",
      insurance: "N/A",
      notes: "Shortlist has two options.",
      nextAction: "Confirm booking target",
    },
    {
      name: "Rooftop DJ 4",
      category: "DJs",
      owner: "Creative Team",
      status: "Needs decision",
      contract: "Missing",
      payment: "Unpaid",
      insurance: "N/A",
      notes: "Should lean more melodic to bridge into afterparty.",
      nextAction: "Vikki to choose direction",
    },
    {
      name: "Pearl SF",
      category: "Venue",
      owner: "Vikki",
      status: "Confirmed",
      contract: "Signed",
      payment: "Deposit paid",
      insurance: "Received",
      notes: "Venue hold active for June 27.",
      nextAction: "Lock final floorplan",
    },
    {
      name: "Sound + AV Partner",
      category: "Sound / AV",
      owner: "Abby",
      status: "In review",
      contract: "Missing",
      payment: "Unpaid",
      insurance: "Needed",
      notes: "Need downstairs DJ support and rooftop reinforcement.",
      nextAction: "Request formal quote",
    },
    {
      name: "Live Painter",
      category: "Live Painter",
      owner: "Creative Team",
      status: "Confirmed",
      contract: "Sent",
      payment: "Unpaid",
      insurance: "N/A",
      notes: "Concept direction needs moodboard approval.",
      nextAction: "Finalize concept references",
    },
    {
      name: "Movement Artists",
      category: "Dancers",
      owner: "Creative Team",
      status: "Outreach",
      contract: "Missing",
      payment: "Unpaid",
      insurance: "Needed",
      notes: "Looking for 2-3 dancers with sunset ritual energy.",
      nextAction: "Send creative brief",
    },
    {
      name: "Photo Lead",
      category: "Photographer",
      owner: "Abby",
      status: "Confirmed",
      contract: "Signed",
      payment: "Deposit paid",
      insurance: "Received",
      notes: "Shot list should include arrivals, roof, crowd, sponsor moments.",
      nextAction: "Share run of show",
    },
    {
      name: "Video Lead",
      category: "Videographer",
      owner: "Abby",
      status: "In review",
      contract: "Sent",
      payment: "Unpaid",
      insurance: "Needed",
      notes: "Need same-week teaser edit confirmation.",
      nextAction: "Confirm deliverables",
    },
    {
      name: "Social / Community Lead",
      category: "Social Media / Community",
      owner: "Creative Team",
      status: "Confirmed",
      contract: "Signed",
      payment: "Deposit paid",
      insurance: "N/A",
      notes: "Owns story cadence and community seeding.",
      nextAction: "Build content queue",
    },
    {
      name: "Influencer Coordinator",
      category: "Influencer Coordinator",
      owner: "Abby",
      status: "Needs decision",
      contract: "Missing",
      payment: "Unpaid",
      insurance: "N/A",
      notes: "Need list size, comp policy, and posting asks.",
      nextAction: "Approve outreach framework",
    },
    {
      name: "Creative Director",
      category: "Creative Director",
      owner: "Vikki",
      status: "Confirmed",
      contract: "Signed",
      payment: "Deposit paid",
      insurance: "N/A",
      notes: "Owns premium sunset world and on-site mood.",
      nextAction: "Approve visual system",
    },
    {
      name: "Graphic Designer",
      category: "Graphic Designer",
      owner: "Creative Team",
      status: "Confirmed",
      contract: "Sent",
      payment: "Unpaid",
      insurance: "N/A",
      notes: "Flyer, lineup cards, venue announcement, paid ad crops.",
      nextAction: "Deliver flyer v1",
    },
    {
      name: "Security Lead",
      category: "Security",
      owner: "Abby",
      status: "In review",
      contract: "Missing",
      payment: "Unpaid",
      insurance: "Needed",
      notes: "Confirm staffing count with venue requirements.",
      nextAction: "Ask Pearl for preferred vendor list",
    },
    {
      name: "Bar + Catering",
      category: "Catering / Bar",
      owner: "",
      status: "Outreach",
      contract: "Missing",
      payment: "Unpaid",
      insurance: "Needed",
      notes: "Needs package options and minimums.",
      nextAction: "Assign owner",
    },
    {
      name: "Decor Production",
      category: "Decor / Production",
      owner: "Creative Team",
      status: "In review",
      contract: "Missing",
      payment: "Unpaid",
      insurance: "Needed",
      notes: "Focus on elegant warm lighting and rooftop moments.",
      nextAction: "Scope install plan",
    },
  ],
  timeline: [
    { time: "2:00 PM", lane: "Production", title: "Vendor arrival / load-in", owner: "Abby", status: "Needs details", notes: "Exact dock timing pending venue ops." },
    { time: "4:30 PM", lane: "Production", title: "Soundcheck + creative install", owner: "Abby", status: "In progress", notes: "AV, painter, decor, and photo walkthrough." },
    { time: "6:00 PM", lane: "Guest Flow", title: "Doors", owner: "Vikki", status: "Confirmed", notes: "Entry moment should feel cinematic and calm." },
    { time: "6:00 PM", lane: "Rooftop", title: "Rooftop DJ 1", owner: "Abby", status: "Confirmed", notes: "Opening set." },
    { time: "7:20 PM", lane: "Rooftop", title: "Rooftop DJ 2", owner: "Vikki", status: "Missing details", notes: "Final artist confirmation pending." },
    { time: "8:40 PM", lane: "Rooftop", title: "Rooftop DJ 3", owner: "Abby", status: "Missing details", notes: "Set time placeholder." },
    { time: "10:00 PM", lane: "Rooftop", title: "Rooftop DJ 4", owner: "Creative Team", status: "Missing details", notes: "Close rooftop into afterparty." },
    { time: "7:00 PM", lane: "Downstairs", title: "Live painting begins", owner: "Creative Team", status: "In progress", notes: "Canvas placement pending floorplan." },
    { time: "8:15 PM", lane: "Downstairs", title: "Dancers activation", owner: "Creative Team", status: "Needs details", notes: "Choreography and exact windows TBD." },
    { time: "10:30 PM", lane: "Downstairs", title: "Downstairs DJ set", owner: "Abby", status: "Needs details", notes: "Artist and tech needs pending." },
    { time: "11:00 PM", lane: "Downstairs", title: "Afterparty", owner: "Vikki", status: "In progress", notes: "Confirm flow from rooftop to downstairs." },
    { time: "12:00 AM", lane: "Production", title: "Breakdown", owner: "Abby", status: "Needs details", notes: "Crew count and exit path pending." },
  ],
  marketing: [
    { item: "Flyer drop", owner: "Creative Team", dueDate: "2026-05-31", status: "In progress", asset: "Hero flyer", copyLink: "Drive / copy doc TBD", notes: "Needs final design direction." },
    { item: "Lineup announcement", owner: "Vikki", dueDate: "2026-06-04", status: "Blocked", asset: "DJ assets", copyLink: "Draft needed", notes: "Blocked by final DJ confirmations." },
    { item: "Venue announcement", owner: "Abby", dueDate: "2026-06-06", status: "In progress", asset: "Pearl SF visuals", copyLink: "Caption v1", notes: "Need venue-approved language." },
    { item: "Influencer outreach", owner: "Abby", dueDate: "2026-06-02", status: "Not started", asset: "Invite graphic", copyLink: "Brief needed", notes: "Comp policy needs decision." },
    { item: "Email/SMS", owner: "Vikki", dueDate: "2026-06-08", status: "Not started", asset: "Flyer + ticket link", copyLink: "Draft needed", notes: "Segment past buyers and warm community." },
    { item: "Reels/TikToks", owner: "Creative Team", dueDate: "2026-06-10", status: "In progress", asset: "Motion templates", copyLink: "Hook bank", notes: "Need 3 short-form concepts." },
    { item: "Story posts", owner: "Creative Team", dueDate: "2026-06-01", status: "In progress", asset: "Story pack", copyLink: "Caption snippets", notes: "Build countdown and poll frames." },
    { item: "Paid ads", owner: "", dueDate: "2026-06-12", status: "Not started", asset: "Ad crops", copyLink: "Draft needed", notes: "Assign budget owner." },
    { item: "Ticket pushes", owner: "Vikki", dueDate: "2026-06-14", status: "Not started", asset: "Urgency creative", copyLink: "Draft needed", notes: "Plan 3 waves: early, momentum, last call." },
  ],
};

let data = loadData();
let sheetConfig = loadSheetConfig();
let editContext = null;

const today = new Date("2026-05-09T12:00:00-07:00");
const els = {
  vendorRows: document.querySelector("#vendorRows"),
  vendorSearch: document.querySelector("#vendorSearch"),
  vendorFilter: document.querySelector("#vendorFilter"),
  timelineBoard: document.querySelector("#timelineBoard"),
  marketingGrid: document.querySelector("#marketingGrid"),
  riskGrid: document.querySelector("#riskGrid"),
  riskCount: document.querySelector("#riskCount"),
  briefGrid: document.querySelector("#briefGrid"),
  readinessScore: document.querySelector("#readinessScore"),
  djCount: document.querySelector("#djCount"),
  priorityFocus: document.querySelector("#priorityFocus"),
  ownershipSnapshot: document.querySelector("#ownershipSnapshot"),
  dialog: document.querySelector("#editDialog"),
  form: document.querySelector("#editForm"),
  formFields: document.querySelector("#formFields"),
  modalEyebrow: document.querySelector("#modalEyebrow"),
  modalTitle: document.querySelector("#modalTitle"),
  sheetsStatus: document.querySelector("#sheetsStatus"),
  sheetIdInput: document.querySelector("#sheetIdInput"),
  vendorsGidInput: document.querySelector("#vendorsGidInput"),
  timelineGidInput: document.querySelector("#timelineGidInput"),
  marketingGidInput: document.querySelector("#marketingGidInput"),
};

function loadData() {
  const stored = localStorage.getItem(storageKey);
  return stored ? JSON.parse(stored) : structuredClone(sampleData);
}

function saveData() {
  localStorage.setItem(storageKey, JSON.stringify(data));
}

function loadSheetConfig() {
  const stored = localStorage.getItem(sheetConfigKey);
  return stored ? JSON.parse(stored) : structuredClone(defaultSheetConfig);
}

function saveSheetConfig() {
  const baseConfig = sheetConfig.csvUrls ? sheetConfig : { ...sheetConfig, csvUrls: {} };
  sheetConfig = {
    spreadsheetId: els.sheetIdInput.value.trim(),
    gids: {
      vendors: els.vendorsGidInput.value.trim(),
      timeline: els.timelineGidInput.value.trim(),
      marketing: els.marketingGidInput.value.trim(),
    },
    csvUrls: baseConfig.csvUrls,
  };
  localStorage.setItem(sheetConfigKey, JSON.stringify(sheetConfig));
  updateSheetsStatus("Google Sheets source saved");
}

function hydrateSheetConfig() {
  els.sheetIdInput.value = sheetConfig.spreadsheetId || "";
  els.vendorsGidInput.value = sheetConfig.gids.vendors || "";
  els.timelineGidInput.value = sheetConfig.gids.timeline || "";
  els.marketingGidInput.value = sheetConfig.gids.marketing || "";
  updateSheetsStatus(sheetConfig.spreadsheetId ? "Google Sheets source saved" : "Local data active");
}

function useDefaultSheet() {
  sheetConfig = structuredClone(defaultSheetConfig);
  localStorage.setItem(sheetConfigKey, JSON.stringify(sheetConfig));
  hydrateSheetConfig();
  updateSheetsStatus("Dayfall Sheet selected");
}

function updateSheetsStatus(message) {
  els.sheetsStatus.textContent = message;
}

function slug(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function statusTag(value) {
  return `<span class="status-tag status-${slug(value)}">${value || "Missing"}</span>`;
}

function isMissing(value) {
  return !value || ["missing", "needed", "unpaid", "unconfirmed", "needs details", "missing details", "blocked", "not started"].includes(String(value).trim().toLowerCase());
}

function isRealItem(item, collection) {
  const primaryKeys = { vendors: "name", timeline: "title", marketing: "item" };
  const primary = String(item[primaryKeys[collection]] || "").trim();
  return Boolean(primary) && !/^new (vendor|timeline item|marketing item)$/i.test(primary);
}

function cleanCollection(items, collection) {
  return items.filter((item) => isRealItem(item, collection));
}

function cleanData() {
  data.vendors = cleanCollection(data.vendors || [], "vendors");
  data.timeline = cleanCollection(data.timeline || [], "timeline");
  data.marketing = cleanCollection(data.marketing || [], "marketing");
}

function daysUntil(dateString) {
  const normalized = normalizeDateValue(dateString);
  if (!normalized) return Number.POSITIVE_INFINITY;
  const due = new Date(`${normalized}T12:00:00-07:00`);
  return Math.ceil((due - today) / 86400000);
}

function renderVendors() {
  const vendors = cleanCollection(data.vendors, "vendors");
  const search = els.vendorSearch.value.toLowerCase();
  const filter = els.vendorFilter.value;
  const rows = vendors
    .filter((vendor) => filter === "all" || vendor.status === filter)
    .filter((vendor) => Object.values(vendor).join(" ").toLowerCase().includes(search))
    .map(
      (vendor, index) => `
        <tr class="editable" data-edit="vendor" data-index="${index}">
          <td><span class="row-title">${vendor.name}</span></td>
          <td>${vendor.category}</td>
          <td>${vendor.owner || statusTag("Missing")}</td>
          <td>${statusTag(vendor.status)}</td>
          <td>${statusTag(vendor.contract)}</td>
          <td>${statusTag(vendor.payment)}</td>
          <td>${statusTag(vendor.insurance)}</td>
          <td>${vendor.notes}</td>
          <td>${vendor.nextAction}</td>
        </tr>
      `
    )
    .join("");

  els.vendorRows.innerHTML = rows;
}

function renderTimeline() {
  const timeline = cleanCollection(data.timeline, "timeline");
  const laneOrder = ["Production", "Guest Flow", "Rooftop", "Downstairs"];
  els.timelineBoard.innerHTML = laneOrder
    .map((lane) => {
      const items = timeline
        .filter((item) => item.lane === lane)
        .map(
          (item, index) => `
            <div class="timeline-item editable" data-edit="timeline" data-index="${data.timeline.indexOf(item)}">
              <div class="timeline-time">${item.time}</div>
              <p class="card-title">${item.title}</p>
              <div class="meta-list">
                <span><b>Owner:</b> ${item.owner || "Missing"}</span>
                <span>${statusTag(item.status)}</span>
                <span>${item.notes}</span>
              </div>
            </div>
          `
        )
        .join("");
      return `<article class="timeline-lane"><h4>${lane}</h4>${items}</article>`;
    })
    .join("");
}

function renderMarketing() {
  const marketing = cleanCollection(data.marketing, "marketing").sort((a, b) => daysUntil(a.dueDate) - daysUntil(b.dueDate));
  els.marketingGrid.innerHTML = marketing.length
    ? marketing
    .map(
      (item, index) => `
        <article class="marketing-card editable" data-edit="marketing" data-index="${data.marketing.indexOf(item)}">
          <div class="card-top">
            <p class="card-title">${item.item}</p>
            ${statusTag(item.status)}
          </div>
          <div class="meta-list">
            <span><b>Owner:</b> ${item.owner || "Missing"}</span>
            <span><b>Due:</b> ${formatDate(item.dueDate)}</span>
            <span><b>Asset:</b> ${item.asset || "Missing"}</span>
            <span><b>Caption/copy:</b> ${item.copyLink || "Missing"}</span>
            <span>${item.notes}</span>
          </div>
        </article>
      `
    )
    .join("")
    : `<article class="marketing-card"><p class="card-title">No launch tasks synced yet</p><div class="meta-list"><span>Add rows to the Marketing tab, then refresh data.</span></div></article>`;
}

function formatDate(dateString) {
  const normalized = normalizeDateValue(dateString);
  if (!normalized) return "Missing";
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(new Date(`${normalized}T12:00:00-07:00`));
}

function normalizeDateValue(value) {
  if (!value) return "";
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value.toISOString().slice(0, 10);

  const text = String(value).trim();
  if (!text) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;

  const sheetDate = text.match(/^Date\((\d{4}),(\d{1,2}),(\d{1,2})\)$/);
  if (sheetDate) {
    const [, year, month, day] = sheetDate.map(Number);
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }

  const slashDate = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (slashDate) {
    const [, month, day, year] = slashDate;
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }

  const parsed = new Date(text);
  return Number.isNaN(parsed.getTime()) ? "" : parsed.toISOString().slice(0, 10);
}

function parseSpreadsheetId(value) {
  const match = value.match(/\/spreadsheets\/d\/([^/]+)/);
  return match ? match[1] : value.trim();
}

function sheetCsvUrl(collection) {
  if (sheetConfig.csvUrls?.[collection]) return sheetConfig.csvUrls[collection];
  const spreadsheetId = parseSpreadsheetId(sheetConfig.spreadsheetId || "");
  const gid = sheetConfig.gids[collection];
  if (!spreadsheetId || !gid) return "";
  return `https://docs.google.com/spreadsheets/d/${encodeURIComponent(spreadsheetId)}/export?format=csv&gid=${encodeURIComponent(gid)}`;
}

function publishedSheetParts(url) {
  const idMatch = url.match(/\/spreadsheets\/d\/e\/([^/]+)/);
  const gidMatch = url.match(/[?&]gid=([^&]+)/);
  if (!idMatch || !gidMatch) return null;
  return { publishedId: idMatch[1], gid: gidMatch[1] };
}

function readPublishedGoogleSheet(url) {
  const parts = publishedSheetParts(url);
  if (!parts) return null;
  return readGoogleVisualizationUrl(`https://docs.google.com/spreadsheets/d/e/${parts.publishedId}/gviz/tq?gid=${encodeURIComponent(parts.gid)}&tqx=out:json;responseHandler:`);
}

function readConfiguredGoogleSheet(collection) {
  const spreadsheetId = parseSpreadsheetId(sheetConfig.spreadsheetId || "");
  const gid = sheetConfig.gids?.[collection];
  if (!spreadsheetId || !gid) return null;
  return readGoogleVisualizationUrl(`https://docs.google.com/spreadsheets/d/${encodeURIComponent(spreadsheetId)}/gviz/tq?gid=${encodeURIComponent(gid)}&tqx=out:json;responseHandler:`);
}

function readGoogleVisualizationUrl(baseUrl) {
  return new Promise((resolve, reject) => {
    const callbackName = `dayfallSheet_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const script = document.createElement("script");
    const timeout = window.setTimeout(() => {
      cleanup();
      reject(new Error("Google Sheets read timed out"));
    }, 8000);
    const cleanup = () => {
      window.clearTimeout(timeout);
      delete window[callbackName];
      script.remove();
    };

    window[callbackName] = (payload) => {
      cleanup();
      if (payload.status === "error") {
        reject(new Error(payload.errors?.[0]?.detailed_message || "Google Sheets returned an error"));
        return;
      }

      const headers = payload.table.cols.map((column) => column.label || column.id || "");
      const rows = payload.table.rows.map((row) => row.c.map((cell) => cell?.f ?? cell?.v ?? ""));
      resolve([headers, ...rows]);
    };

    script.onerror = () => {
      cleanup();
      reject(new Error("Unable to load published Google Sheet"));
    };

    script.src = `${baseUrl}${callbackName}`;
    document.head.appendChild(script);
  });
}

function parseCsv(csv) {
  const rows = [];
  let row = [];
  let value = "";
  let quoted = false;

  for (let index = 0; index < csv.length; index += 1) {
    const char = csv[index];
    const next = csv[index + 1];

    if (char === '"' && quoted && next === '"') {
      value += '"';
      index += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(value);
      value = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") index += 1;
      row.push(value);
      if (row.some((cell) => cell.trim())) rows.push(row);
      row = [];
      value = "";
    } else {
      value += char;
    }
  }

  row.push(value);
  if (row.some((cell) => cell.trim())) rows.push(row);
  return rows;
}

function normalizeHeader(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

const sheetColumns = {
  vendors: {
    name: ["vendor", "vendorname", "name"],
    category: ["category"],
    owner: ["owner"],
    status: ["status"],
    contract: ["contract", "contractstatus"],
    payment: ["payment", "paymentstatus", "deposit", "depositstatus", "paymentdepositstatus"],
    insurance: ["insurance", "insurancestatus"],
    notes: ["notes", "keynotes"],
    nextAction: ["nextaction", "action"],
  },
  timeline: {
    time: ["time"],
    lane: ["lane", "section"],
    title: ["title", "programitem", "item"],
    owner: ["owner"],
    status: ["status"],
    notes: ["notes"],
  },
  marketing: {
    item: ["item", "marketingitem"],
    owner: ["owner"],
    dueDate: ["duedate", "due"],
    status: ["status"],
    asset: ["asset", "assetneeded"],
    copyLink: ["copylink", "captioncopylink", "captionlink"],
    notes: ["notes"],
  },
};

function rowsToObjects(rows, collection) {
  const [headers = [], ...body] = rows;
  const normalizedHeaders = headers.map(normalizeHeader);
  const primaryKeys = { vendors: "name", timeline: "title", marketing: "item" };

  return body
    .map((row) => {
      const item = {};
      Object.entries(sheetColumns[collection]).forEach(([key, aliases]) => {
        const index = normalizedHeaders.findIndex((header) => aliases.includes(header));
        item[key] = index >= 0 ? String(row[index] || "").trim() : "";
      });
      if (collection === "marketing") item.dueDate = normalizeDateValue(item.dueDate);
      return item;
    })
    .filter((item) => String(item[primaryKeys[collection]] || "").trim())
    .map((item) => ({ ...defaults[collection === "vendors" ? "vendor" : collection], ...item }));
}

async function syncFromSheets() {
  saveSheetConfig();
  const collections = ["vendors", "timeline", "marketing"];
  const activeCollections = collections.filter((collection) => sheetCsvUrl(collection));
  if (!activeCollections.length) {
    updateSheetsStatus("Add spreadsheet ID and tab gids");
    return;
  }

  updateSheetsStatus("Syncing from Sheets...");
  try {
    await Promise.all(
      activeCollections.map(async (collection) => {
        const url = sheetCsvUrl(collection);
        try {
          const response = await fetch(url);
          if (!response.ok) throw new Error(`${collection} tab returned ${response.status}`);
          data[collection] = rowsToObjects(parseCsv(await response.text()), collection);
          return;
        } catch (error) {
          console.warn(`${collection} CSV read failed, trying Google Sheet reader`, error);
        }

        const publishedRows = readPublishedGoogleSheet(url);
        if (publishedRows) {
          try {
            data[collection] = rowsToObjects(await publishedRows, collection);
            return;
          } catch (error) {
            console.warn(`${collection} published Sheet read failed, trying configured Sheet`, error);
          }
        }

        const configuredRows = readConfiguredGoogleSheet(collection);
        if (configuredRows) {
          data[collection] = rowsToObjects(await configuredRows, collection);
          return;
        }

        throw new Error(`${collection} sync failed`);
      })
    );
    cleanData();
    saveData();
    renderAll();
    updateSheetsStatus(`Synced ${activeCollections.length} tabs`);
  } catch (error) {
    updateSheetsStatus("Sheet sync failed");
    console.error(error);
  }
}

function csvEscape(value) {
  const text = String(value ?? "");
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

const csvHeaders = {
  vendors: ["Vendor name", "Category", "Owner", "Status", "Contract status", "Payment/deposit status", "Insurance status", "Key notes", "Next action"],
  timeline: ["Time", "Lane", "Program item", "Owner", "Status", "Notes"],
  marketing: ["Marketing item", "Owner", "Due date", "Status", "Asset needed", "Caption/copy link", "Notes"],
};

const csvKeys = {
  vendors: ["name", "category", "owner", "status", "contract", "payment", "insurance", "notes", "nextAction"],
  timeline: ["time", "lane", "title", "owner", "status", "notes"],
  marketing: ["item", "owner", "dueDate", "status", "asset", "copyLink", "notes"],
};

function exportCsv(collection) {
  const rows = [
    csvHeaders[collection],
    ...data[collection].map((item) => csvKeys[collection].map((key) => item[key] || "")),
  ];
  const csv = rows.map((row) => row.map(csvEscape).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `dayfall-${collection}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function statusIs(item, values) {
  return values.includes(String(item.status || "").trim().toLowerCase());
}

function compactList(items, formatter, limit = 5) {
  const visible = items.slice(0, limit).map(formatter);
  const extra = items.length > limit ? ` +${items.length - limit} more` : "";
  return `${visible.join(", ")}${extra}`;
}

function getWatchlist() {
  const vendors = cleanCollection(data.vendors, "vendors");
  const timeline = cleanCollection(data.timeline, "timeline");
  const marketing = cleanCollection(data.marketing, "marketing");
  const watchlist = [];

  const missingOwners = [
    ...vendors.filter((item) => !item.owner).map((item) => item.name),
    ...timeline.filter((item) => !item.owner).map((item) => item.title),
    ...marketing.filter((item) => !item.owner).map((item) => item.item),
  ];
  const vendorContracts = vendors.filter((vendor) => statusIs(vendor, ["confirmed", "in review", "needs decision"]) && isMissing(vendor.contract));
  const vendorPayments = vendors.filter((vendor) => statusIs(vendor, ["confirmed", "in review"]) && isMissing(vendor.payment));
  const unconfirmedVendors = vendors.filter((vendor) => !statusIs(vendor, ["confirmed", "complete", "n/a"]) && !statusIs(vendor, ["outreach"]));
  const timelineNeeds = timeline.filter((item) => isMissing(item.time) || statusIs(item, ["needs details", "missing details", "blocked"]));
  const marketingBlocked = marketing.filter((item) => statusIs(item, ["blocked"]));
  const marketingDueSoon = marketing.filter((item) => {
    const days = daysUntil(item.dueDate);
    return days >= 0 && days <= 7 && !statusIs(item, ["complete", "done"]);
  });
  const missingAssets = marketing.filter((item) => !statusIs(item, ["complete", "done"]) && (isMissing(item.asset) || isMissing(item.copyLink)));

  if (marketingBlocked.length) watchlist.push({ title: "Blocked launch tasks", count: marketingBlocked.length, priority: 1, detail: compactList(marketingBlocked, (item) => item.item) });
  if (vendorContracts.length) watchlist.push({ title: "Contracts to close", count: vendorContracts.length, priority: 2, detail: compactList(vendorContracts, (item) => item.name) });
  if (vendorPayments.length) watchlist.push({ title: "Deposits/payment open", count: vendorPayments.length, priority: 3, detail: compactList(vendorPayments, (item) => item.name) });
  if (timelineNeeds.length) watchlist.push({ title: "Timeline details needed", count: timelineNeeds.length, priority: 4, detail: compactList(timelineNeeds, (item) => item.title) });
  if (marketingDueSoon.length) watchlist.push({ title: "Launch deadlines within 7 days", count: marketingDueSoon.length, priority: 5, detail: compactList(marketingDueSoon, (item) => `${item.item} (${formatDate(item.dueDate)})`) });
  if (missingAssets.length) watchlist.push({ title: "Creative/copy links missing", count: missingAssets.length, priority: 6, detail: compactList(missingAssets, (item) => item.item) });
  if (unconfirmedVendors.length) watchlist.push({ title: "Vendor decisions open", count: unconfirmedVendors.length, priority: 7, detail: compactList(unconfirmedVendors, (item) => item.name) });
  if (missingOwners.length) watchlist.push({ title: "Owner gaps", count: missingOwners.length, priority: 8, detail: compactList(missingOwners, (item) => item) });

  return watchlist.sort((a, b) => a.priority - b.priority);
}

function getRisks() {
  return getWatchlist();
}

function renderRisks() {
  const risks = getWatchlist();
  els.riskCount.textContent = `${risks.length} watch items`;
  els.riskGrid.innerHTML = risks.length
    ? risks.slice(0, 6)
    .map(
      (risk) => `
        <article class="risk-card">
          <div class="card-top">
            <h4>${risk.title}</h4>
            ${statusTag(`${risk.count} found`)}
          </div>
          <p>${risk.detail}</p>
        </article>
      `
    )
    .join("")
    : `<article class="risk-card"><h4>All clear</h4><p>No major open loops are currently flagged from the synced data.</p></article>`;

  const totalChecks = Math.max(1, cleanCollection(data.vendors, "vendors").length * 3 + cleanCollection(data.marketing, "marketing").length * 3 + cleanCollection(data.timeline, "timeline").length * 2);
  const riskWeight = risks.reduce((sum, risk) => sum + risk.count, 0);
  const score = Math.max(0, Math.round(((totalChecks - riskWeight) / totalChecks) * 100));
  els.readinessScore.textContent = `${score}%`;
}

function renderBrief() {
  const vendors = cleanCollection(data.vendors, "vendors");
  const timeline = cleanCollection(data.timeline, "timeline");
  const marketing = cleanCollection(data.marketing, "marketing");
  const watchlist = getWatchlist();
  const done = [
    ...vendors.filter((v) => statusIs(v, ["confirmed", "complete"])).map((v) => `${v.name} confirmed`),
    ...timeline.filter((t) => statusIs(t, ["confirmed", "complete"])).map((t) => `${t.title} set`),
    ...marketing.filter((m) => statusIs(m, ["complete", "done"])).map((m) => `${m.item} complete`),
  ].slice(0, 5);
  const blocked = [
    ...marketing.filter((m) => statusIs(m, ["blocked"])).map((m) => `${m.item}: ${m.notes || m.status}`),
    ...vendors.filter((v) => statusIs(v, ["needs decision"])).map((v) => `${v.name}: ${v.nextAction || v.status}`),
    ...timeline.filter((t) => statusIs(t, ["blocked"])).map((t) => `${t.title}: ${t.notes || t.status}`),
  ];
  const vikki = ownerActions("Vikki");
  const abby = ownerActions("Abby");
  const creative = ownerActions("Creative Team");
  const riskTitles = watchlist.slice(0, 4).map((risk) => `${risk.title}: ${risk.detail}`);
  const nextMoves = watchlist.slice(0, 4).map((risk) => `Close ${risk.title.toLowerCase()}`);

  const sections = [
    ["What's Done", done],
    ["What's Blocked", blocked],
    ["Vikki Decisions", vikki],
    ["Abby Owns", abby],
    ["Creative Team Owns", creative],
    ["Biggest Risks", riskTitles],
    ["Recommended Next Moves", nextMoves],
  ];

  els.briefGrid.innerHTML = sections
    .map(
      ([title, items]) => `
        <article class="brief-card">
          <h4>${title}</h4>
          <ul>${items.map((item) => `<li>${item}</li>`).join("") || "<li>No major updates.</li>"}</ul>
        </article>
      `
    )
    .join("");
}

function ownerActions(ownerName) {
  const owner = ownerName.toLowerCase();
  const actions = [
    ...cleanCollection(data.vendors, "vendors")
      .filter((item) => String(item.owner || "").toLowerCase() === owner && !statusIs(item, ["confirmed", "complete"]))
      .map((item) => item.nextAction || `${item.name}: ${item.status || "Needs update"}`),
    ...cleanCollection(data.timeline, "timeline")
      .filter((item) => String(item.owner || "").toLowerCase() === owner && !statusIs(item, ["confirmed", "complete"]))
      .map((item) => `${item.title}: ${item.notes || item.status || "Needs update"}`),
    ...cleanCollection(data.marketing, "marketing")
      .filter((item) => String(item.owner || "").toLowerCase() === owner && !statusIs(item, ["complete", "done"]))
      .map((item) => `${item.item}: ${item.status || "Needs update"}`),
  ];

  return actions.slice(0, 5);
}

function renderFocusAndOwners() {
  const risks = getWatchlist().slice(0, 3);
  els.priorityFocus.innerHTML = risks
    .length
    ? risks
    .map(
      (risk) => `
        <div class="focus-item">
          <span class="focus-dot"></span>
          <div><strong>${risk.title}</strong><br><span>${risk.detail}</span></div>
        </div>
      `
    )
    .join("")
    : `<div class="focus-item"><span class="focus-dot"></span><div><strong>No priority flags</strong><br><span>Synced data is not showing major blockers.</span></div></div>`;

  const owners = {};
  [...cleanCollection(data.vendors, "vendors"), ...cleanCollection(data.timeline, "timeline"), ...cleanCollection(data.marketing, "marketing")].forEach((item) => {
    const owner = item.owner || "Unassigned";
    owners[owner] = (owners[owner] || 0) + 1;
  });
  const max = Math.max(1, ...Object.values(owners));
  els.ownershipSnapshot.innerHTML = Object.entries(owners)
    .sort((a, b) => b[1] - a[1])
    .map(
      ([owner, count]) => `
        <div class="owner-row">
          <header><strong>${owner}</strong><span>${count} items</span></header>
          <div class="bar-track"><div class="bar-fill" style="width:${(count / max) * 100}%"></div></div>
        </div>
      `
    )
    .join("") || `<div class="owner-row"><header><strong>No owners yet</strong><span>0 items</span></header><div class="bar-track"><div class="bar-fill" style="width:0%"></div></div></div>`;
}

function renderAll() {
  cleanData();
  renderMetrics();
  renderVendors();
  renderTimeline();
  renderMarketing();
  renderRisks();
  renderBrief();
  renderFocusAndOwners();
}

function renderMetrics() {
  const vendorDjs = cleanCollection(data.vendors, "vendors").filter((vendor) => /dj/i.test(`${vendor.name} ${vendor.category}`)).length;
  const timelineDjs = cleanCollection(data.timeline, "timeline").filter((item) => /dj/i.test(`${item.title} ${item.lane}`)).length;
  const count = Math.max(vendorDjs, timelineDjs, 0);
  els.djCount.textContent = `${count || 0} DJs`;
}

const schemas = {
  vendor: [
    ["name", "Vendor name"],
    ["category", "Category"],
    ["owner", "Owner"],
    ["status", "Status"],
    ["contract", "Contract status"],
    ["payment", "Payment/deposit status"],
    ["insurance", "Insurance status"],
    ["notes", "Key notes", "textarea"],
    ["nextAction", "Next action", "textarea"],
  ],
  timeline: [
    ["time", "Time"],
    ["lane", "Lane"],
    ["title", "Program item"],
    ["owner", "Owner"],
    ["status", "Status"],
    ["notes", "Notes", "textarea"],
  ],
  marketing: [
    ["item", "Marketing item"],
    ["owner", "Owner"],
    ["dueDate", "Due date", "date"],
    ["status", "Status"],
    ["asset", "Asset needed"],
    ["copyLink", "Caption/copy link"],
    ["notes", "Notes", "textarea"],
  ],
};

const defaults = {
  vendor: { name: "New vendor", category: "DJs", owner: "", status: "Outreach", contract: "Missing", payment: "Unpaid", insurance: "Needed", notes: "", nextAction: "" },
  timeline: { time: "6:00 PM", lane: "Production", title: "New timeline item", owner: "", status: "Needs details", notes: "" },
  marketing: { item: "New marketing item", owner: "", dueDate: "2026-06-01", status: "Not started", asset: "", copyLink: "", notes: "" },
};

function openEditor(type, index) {
  editContext = { type, index };
  const item = data[collectionName(type)][index];
  els.modalEyebrow.textContent = type;
  els.modalTitle.textContent = item.name || item.title || item.item;
  els.formFields.innerHTML = schemas[type]
    .map(([key, label, fieldType]) => {
      const value = item[key] || "";
      const full = fieldType === "textarea" ? " full" : "";
      const control =
        fieldType === "textarea"
          ? `<textarea name="${key}" rows="3">${value}</textarea>`
          : `<input name="${key}" type="${fieldType || "text"}" value="${value}" />`;
      return `<div class="form-field${full}"><label>${label}</label>${control}</div>`;
    })
    .join("");
  els.dialog.showModal();
}

function collectionName(type) {
  return type === "vendor" ? "vendors" : type;
}

function saveEditor() {
  if (!editContext) return;
  const formData = new FormData(els.form);
  const collection = collectionName(editContext.type);
  schemas[editContext.type].forEach(([key]) => {
    data[collection][editContext.index][key] = String(formData.get(key) || "").trim();
  });
  saveData();
  renderAll();
}

document.body.addEventListener("click", (event) => {
  const editable = event.target.closest("[data-edit]");
  if (editable) {
    openEditor(editable.dataset.edit, Number(editable.dataset.index));
  }

  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    const type = addButton.dataset.add;
    const collection = collectionName(type);
    data[collection].push(structuredClone(defaults[type]));
    saveData();
    renderAll();
    openEditor(type, data[collection].length - 1);
  }

  if (event.target.matches("[data-reset]")) {
    data = structuredClone(sampleData);
    saveData();
    renderAll();
  }

  const exportButton = event.target.closest("[data-export]");
  if (exportButton) {
    exportCsv(exportButton.dataset.export);
  }
});

els.form.addEventListener("submit", (event) => {
  event.preventDefault();
  saveEditor();
  els.dialog.close();
});

els.vendorSearch.addEventListener("input", renderVendors);
els.vendorFilter.addEventListener("change", renderVendors);
document.querySelector("#saveSheetConfig").addEventListener("click", saveSheetConfig);
document.querySelector("#useDefaultSheet").addEventListener("click", useDefaultSheet);
document.querySelector("#syncSheets").addEventListener("click", syncFromSheets);

document.querySelector("#copyBrief").addEventListener("click", async () => {
  const text = Array.from(document.querySelectorAll(".brief-card"))
    .map((card) => `${card.querySelector("h4").textContent}\n${Array.from(card.querySelectorAll("li")).map((li) => `- ${li.textContent}`).join("\n")}`)
    .join("\n\n");
  await navigator.clipboard.writeText(text);
  document.querySelector("#copyBrief").textContent = "Copied";
  setTimeout(() => (document.querySelector("#copyBrief").textContent = "Copy brief"), 1200);
});

hydrateSheetConfig();
renderAll();
