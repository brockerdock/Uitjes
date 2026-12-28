(function () {
  const page = document.body.dataset.page;
  const items = SITE_DATA[page] || [];
  const urlLanguage = new URLSearchParams(location.search).get("lang");
  const storedLanguage = localStorage.getItem("site-language");
  const supported = (code) => code === "nl" || code === "de";
  const browserLanguage = navigator.language.toLowerCase().split("-")[0];
  let language = supported(urlLanguage) ? urlLanguage
    : supported(storedLanguage) ? storedLanguage
    : supported(browserLanguage) ? browserLanguage : "nl";

  const translations = {
    nl: {
      nav: ["Eten", "Activiteiten", "Bezoekjes"],
      paths: ["index.html", "activiteiten.html", "bezoekjes.html"],
      eyebrow: { eten: "Lokaal en in de omgeving", activiteiten: "Iets leuks doen", bezoekjes: "Musea & bezienswaardigheden" },
      title: { eten: "Eten", activiteiten: "Activiteiten", bezoekjes: "Bezoekjes" },
      count: "plekken",
      showAll: "Toon alle plekken op de kaart",
      website: "Website",
      route: "Route naar",
      newTab: "opent in nieuw tabblad",
      navigation: "Kies een pagina",
      travelNote: "De tijden zijn geschatte reistijden vanaf thuis.",
      brand: "Leuke dingen rond Hallbergmoos"
    },
    de: {
      nav: ["Essen", "Aktivitäten", "Besichtigungen"],
      paths: ["index.html", "activiteiten.html", "bezoekjes.html"],
      eyebrow: { eten: "Lokal und in der Umgebung", activiteiten: "Etwas Schönes erleben", bezoekjes: "Museen & Sehenswürdigkeiten" },
      title: { eten: "Essen", activiteiten: "Aktivitäten", bezoekjes: "Besichtigungen" },
      count: "Orte",
      showAll: "Alle Orte auf der Karte anzeigen",
      website: "Webseite",
      route: "Route zu",
      newTab: "öffnet in neuem Tab",
      navigation: "Seite wählen",
      travelNote: "Die Zeiten sind geschätzte Fahrtzeiten von zu Hause.",
      brand: "Schöne Orte rund um Hallbergmoos"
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
    "Evenementen in München": "Veranstaltungen in München",
    "Vliegveld visitor park": "Besucherpark Flughafen München",
    "rondvaartboot op het Starnberger meer": "Schifffahrt auf dem Starnberger See",
    "rondvaartboot op het Chiemmeer": "Schifffahrt auf dem Chiemsee",
    "Schaatsen in Freising": "Eislaufen in Freising",
    "Schaatsen in de Olympiapark": "Eislaufen im Olympiapark",
    "Schaatsen in de Oostpark": "Eislaufen am Ostpark",
    "Harman winkel": "Harman Geschäft",
    "Slot Schleißheim": "Schloss Schleißheim",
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
    "Uitzicht op surfers": "Blick auf Surfer",
    "Op een berg, bereikbaar met de kabelbaan": "Auf einem Berg, erreichbar mit der Seilbahn",
    "Op een eiland in de rivier de Isar": "Auf einer Insel in der Isar",
    "Beierse keuken": "Bayerische Küche",
    "Englischer Garten": "Englischer Garten",
    "Israëlisch restaurant": "Israelisches Restaurant",
    "Rondleidingen alleen van maart tot oktober.": "Führungen nur von März bis Oktober.",
    "Vaart alleen van maart tot oktober.": "Fährt nur von März bis Oktober.",
    "Wandelen langs de Isar, met grindbanken en een houten brug.": "Spaziergang an der Isar mit Kiesbänken und Holzsteg.",
    "Gezellig veganistisch café met huisgemaakt gebak.": "Gemütliches veganes Café mit hausgemachtem Kuchen.",
    "Museum over de handelsfamilies Fugger en Welser.": "Museum über die Kaufmannsfamilien Fugger und Welser.",
    "Stadscafé met ontbijt, huisgemaakt gebak en ijs.": "Stadtcafé mit Frühstück, hausgemachtem Kuchen und Eis.",
    "Beiers restaurant in Garching.": "Bayerisches Restaurant in Garching.",
    "Beiers eethuis met bier en traditionele gerechten.": "Bayerisches Wirtshaus mit Bier und traditionellen Gerichten.",
    "Thaise keuken met open keuken en avondmarktsfeer.": "Thailändische Küche mit offener Küche und Nachtmarkt-Flair.",
    "Traditionele Thaise gerechten in hartje München.": "Traditionelle thailändische Gerichte im Herzen Münchens.",
    "Thaise gerechten in Freising, ook om mee te nemen.": "Thailändische Gerichte in Freising, auch zum Mitnehmen.",
    "Café met mediterrane gerechten tussen citrusbomen.": "Café mit mediterranen Gerichten zwischen Zitrusbäumen.",
    "Schaatsen in de ijshal van Freising.": "Eislaufen in der Freisinger Eishalle.",
    "Vrij schaatsen in de SAP Garden in het Olympiapark.": "Öffentlicher Eislauf im SAP Garden im Olympiapark.",
    "Schaatsen in de buitenlucht bij het Ostpark.": "Eislaufen unter freiem Himmel am Ostpark.",
    "JBL- en Harman-audioapparatuur uitproberen in München.": "JBL- und Harman-Audiogeräte in München ausprobieren.",
    "Chinese hotpot om zelf aan tafel te bereiden.": "Chinesischer Hotpot zum Selbstgaren am Tisch.",
    "Barok paleiscomplex met een uitgestrekte slottuin.": "Barocke Schlossanlage mit weitläufigem Schlossgarten.",
    "Proeftuinen in Freising; de Sichtungsgarten is seizoensgebonden geopend.": "Versuchsgärten in Freising; der Sichtungsgarten ist saisonal geöffnet."
  };

  const addedDescriptions = {
    "Bräustüberl Weihenstephan": ["Beiers brouwhuis, bekend als geboorteplaats van obazda.", "Bayerisches Bräustüberl, bekannt als Geburtsstätte des Obazda."],
    "Hofbräuhaus Freising": ["Brouwhuis met Beiers bier en gerechten.", "Brauhaus mit bayerischem Bier und Küche."],
    "Vietnames Restaurant in Freising": ["Aziatische fusionkeuken in het centrum van Freising.", "Asiatische Fusionsküche im Zentrum von Freising."],
    "Kerstmarkt vliegveld": ["Wintermarkt tussen de luchthaventerminals.", "Wintermarkt zwischen den Flughafenterminals."],
    "Surftown": ["Surfen op kunstmatige golven in Hallbergmoos.", "Surfen auf künstlichen Wellen in Hallbergmoos."],
    "Therme Erding": ["Grootste zwembad van Duitsland.", "Deutschlands größtes Schwimmbad."],
    "Weihenstephan browerei rondleiding": ["Brouwerijbezoek met uitleg en bierproeverij.", "Brauereibesichtigung mit Führung und Bierprobe."],
    "Wandeling Jochberg": ["Bergwandeling met uitzicht op de Walchensee.", "Bergwanderung mit Blick auf den Walchensee."],
    "Wandeling Blomberg": ["Wandelen op de Blomberg bij Bad Tölz.", "Wandern am Blomberg bei Bad Tölz."],
    "De Partnachklamm (Garmisch-Paartenkirchen)": ["Wandel door een kloof langs de Partnach.", "Wanderung durch die Klamm entlang der Partnach."],
    "Tegernsee": ["Alpenmeer met wandelpaden en dorpjes aan het water.", "Alpensee mit Spazierwegen und Orten am Wasser."],
    "rondvaartboot op het Tegernmeer": ["Boottocht langs de oevers van de Tegernsee.", "Schifffahrt entlang der Ufer des Tegernsees."],
    "Zomerrodelbaan of Slee": ["Rodelplezier op de Blomberg.", "Rodelspaß am Blomberg."],
    "Skiegebied Lenggries": ["Skiën en snowboarden op het Brauneck.", "Skifahren und Snowboarden am Brauneck."],
    "Zugspitze (Top van Duitsland)": ["Kabelbaan vanaf de Eibsee naar de Zugspitze met uitzicht op de bergen.", "Seilbahn vom Eibsee zur Zugspitze mit Bergpanorama."],
    "Kristalltherme": ["Thermaalbad aan de Kochelsee met uitzicht op de Alpen.", "Thermalbad am Kochelsee mit Blick auf die Alpen."],
    "sightseeing Bus-tocht door München": ["Stadstour langs bezienswaardigheden van München.", "Stadtrundfahrt zu Münchens Sehenswürdigkeiten."],
    "Brouwerij rondleiding": ["Ontdek de Erdinger-brouwerij met bierproeverij.", "Die Erdinger Brauerei mit Bierprobe entdecken."],
    "Boulderen": ["Klimmen zonder touw in het klimcentrum Freising.", "Bouldern im Kletterzentrum Freising."],
    "rondvaartboot op het Chiemmeer": ["Boottocht over de Chiemsee en langs de eilanden.", "Schifffahrt über den Chiemsee und zu den Inseln."],
    "Boulderwelt München Ost": ["Indoor boulderen in München-Oost.", "Indoor-Bouldern in München-Ost."],
    "Vliegveld visitor park": ["Vliegtuigen kijken vanaf de bezoekersheuvel.", "Flugzeuge vom Besucherhügel aus beobachten."],
    "Bauernhausmuseum Erding": ["Openluchtmuseum met historische boerderijen; open van Pasen tot eind oktober op zaterdag, zondag en feestdagen.", "Freilichtmuseum mit historischen Bauernhäusern; von Ostern bis Ende Oktober an Samstagen, Sonn- und Feiertagen geöffnet."],
    "pep Einkaufscenter Neuperlach": ["Winkelcentrum in Neuperlach met winkels, cafés en restaurants.", "Einkaufszentrum in Neuperlach mit Geschäften, Cafés und Restaurants."],
    "Riem Arcaden": ["Winkelcentrum in Messestadt Riem met winkels en een foodcourt.", "Einkaufszentrum in der Messestadt Riem mit Geschäften und Foodcourt."],
    "Olympia-Einkaufszentrum": ["Winkelcentrum in München-Moosach met winkels en eetgelegenheden.", "Einkaufszentrum in München-Moosach mit Geschäften und Gastronomie."],
    "Schafhof Freising": ["Kunsttentoonstellingen en een café in een voormalige koninklijke schaapsstal.", "Kunstausstellungen und ein Café in einem ehemaligen königlichen Schafstall."],
    "Müllersches Volksbad": ["Jugendstilzwembad met een Romeins-Iers stoombad aan de Isar.", "Jugendstilbad mit römisch-irischem Dampfbad an der Isar."],
    "Volkssternwarte München": ["Rondleiding met planetarium en bij helder weer uitzicht door telescopen.", "Führung mit Planetarium und bei klarem Himmel Blick durch Teleskope."],
    "Lasertag LaserZone": ["Indoor lasergamen in Garching bij München.", "Indoor-Lasertag in Garching bei München."],
    "Evenementen in München": ["Overzicht van concerten, theater en andere evenementen op verschillende locaties.", "Übersicht über Konzerte, Theater und weitere Veranstaltungen an verschiedenen Orten."],
    "Escape Room": ["Samen raadsels oplossen in een escaperoom in Neufahrn.", "Gemeinsam Rätsel in einem Escape Room in Neufahrn lösen."],
    "BMW Wereld": ["BMW-voertuigen en tentoonstellingen bij het Olympiapark.", "BMW-Fahrzeuge und Ausstellungen am Olympiapark."],
    "BMW Museum": ["De geschiedenis van BMW op twee en vier wielen.", "BMW-Geschichte auf zwei und vier Rädern."],
    "Motorwelt München": ["Historische en bijzondere auto's in een voormalige treinhal.", "Historische und besondere Autos in einer ehemaligen Lokhalle."],
    "Deutsches Museum": ["Museum over natuurwetenschap en techniek op de Museumsinsel.", "Museum für Naturwissenschaft und Technik auf der Museumsinsel."],
    "Deutsches Museum - Verkehrszentrum": ["Museum over verkeer en mobiliteit in historische tentoonstellingshallen.", "Museum für Verkehr und Mobilität in historischen Messehallen."],
    "Museum Erding": ["Archeologische vondsten uit de regio, waaronder Romeinse voorwerpen.", "Archäologische Funde aus der Region, darunter römische Fundstücke."],
    "ESO Supernova Planetarium": ["Planetarium en interactieve tentoonstelling over sterrenkunde.", "Planetarium und interaktive Ausstellung über Astronomie."],
    "Archäologische Staatssammlung München": ["Archeologische vondsten uit Beieren, van de steentijd tot later.", "Archäologische Funde aus Bayern von der Steinzeit bis in spätere Epochen."],
    "MVG Museum": ["Historische trams en bussen in een oude werkplaats; alleen op geselecteerde dagen geopend.", "Historische Trambahnen und Busse in einer alten Werkstatt; nur an ausgewählten Tagen geöffnet."],
    "Kelten Römer Museum Manching": ["Keltische en Romeinse vondsten, waaronder twee Romeinse schepen.", "Keltische und römische Funde, darunter zwei römische Schiffe."],
    "Domberg Freising": ["Kathedraal en historische gebouwen op de Domberg.", "Dom und historische Gebäude auf dem Freisinger Domberg."],
    "Musea in München": ["Een overzicht van musea in München.", "Eine Übersicht über Münchens Museen."],
    "Kerstmarkten in München": ["Een overzicht van kerstmarkten in de stad.", "Eine Übersicht der Weihnachtsmärkte in der Stadt."],
    "Slot Neuschwanstein": ["Sprookjesachtig kasteel van koning Ludwig II.", "Märchenschloss von König Ludwig II."],
    "Slot Hohenschwangau": ["Koninklijk kasteel boven de Alpsee.", "Königliches Schloss oberhalb des Alpsees."],
    "Stadion van Bayern München met Museum": ["Voetbalstadion met rondleidingen en het FC Bayern Museum.", "Fußballstadion mit Führungen und FC Bayern Museum."],
    "Olympiapark": ["Olympisch park met meer en wandelpaden.", "Olympiapark mit See und Spazierwegen."],
    "Olympiatoren München": ["Uitzichttoren met panorama over München.", "Aussichtsturm mit Panoramablick über München."],
    "Audi Forum Ingolstadt": ["Audi-museum en mogelijkheden voor fabrieksrondleidingen.", "Audi-Museum und Möglichkeiten für Werksführungen."],
    "Flugwerft Schleißheim": ["Luchtvaartmuseum met vliegtuigen en motoren.", "Luftfahrtmuseum mit Flugzeugen und Triebwerken."],
    "Flugwerft Schleissheim": ["Luchtvaartmuseum met vliegtuigen en motoren.", "Luftfahrtmuseum mit Flugzeugen und Triebwerken."],
    "Münchner Dom (Frauenkirche)": ["Gotische kathedraal met kenmerkende tweelingtorens.", "Gotische Kathedrale mit markanten Zwillingstürmen."],
    "Slot Nymphenburg": ["Barok paleis met uitgestrekt paleispark.", "Barockschloss mit weitläufigem Schlosspark."],
    "Synagoge": ["De Ohel-Jakob-synagoge aan de Sankt-Jakobs-Platz.", "Die Ohel-Jakob-Synagoge am Sankt-Jakobs-Platz."],
    "KZ Dachau herdenking": ["Herdenkingsplaats op het voormalige concentratiekamp.", "Gedenkstätte auf dem Gelände des ehemaligen Konzentrationslagers."],
    "MTU Museum (Maar 3 dagen geopend per jaar)": ["Museum over vliegtuigmotoren en de geschiedenis van MTU.", "Museum für Flugtriebwerke und MTU-Geschichte."],
    "Slot Herrenchiemsee": ["Paleis van Ludwig II op een eiland in de Chiemsee.", "Schloss Ludwigs II. auf einer Insel im Chiemsee."],
    "Formula 1 tentoonstelling": ["Racewagens, verhalen en interactieve Formule 1-exposities.", "Rennwagen, Geschichten und interaktive Formel-1-Exponate."],
    "Viktualienmarkt": ["Historische levensmiddelenmarkt in het centrum van München.", "Historischer Lebensmittelmarkt in der Münchner Innenstadt."],
    "Münchner Residenz": ["Voormalig koninklijk paleis met museum en schatkamer.", "Ehemaliges Königsschloss mit Museum und Schatzkammer."]
  };

  const list = document.querySelector("#place-list");
  const mapElement = document.querySelector("#map");
  const mapPanel = document.querySelector(".map-panel");
  const topbar = document.querySelector(".topbar");
  const stackedLayout = window.matchMedia("(max-width: 980px)");
  const map = L.map(mapElement, { scrollWheelZoom: false, zoomSnap: 0 });

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  const markers = [];
  const markerByIndex = {};
  const cards = [];
  const bounds = [];
  let isProgrammaticMove = false;
  map.on("moveend", () => { isProgrammaticMove = false; });

  items.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "place-card";
    card.dataset.index = index;

    card.innerHTML = `
      <div class="place-heading">
        <div class="place-number">${index + 1}</div>
        <button class="place-name" type="button"></button>
      </div>
      <p class="place-note"></p>
      <p class="place-description"></p>
      <div class="place-actions">
        ${item.travel ? `<span class="travel">${item.travel}</span>` : ""}
        ${item.url ? `<a class="link" href="${item.url}" target="_blank" rel="noopener noreferrer"></a>` : ""}
      </div>
    `;
    if (item.travel) {
      if (Number.isFinite(item.lat) && Number.isFinite(item.lng)) {
        const route = new URL("https://www.google.com/maps/dir/");
        route.search = new URLSearchParams({
          api: "1",
          origin: "48.31921916986319,11.745319595129777",
          destination: `${item.lat},${item.lng}`,
          travelmode: "driving"
        });
        const link = document.createElement("a");
        link.className = "travel";
        link.href = route.href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = item.travel;
        card.querySelector(".travel").replaceWith(link);
      } else {
        console.warn("Missing coordinates for travel route:", item.name);
      }
    }
    list.appendChild(card);
    cards.push(card);

    if (item.lat !== null && item.lng !== null) {
      const icon = L.divIcon({
        className: "custom-marker",
        html: `<span class="marker-badge">${index + 1}</span>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
        popupAnchor: [0, -10]
      });
      const marker = L.marker([item.lat, item.lng], { icon }).bindPopup("", { autoPan: false });
      marker.on("add", () => {
        marker.getElement().addEventListener("pointerenter", (event) => {
          if (!isProgrammaticMove && event.pointerType !== "touch" && event.buttons === 0) {
            scrollToCard(index, "auto");
          }
        });
      });
      marker.addTo(map);
      markers.push(marker);
      markerByIndex[index] = marker;
      bounds.push([item.lat, item.lng]);
      marker.on("click", () => activate(index));
      marker.on("mouseover", () => {
        highlightMarker(index, true);
        card.classList.add("marker-hovered");
      });
      marker.on("mouseout", () => {
        highlightMarker(index, false);
        card.classList.remove("marker-hovered");
      });
    }

    card.addEventListener("click", (event) => {
      if (!event.target.closest("a")) activate(index);
    });
    card.addEventListener("mouseenter", () => highlightMarker(index, true));
    card.addEventListener("mouseleave", () => highlightMarker(index, false));
  });

  function highlightMarker(index, highlight) {
    const marker = markerByIndex[index];
    if (marker) {
      marker.getElement()?.classList.toggle("hovered", highlight);
      marker.setZIndexOffset(highlight ? 1000 : 0);
    }
  }

  function scrollToCard(index, behavior) {
    const card = cards[index].getBoundingClientRect();
    if (stackedLayout.matches) {
      const visibleTop = topbar.getBoundingClientRect().height + mapPanel.getBoundingClientRect().height + 16;
      if (card.top < visibleTop || card.bottom > window.innerHeight) {
        window.scrollBy({ top: card.top - visibleTop, behavior });
      }
    } else {
      const panel = list.getBoundingClientRect();
      if (card.top < panel.top || card.bottom > panel.bottom) {
        list.scrollTo({ top: list.scrollTop + card.top - panel.top - 4, behavior });
      }
    }
  }

  function activate(index) {
    cards.forEach((card) => card.classList.remove("active"));
    cards[index].classList.add("active");

    markers.forEach((marker) => marker.getElement()?.classList.remove("active"));

    const item = items[index];
    const marker = markerByIndex[index];
    if (marker) {
      marker.openPopup();
      marker.getElement()?.classList.add("active");
      isProgrammaticMove = true;
      map.flyTo([item.lat, item.lng], Math.max(map.getZoom(), 12), { duration: 1 });
    } else {
      map.closePopup();
    }
    scrollToCard(index, "smooth");
  }

  function updateNavigation() {
    const topbar = document.querySelector(".topbar-inner");
    const nav = topbar.querySelector(".nav");
    const brand = topbar.querySelector(".brand");
    const languageSwitch = topbar.querySelector(".language-switch");
    const style = getComputedStyle(topbar);
    const available = topbar.clientWidth
      - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
      - 2 * parseFloat(style.columnGap)
      - brand.getBoundingClientRect().width
      - languageSwitch.getBoundingClientRect().width
      - parseFloat(getComputedStyle(languageSwitch).marginLeft);
    topbar.classList.toggle("compact-nav", nav.scrollWidth > available);
    document.documentElement.style.setProperty("--topbar-height", `${topbar.parentElement.getBoundingClientRect().height}px`);
  }

  function setupLanguageSwitch() {
    const topbarInner = document.querySelector(".topbar-inner");
    const nav = document.querySelector(".nav");
    const select = document.createElement("select");
    select.className = "nav-select";
    nav.querySelectorAll("a").forEach(() => select.add(new Option()));
    select.addEventListener("change", () => {
      location.href = select.value;
    });
    const wrapper = document.createElement("div");
    wrapper.className = "language-switch";
    wrapper.setAttribute("aria-label", "Taal / Sprache");

    ["nl", "de"].forEach((code) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.language = code;
      button.textContent = code.toUpperCase();
      button.addEventListener("click", () => {
        localStorage.setItem("site-language", code);
        const url = new URL(location.href);
        if (url.searchParams.has("lang")) {
          url.searchParams.set("lang", code);
          if (location.protocol === "file:") {
            location.href = url.href;
            return;
          }
          history.replaceState(null, "", url);
        }
        setLanguage(code);
      });
      wrapper.appendChild(button);
    });

    nav.after(select, wrapper);
    new ResizeObserver(updateNavigation).observe(topbarInner);
  }

  function setLanguage(code) {
    language = code;
    const t = translations[code];
    document.documentElement.lang = code;

    const languageQuery = supported(new URLSearchParams(location.search).get("lang")) ? `?lang=${code}` : "";
    const brandLink = document.querySelector(".brand");
    const brand = brandLink?.querySelector("span:last-child");
    if (brand) brand.textContent = t.brand;
    if (brandLink) brandLink.href = t.paths[0] + languageQuery;

    const select = document.querySelector(".nav-select");
    select.setAttribute("aria-label", t.navigation);
    document.querySelectorAll(".nav a").forEach((anchor, index) => {
      anchor.textContent = t.nav[index];
      anchor.href = t.paths[index] + languageQuery;
      select.options[index].textContent = t.nav[index];
      select.options[index].value = anchor.href;
      select.options[index].selected = anchor.classList.contains("active");
    });
    updateNavigation();

    const eyebrow = document.querySelector(".eyebrow");
    const heading = document.querySelector("h1");
    const count = document.querySelector("#count");
    if (eyebrow) eyebrow.textContent = t.eyebrow[page];
    if (heading) heading.textContent = t.title[page];
    if (count) {
      count.textContent = items.length + " " + t.count;
      count.setAttribute("aria-label", `${count.textContent} — ${t.showAll}`);
      count.title = t.showAll;
    }
    document.querySelector(".travel-note").textContent = t.travelNote;

    document.querySelectorAll(".language-switch button").forEach((button) => {
      button.classList.toggle("active", button.dataset.language === code);
    });

    items.forEach((item, index) => {
      const card = cards[index];
      const name = code === "de" && germanNames[item.name] ? germanNames[item.name] : item.name;
      const notes = [];
      const displayName = item.name === "Münchner Dom (Frauenkirche)"
        ? name
        : name.replace(/\s*\(([^()]*)\)/g, (_, note) => {
            notes.push(note.trim());
            return "";
          }).trim();
      card.querySelector(".place-name").textContent = displayName;
      const noteElement = card.querySelector(".place-note");
      noteElement.textContent = notes.join(" · ");
      noteElement.hidden = notes.length === 0;

      const descriptionElement = card.querySelector(".place-description");
      const description = item.description
        ? (code === "de" && germanDescriptions[item.description] ? germanDescriptions[item.description] : item.description)
        : addedDescriptions[item.name]?.[code === "de" ? 1 : 0];
      if (description) {
        descriptionElement.textContent = description;
        descriptionElement.hidden = false;
      } else {
        descriptionElement.hidden = true;
      }

      const link = card.querySelector(".link");
      if (link) link.text = t.website + " ↗";

      const travel = card.querySelector(".travel");
      if (travel?.tagName === "A") {
        travel.setAttribute("aria-label", `${t.route} ${displayName}, ${item.travel}, Google Maps (${t.newTab})`);
      }

      const marker = markerByIndex[index];
      if (marker) {
        const popup = document.createElement("div");
        const title = document.createElement("strong");
        title.textContent = displayName;
        popup.append(title, document.createElement("br"));
        if (travel) {
          const popupTravel = travel.cloneNode(true);
          popupTravel.className = "popup-travel";
          popup.append(popupTravel);
        }
        marker.setPopupContent(popup);
      }
    });

    document.title = t.brand + " — " + t.title[page];
  }

  setupLanguageSwitch();
  setLanguage(language);

  function fitAllPlaces() {
    if (bounds.length) {
      map.fitBounds(bounds, { padding: [12, 12], animate: false });
    } else {
      map.setView([48.15, 11.58], 8, { animate: false });
    }
  }

  function showAllPlaces() {
    map.closePopup();
    cards.forEach((card) => card.classList.remove("active"));
    markers.forEach((marker) => marker.getElement()?.classList.remove("active"));
    isProgrammaticMove = true;
    if (bounds.length) {
      map.flyToBounds(bounds, { padding: [12, 12], duration: 1 });
    } else {
      map.flyTo([48.15, 11.58], 8, { duration: 1 });
    }
  }

  document.querySelector("#count").addEventListener("click", showAllPlaces);
  fitAllPlaces();
})();
