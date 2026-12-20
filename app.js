(function () {
  const page = document.body.dataset.page;
  const items = SITE_DATA[page] || [];
  let language = localStorage.getItem("site-language") || "nl";

  const translations = {
    nl: {
      nav: ["Eten", "Activiteiten", "Bezoekjes"],
      paths: ["index.html", "activiteiten.html", "bezoekjes.html"],
      eyebrow: { eten: "Lokaal & dichtbij", activiteiten: "Iets leuks doen", bezoekjes: "Musea & bezienswaardigheden" },
      title: { eten: "Eten", activiteiten: "Activiteiten", bezoekjes: "Bezoekjes" },
      count: "plekken",
      website: "Website",
      brand: "Leuke dingen rond Freising"
    },
    de: {
      nav: ["Essen", "Aktivitäten", "Besichtigungen"],
      paths: ["index.html", "activiteiten.html", "bezoekjes.html"],
      eyebrow: { eten: "Lokal & in der Nähe", activiteiten: "Etwas Schönes erleben", bezoekjes: "Museen & Sehenswürdigkeiten" },
      title: { eten: "Essen", activiteiten: "Aktivitäten", bezoekjes: "Besichtigungen" },
      count: "Orte",
      website: "Webseite",
      brand: "Schöne Orte rund um Freising"
    }
  };

  const germanNames = {
    "Gasthof Neuwirt": "Gasthof Neuwirt",
    "Lookout Café": "Lookout Café",
    "Bräustüberl Weihenstephan": "Bräustüberl Weihenstephan",
    "Hofbräuhaus Freising": "Hofbräuhaus Freising",
    "Vietnames Restaurant in Freising": "Vietnamesisches Restaurant in Freising",
    "Wallberg Panorama-Restaurant": "Wallberg-Panorama-Restaurant",
    "Frau im Mond": "Frau im Mond",
    "Gasthaus Weinbauer": "Gasthaus Weinbauer",
    "Biergarten am chinesischen Turm": "Biergarten am Chinesischen Turm",
    "Nana": "Nana",
    "Kerstmarkt vliegveld": "Weihnachtsmarkt am Flughafen",
    "Surftown": "Surftown",
    "Therme Erding": "Therme Erding",
    "Weihenstephan browerei rondleiding": "Brauereiführung Weihenstephan",
    "Wandeling Jochberg": "Wanderung Jochberg",
    "Wandeling Blomberg": "Wanderung Blomberg",
    "De Partnachklamm (Garmisch-Paartenkirchen)": "Partnachklamm (Garmisch-Partenkirchen)",
    "Tegernsee": "Tegernsee",
    "rondvaartboot op het Tegernmeer": "Schifffahrt auf dem Tegernsee",
    "Zomerrodelbaan of Slee": "Sommerrodelbahn oder Rodelbahn",
    "Skiegebied Lenggries": "Skigebiet Lenggries",
    "Zugspitze (Top van Duitsland)": "Zugspitze (höchster Berg Deutschlands)",
    "Kristalltherme": "Kristall Therme",
    "Proeverij Markthall": "Besichtigung der Großmarkthalle",
    "sightseeing Bus-tocht door München": "Stadtrundfahrt durch München",
    "Brouwerij rondleiding": "Brauereiführung",
    "Boulderen": "Bouldern",
    "Boulderwelt München Ost": "Boulderwelt München Ost",
    "rondvaartboot op het Chiemmeer": "Schifffahrt auf dem Chiemsee",
    "BMW Wereld": "BMW Welt",
    "BMW Museum": "BMW Museum",
    "Motorworld München": "Motorworld München",
    "Deutsches Museum": "Deutsches Museum",
    "Domberg Freising": "Domberg Freising",
    "Musea in München": "Museen in München",
    "Kerstmarkten in München": "Weihnachtsmärkte in München",
    "Slot Neuschwanstein": "Schloss Neuschwanstein",
    "Slot Hohenschwangau": "Schloss Hohenschwangau",
    "Stadion van Bayern München met Museum": "Allianz Arena mit Museum",
    "Olympiapark": "Olympiapark",
    "Olympiatoren München": "Olympiaturm München",
    "Audi Forum Ingolstadt": "Audi Forum Ingolstadt",
    "Flugwerft Schleissheim": "Flugwerft Schleissheim",
    "Münchner Dom (Frauenkirche)": "Münchner Dom (Frauenkirche)",
    "Slot Nymphenburg": "Schloss Nymphenburg",
    "Synagoge": "Synagoge",
    "KZ Dachau herdenking": "KZ-Gedenkstätte Dachau",
    "MTU Museum (Maar 3 dagen geopend per jaar)": "MTU-Museum (nur drei Tage im Jahr geöffnet)",
    "Slot Herrenchiemsee": "Schloss Herrenchiemsee",
    "Formula 1 tentoonstelling": "Formula-1-Ausstellung",
    "Viktualienmarkt": "Viktualienmarkt",
    "Münchner Residenz": "Münchner Residenz"
  };

  const germanDescriptions = {
    "Duitse keuken": "Deutsche Küche",
    "Uitzicht naar surfers": "Blick auf Surfer",
    "op een berg bereikbaar met kabelbaan": "auf einem Berg, erreichbar mit der Seilbahn",
    "Op een eiland in de Isar rivier": "auf einer Insel in der Isar",
    "Bayerisches Essen": "Bayerische Küche",
    "Englischer Garten": "Englischer Garten",
    "israelisch restaurant": "Israelisches Restaurant"
  };

  const list = document.querySelector("#place-list");
  const mapElement = document.querySelector("#map");
  const map = L.map(mapElement, { scrollWheelZoom: false });

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  const markers = [];
  const markerByIndex = {};
  const cards = [];
  const bounds = [];

  items.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "place-card";
    card.dataset.index = index;

    card.innerHTML = `
      <div class="place-number">${String(index + 1).padStart(2, "0")}</div>
      <div>
        <button class="place-name" type="button"></button>
        <p class="place-description"></p>
      </div>
      <div class="place-actions">
        ${item.travel ? `<span class="travel">${item.travel}</span>` : ""}
        ${item.url ? `<a class="link" href="${item.url}" target="_blank" rel="noopener noreferrer"></a>` : ""}
      </div>
    `;
    list.appendChild(card);
    cards.push(card);

    if (item.lat !== null && item.lng !== null) {
      const icon = L.divIcon({
        className: "custom-marker",
        iconSize: [16, 16],
        iconAnchor: [8, 8],
        popupAnchor: [0, -8]
      });
      const marker = L.marker([item.lat, item.lng], { icon })
        .addTo(map)
        .bindPopup("");
      markers.push(marker);
      markerByIndex[index] = marker;
      bounds.push([item.lat, item.lng]);
      marker.on("click", () => activate(index));
    }

    card.querySelector(".place-name").addEventListener("click", () => activate(index));
  });

  function activate(index) {
    cards.forEach((card) => card.classList.remove("active"));
    cards[index].classList.add("active");

    markers.forEach((marker) => marker.getElement()?.classList.remove("active"));

    const item = items[index];
    const marker = markerByIndex[index];
    if (marker) {
      marker.openPopup();
      marker.getElement()?.classList.add("active");
      map.setView([item.lat, item.lng], Math.max(map.getZoom(), 12), { animate: true });
    }
    cards[index].scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  function setupLanguageSwitch() {
    const topbarInner = document.querySelector(".topbar-inner");
    const nav = document.querySelector(".nav");
    const wrapper = document.createElement("div");
    wrapper.className = "language-switch";
    wrapper.setAttribute("aria-label", "Taal / Sprache");

    ["nl", "de"].forEach((code) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.language = code;
      button.textContent = code.toUpperCase();
      button.addEventListener("click", () => setLanguage(code));
      wrapper.appendChild(button);
    });

    nav.after(wrapper);
  }

  function setLanguage(code) {
    language = code;
    localStorage.setItem("site-language", code);
    const t = translations[code];
    document.documentElement.lang = code;

    const brand = document.querySelector(".brand span:last-child");
    if (brand) brand.textContent = t.brand;

    document.querySelectorAll(".nav a").forEach((anchor, index) => {
      anchor.textContent = t.nav[index];
      anchor.href = t.paths[index];
    });

    const eyebrow = document.querySelector(".eyebrow");
    const heading = document.querySelector("h1");
    const count = document.querySelector("#count");
    if (eyebrow) eyebrow.textContent = t.eyebrow[page];
    if (heading) heading.textContent = t.title[page];
    if (count) count.textContent = items.length + " " + t.count;

    document.querySelectorAll(".language-switch button").forEach((button) => {
      button.classList.toggle("active", button.dataset.language === code);
    });

    items.forEach((item, index) => {
      const card = cards[index];
      const name = code === "de" && germanNames[item.name] ? germanNames[item.name] : item.name;
      card.querySelector(".place-name").textContent = name;

      const descriptionElement = card.querySelector(".place-description");
      if (item.description) {
        descriptionElement.textContent = code === "de" && germanDescriptions[item.description]
          ? germanDescriptions[item.description]
          : item.description;
        descriptionElement.hidden = false;
      } else {
        descriptionElement.hidden = true;
      }

      const link = card.querySelector(".link");
      if (link) link.text = t.website + " ↗";

      const marker = markerByIndex[index];
      if (marker) {
        marker.setPopupContent(`<strong>${name}</strong><br>${item.travel || ""}`);
      }
    });

    document.title = t.brand + " — " + t.title[page];
  }

  setupLanguageSwitch();
  setLanguage(language);

  if (bounds.length) {
    map.fitBounds(bounds, { padding: [28, 28], maxZoom: 11 });
  } else {
    map.setView([48.15, 11.58], 8);
  }
})();
