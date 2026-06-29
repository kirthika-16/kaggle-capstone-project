// Aidlink AI - Emergency Response & Disaster Assistant
// Core Logic & Interaction

// --- INITIAL STATE & DATA CONFIGURATION ---
const DEFAULT_COORDINATES = [13.0827, 80.2707]; // Chennai Center

// Preloaded mock data if localStorage is empty
const MOCK_SHELTERS = [
    { name: "Stadium Shelter", lat: 13.0850, lng: 80.2800, description: "Food, water, and medical aid available.", type: "shelter" },
    { name: "East Shelter", lat: 13.0780, lng: 80.2900, description: "Capacity: 500 people. Clean water needed.", type: "shelter" },
    { name: "North Arena", lat: 13.1000, lng: 80.2600, description: "Fully operational shelter, accepts pets.", type: "shelter" }
];

const MOCK_HAZARDS = [
    { name: "Route 4 Bridge Blocked", lat: 13.0900, lng: 80.2700, description: "Bridge structurally compromised due to heavy flood water.", type: "road" },
    { name: "Central Clinic Emergency Station", lat: 13.0800, lng: 80.2750, description: "Urgent medical supplies and doctor on-site.", type: "medical" }
];

const TRANSLATIONS = {
    en: {
        title: "Aidlink <span>AI</span>",
        systemActive: "System Active",
        alertLabel: "ALERT",
        liveMap: "Live Crisis Map",
        showingLocal: "Showing Local Area",
        assistantTitle: "Crisis AI Assistant",
        sosTitle: "SOS & Hazard Reporter",
        incType: "Incident Type",
        incDesc: "Details & Situation",
        incLoc: "Location Coordinates (Click map to autofill)",
        btnSubmit: "Broadcast SOS Report",
        familyTitle: "Family Safety Check-In",
        btnAddFam: "Add",
        checklistTitle: "Crisis Survival Checklists",
        lblChecklist: "Select Emergency Type",
        progressText: "Preparation Progress",
        volunteerTitle: "Volunteer Hub",
        btnJoinNetwork: "Join Responder Network",
        supplyTitle: "Emergency Supply Donation & Inventory",
        supplySub: "Directly pledge supplies for shelters",
        suggestShelter: "Where are shelters?",
        suggestFlood: "Survive a flood",
        suggestMedical: "Medical emergency help",
        suggestCyclone: "Cyclone safety kit",
        placeholderInput: "Ask about safety, shelters, road closures...",
        placeholderName: "Your Name",
        placeholderFamName: "Name",
        placeholderFamRel: "Relation (e.g. Son)",
        placeholderDesc: "E.g., Water rising rapidly over road surface..."
    },
    es: {
        title: "Aidlink <span>IA</span>",
        systemActive: "Sistema Activo",
        alertLabel: "ALERTA",
        liveMap: "Mapa de Crisis en Vivo",
        showingLocal: "Mostrando Área Local",
        assistantTitle: "Asistente IA de Crisis",
        sosTitle: "SOS y Reporte de Peligros",
        incType: "Tipo de Incidente",
        incDesc: "Detalles y Situación",
        incLoc: "Coordenadas de Ubicación (Clic en mapa)",
        btnSubmit: "Transmitir Informe SOS",
        familyTitle: "Control de Seguridad Familiar",
        btnAddFam: "Añadir",
        checklistTitle: "Listas de Supervivencia",
        lblChecklist: "Seleccionar Tipo de Emergencia",
        progressText: "Progreso de Preparación",
        volunteerTitle: "Centro de Voluntarios",
        btnJoinNetwork: "Unirse a la Red de Respuesta",
        supplyTitle: "Donación e Inventario de Suministros",
        supplySub: "Comprometa suministros directamente para refugios",
        suggestShelter: "¿Dónde hay refugios?",
        suggestFlood: "Sobrevivir a inundación",
        suggestMedical: "Ayuda médica de emergencia",
        suggestCyclone: "Kit de ciclón",
        placeholderInput: "Pregunte sobre seguridad, refugios, cierres...",
        placeholderName: "Tu Nombre",
        placeholderFamName: "Nombre",
        placeholderFamRel: "Relación (ej. Hijo)",
        placeholderDesc: "Ej., El agua sube rápidamente en la carretera..."
    },
    hi: {
        title: "लाइफब्रिज <span>AI</span>",
        systemActive: "प्रणाली सक्रिय",
        alertLabel: "चेतावनी",
        liveMap: "लाइव संकट मानचित्र",
        showingLocal: "स्थानीय क्षेत्र दिख रहा है",
        assistantTitle: "संकट एआई सहायक",
        sosTitle: "एसओएस और संकट रिपोर्टर",
        incType: "घटना का प्रकार",
        incDesc: "विवरण और स्थिति",
        incLoc: "स्थान निर्देशांक (मानचित्र पर क्लिक करें)",
        btnSubmit: "एसओएस रिपोर्ट प्रसारित करें",
        familyTitle: "परिवार सुरक्षा चेक-इन",
        btnAddFam: "जोड़ें",
        checklistTitle: "संकट जीवन रक्षा चेकलिस्ट",
        lblChecklist: "आपातकालीन प्रकार चुनें",
        progressText: "तैयारी की प्रगति",
        volunteerTitle: "स्वयंसेवक केंद्र",
        btnJoinNetwork: "प्रतिक्रिया नेटवर्क में शामिल हों",
        supplyTitle: "आपातकालीन आपूर्ति दान और सूची",
        supplySub: "आश्रयों के लिए सीधे आपूर्ति का संकल्प लें",
        suggestShelter: "आश्रय कहाँ हैं?",
        suggestFlood: "बाढ़ से बचें",
        suggestMedical: "चिकित्सा आपातकालीन सहायता",
        suggestCyclone: "चक्रवात सुरक्षा किट",
        placeholderInput: "सुरक्षा, आश्रय, सड़क बंद होने के बारे में पूछें...",
        placeholderName: "आपका नाम",
        placeholderFamName: "नाम",
        placeholderFamRel: "संबंध (जैसे बेटा)",
        placeholderDesc: "जैसे, सड़क पर पानी तेजी से बढ़ रहा है..."
    }
};

const CHECKLISTS = {
    flood: [
        "Move valuables and electrical items to higher levels",
        "Turn off main gas line and electricity switches",
        "Prepare clean drinking water (at least 3 gallons per person)",
        "Charge power banks, phones, and emergency flashlights",
        "Locate evacuation route and nearest designated shelter"
    ],
    cyclone: [
        "Secure outdoor items, loose roofing sheets, or doors",
        "Prepare waterproof bag with essential medicines, ID copy, cash",
        "Stock dry non-perishable canned food for 3 days",
        "Board or tape large glass window panes to prevent shattering",
        "Verify emergency radio works and has fresh spare batteries"
    ],
    earthquake: [
        "Identify structural safe spots under heavy wood tables or frames",
        "Secure tall bookcases, shelves, and water heaters to wall studs",
        "Clear escape exits of heavy clutter or swinging items",
        "Keep sturdy closed-toe shoes and flashlight near beds",
        "Know exact location of emergency utility shut-off valves"
    ]
};

const MOCK_VOLUNTEER_TASKS = [
    { id: 1, title: "Deliver Water to East Shelter", skill: "Supply Logistics", status: "open", description: "Transport 20 cases of fresh bottled water from central depot to East Shelter." },
    { id: 2, title: "First Aid Support at Central Clinic", skill: "Medical Assistance", status: "open", description: "Assist medical team with basic triage and bandaging." },
    { id: 3, title: "Clear Debris on Stadium Road", skill: "Rescue Operations", status: "open", description: "Clear fallen tree trunks blocking access route for rescue vehicles." }
];

// --- WEB APP STATE MANAGEMENT ---
let map;
let mapMarkers = [];
let language = localStorage.getItem("al_language") || "en";
let familyMembers = JSON.parse(localStorage.getItem("al_family")) || [
    { name: "Sarah Miller", relation: "Mother", status: "safe" },
    { name: "John Miller", relation: "Brother", status: "unknown" }
];
let userIncidents = JSON.parse(localStorage.getItem("al_incidents")) || [];
let checklistProgress = JSON.parse(localStorage.getItem("al_checklist")) || {};
let volunteers = JSON.parse(localStorage.getItem("al_volunteers")) || [];
let volunteerTasks = JSON.parse(localStorage.getItem("al_vol_tasks")) || MOCK_VOLUNTEER_TASKS;
let supplyInventory = JSON.parse(localStorage.getItem("al_supplies")) || {
    water: { current: 1250, target: 2000, color: "#3b82f6" },
    food: { current: 420, target: 1000, color: "#ef4444" },
    med: { current: 110, target: 300, color: "#10b981" },
    blanket: { current: 240, target: 500, color: "#a855f7" }
};

// --- INITIALIZE APPLICATION ---
document.addEventListener("DOMContentLoaded", () => {
    initLanguage();
    initMap();
    renderFamilyList();
    renderChecklist();
    renderVolunteerTasks();
    renderSupplies();
    setupEventListeners();
});

// --- TRANSLATION AND LANGUAGE ROUTINES ---
function initLanguage() {
    document.getElementById("langSelector").value = language;
    updateDOMTranslations();
}

function updateDOMTranslations() {
    const t = TRANSLATIONS[language];
    if (!t) return;

    // Direct Text Content updates
    document.getElementById("appHeaderTitle").innerHTML = t.title;
    document.getElementById("statusText").textContent = t.systemActive;
    document.getElementById("tickerTitle").textContent = t.alertLabel;
    document.getElementById("mapCardTitle").innerHTML = `<i class="fa-solid fa-map-location-dot"></i> ${t.liveMap}`;
    document.getElementById("mapStatusText").textContent = t.showingLocal;
    document.getElementById("chatCardTitle").innerHTML = `<i class="fa-solid fa-robot"></i> ${t.assistantTitle}`;
    document.getElementById("reportCardTitle").innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> ${t.sosTitle}`;
    document.getElementById("lblIncidentType").textContent = t.incType;
    document.getElementById("lblIncidentDesc").textContent = t.incDesc;
    document.getElementById("lblIncidentLoc").textContent = t.incLoc;
    document.getElementById("btnSubmitIncident").innerHTML = `<i class="fa-solid fa-satellite-dish"></i> ${t.btnSubmit}`;
    document.getElementById("familyCardTitle").innerHTML = `<i class="fa-solid fa-users"></i> ${t.familyTitle}`;
    document.getElementById("btnAddFamily").innerHTML = `<i class="fa-solid fa-plus"></i> ${t.btnAddFam}`;
    document.getElementById("checklistCardTitle").innerHTML = `<i class="fa-solid fa-square-check"></i> ${t.checklistTitle}`;
    document.getElementById("lblChecklistSelect").textContent = t.lblChecklist;
    document.getElementById("checklistProgressText").textContent = t.progressText;
    document.getElementById("volunteerCardTitle").innerHTML = `<i class="fa-solid fa-handshake-angle"></i> ${t.volunteerTitle}`;
    document.getElementById("btnRegisterVolunteer").innerHTML = `<i class="fa-solid fa-user-plus"></i> ${t.btnJoinNetwork}`;
    document.getElementById("supplyCardTitle").innerHTML = `<i class="fa-solid fa-boxes-stacked"></i> ${t.supplyTitle}`;
    document.getElementById("supplySubText").textContent = t.supplySub;

    // Chat suggestions
    document.getElementById("suggestShelter").textContent = t.suggestShelter;
    document.getElementById("suggestFlood").textContent = t.suggestFlood;
    document.getElementById("suggestMedical").textContent = t.suggestMedical;
    document.getElementById("suggestCyclone").textContent = t.suggestCyclone;

    // Placeholders
    document.getElementById("chatInput").placeholder = t.placeholderInput;
    document.getElementById("volunteerName").placeholder = t.placeholderName;
    document.getElementById("familyName").placeholder = t.placeholderFamName;
    document.getElementById("familyRelation").placeholder = t.placeholderFamRel;
    document.getElementById("incidentDescription").placeholder = t.placeholderDesc;
}

// --- MAP FUNCTIONS ---
function initMap() {
    // Create Leaflet Map centered on Chennai with dark basemap tiles
    map = L.map('map').setView(DEFAULT_COORDINATES, 13);
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
    }).addTo(map);

    // Initial preloaded markers
    MOCK_SHELTERS.forEach(shelter => addCustomMarker(shelter));
    MOCK_HAZARDS.forEach(hazard => addCustomMarker(hazard));

    // Restore user reported incidents from localStorage
    userIncidents.forEach(incident => addCustomMarker(incident));

    // Listen to Map Clicks for coordinates auto-fill
    map.on('click', (e) => {
        const lat = e.latlng.lat.toFixed(6);
        const lng = e.latlng.lng.toFixed(6);
        document.getElementById("incidentLocation").value = `${lat}, ${lng}`;
    });
}

function addCustomMarker(item) {
    let color = "#3b82f6";
    let iconHTML = `<i class="fa-solid fa-circle-question"></i>`;
    
    if (item.type === "shelter") {
        color = "#10b981"; // Safe Green
        iconHTML = `<i class="fa-solid fa-tent"></i>`;
    } else if (item.type === "road") {
        color = "#ef4444"; // Danger Red
        iconHTML = `<i class="fa-solid fa-road-barrier"></i>`;
    } else if (item.type === "medical") {
        color = "#3b82f6"; // Medical Blue
        iconHTML = `<i class="fa-solid fa-square-plus"></i>`;
    } else if (item.type === "flood") {
        color = "#60a5fa"; // Water Light Blue
        iconHTML = `<i class="fa-solid fa-house-tsunami"></i>`;
    } else if (item.type === "hazard") {
        color = "#f59e0b"; // Warning Amber
        iconHTML = `<i class="fa-solid fa-triangle-exclamation"></i>`;
    }

    const customIcon = L.divIcon({
        className: 'custom-leaflet-marker',
        html: `<div style="background-color: ${color}; width: 36px; height: 36px; border-radius: 50%; border: 3px solid rgba(255,255,255,0.8); display:flex; align-items:center; justify-content:center; color: white; font-size:16px; box-shadow: 0 0 10px rgba(0,0,0,0.5);">${iconHTML}</div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
        popupAnchor: [0, -18]
    });

    const marker = L.marker([item.lat, item.lng], { icon: customIcon }).addTo(map);
    marker.bindPopup(`
        <div style="font-family: 'Outfit', sans-serif;">
            <strong style="color:${color}; font-size: 1.1em; display:block; margin-bottom: 4px;">${item.name}</strong>
            <span style="font-size:0.9em; color:#cbd5e1;">${item.description}</span>
        </div>
    `);
    mapMarkers.push(marker);
}

// --- INCIDENT REPORTING & SOS ---
function submitIncident() {
    const typeSelect = document.getElementById("incidentType");
    const descInput = document.getElementById("incidentDescription");
    const locInput = document.getElementById("incidentLocation");

    if (!descInput.value || !locInput.value) {
        alert("Please provide descriptions and coordinates by clicking on the map.");
        return;
    }

    const coords = locInput.value.split(",").map(val => parseFloat(val.trim()));
    if (coords.length !== 2 || isNaN(coords[0]) || isNaN(coords[1])) {
        alert("Invalid coordinate values. Make sure it matches 'latitude, longitude' format.");
        return;
    }

    // Prepare new incident object
    const newIncident = {
        name: `${typeSelect.options[typeSelect.selectedIndex].text.split(" ").slice(1).join(" ")} Report`,
        lat: coords[0],
        lng: coords[1],
        description: descInput.value,
        type: typeSelect.value
    };

    // Store in state & storage
    userIncidents.push(newIncident);
    localStorage.setItem("al_incidents", JSON.stringify(userIncidents));

    // Render on Map
    addCustomMarker(newIncident);

    // Pan map to new report
    map.setView([newIncident.lat, newIncident.lng], 14);

    // Update Live Ticker
    prependTickerAlert(`🚨 SOS REPORT: ${newIncident.name} - "${newIncident.description}" near [${newIncident.lat.toFixed(4)}, ${newIncident.lng.toFixed(4)}]`);

    // Reset inputs
    descInput.value = "";
    locInput.value = "";

    // Mock Chat response confirming SOS broadcast
    appendChatMessage("bot", `📢 SOS Broadcast complete. Your emergency hazard pin has been successfully plotted on the crisis coordinate grid. Local disaster teams have been notified.`);
}

function prependTickerAlert(message) {
    const ticker = document.getElementById("alertsTicker");
    const span = document.createElement("span");
    span.textContent = message + "   ";
    ticker.prepend(span);
}

// --- CRISIS AI ASSISTANT CHATBOT ---
function handleChatSubmit() {
    const chatInput = document.getElementById("chatInput");
    const query = chatInput.value.trim();
    if (!query) return;

    appendChatMessage("user", query);
    chatInput.value = "";

    // Show bot typing reply
    setTimeout(() => {
        const botResponse = generateAIResponse(query);
        appendChatMessage("bot", botResponse);
    }, 500);
}

function appendChatMessage(sender, text) {
    const chatHistory = document.getElementById("chatHistory");
    const msg = document.createElement("div");
    msg.className = `chat-message ${sender}`;
    msg.textContent = text;
    chatHistory.appendChild(msg);
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

function generateAIResponse(query) {
    const q = query.toLowerCase();
    
    // Keyword Matching
    if (q.includes("shelter")) {
        return `🏠 NEAREST SHELTERS:\n1. Stadium Shelter (13.0850, 80.2800) - Open, supplies on site.\n2. East Shelter (13.0780, 80.2900) - Active but needs water.\n3. North Arena (13.1000, 80.2600) - Pet friendly.`;
    }
    if (q.includes("flood")) {
        return `🌊 FLOOD SURVIVAL INSTRUCTIONS:\n- Elevate electronics and files above floor level.\n- Turn off house mains for electricity/gas.\n- Avoid driving or wading through moving water (6 inches can sweep you away).\n- Keep clean drinking water stored and listen to radio frequency updates.`;
    }
    if (q.includes("medical") || q.includes("injur") || q.includes("hurt") || q.includes("cpr")) {
        return `🚑 MEDICAL GUIDANCE:\n- First Aid Hub: Central Clinic Emergency Station (13.0800, 80.2750).\n- Critical rescue or medical triage dispatch: Call 108/911 immediately.\n- Keep wound clean, apply pressure to direct bleeding, elevate limbs, and keep patients warm.`;
    }
    if (q.includes("cyclone") || q.includes("wind") || q.includes("storm")) {
        return `🌀 CYCLONE PREP STEPS:\n- Secure loose windows, metal sheets, and garden furniture.\n- Charge all batteries, power banks, and backup radios.\n- Store food supplies that don't require gas stove cooking.\n- Shelter in central rooms away from external glass panes.`;
    }
    if (q.includes("earthquake") || q.includes("shake")) {
        return `🏢 EARTHQUAKE ACTIONS:\n- DROP, COVER, and HOLD under sturdy tables immediately.\n- Stay away from outer windows and brick walls.\n- Expect strong aftershocks. If outdoors, move to open clearings.`;
    }
    if (q.includes("water") || q.includes("food") || q.includes("supply")) {
        return `📦 SUPPLIES INFORMATION:\n- You can track current shelter supplies in the Inventory panel below.\n- To donate or pledge fresh water, medical kits, blankets, or food, click the donation action buttons.`;
    }

    return `ℹ️ Aidlink Emergency Center: I recognize your search parameters. Please contact local responders directly for critical search and rescue missions. For specific tips, query "shelters", "flood safety", "medical triage", or "cyclone kit".`;
}

// --- FAMILY CHECK-IN SYSTEM ---
function renderFamilyList() {
    const list = document.getElementById("familyList");
    list.innerHTML = "";

    familyMembers.forEach((member, index) => {
        const item = document.createElement("div");
        item.className = "family-member";
        
        let badgeClass = "status-unknown";
        if (member.status === "safe") badgeClass = "status-safe";
        if (member.status === "danger") badgeClass = "status-danger";

        item.innerHTML = `
            <div class="family-info">
                <span class="family-name">${member.name}</span>
                <span class="family-relation">${member.relation}</span>
            </div>
            <span class="family-status-badge ${badgeClass}" onclick="cycleFamilyStatus(${index})">${member.status}</span>
        `;
        list.appendChild(item);
    });
}

function addFamilyMember() {
    const nameInput = document.getElementById("familyName");
    const relationInput = document.getElementById("familyRelation");

    if (!nameInput.value || !relationInput.value) return;

    familyMembers.push({
        name: nameInput.value,
        relation: relationInput.value,
        status: "unknown"
    });

    localStorage.setItem("al_family", JSON.stringify(familyMembers));
    renderFamilyList();

    nameInput.value = "";
    relationInput.value = "";
}

function cycleFamilyStatus(index) {
    const statuses = ["unknown", "safe", "danger"];
    let currIdx = statuses.indexOf(familyMembers[index].status);
    let nextIdx = (currIdx + 1) % statuses.length;
    familyMembers[index].status = statuses[nextIdx];

    localStorage.setItem("al_family", JSON.stringify(familyMembers));
    renderFamilyList();
}

// --- CRISIS CHECKLISTS ---
function renderChecklist() {
    const select = document.getElementById("disasterTypeSelect");
    const activeType = select.value;
    const tasks = CHECKLISTS[activeType];
    const container = document.getElementById("checklistTasks");
    container.innerHTML = "";

    if (!checklistProgress[activeType]) {
        checklistProgress[activeType] = Array(tasks.length).fill(false);
    }

    tasks.forEach((task, index) => {
        const item = document.createElement("div");
        const checked = checklistProgress[activeType][index];
        item.className = `checklist-item ${checked ? 'checked' : ''}`;
        
        item.innerHTML = `
            <input type="checkbox" id="chk-${activeType}-${index}" ${checked ? 'checked' : ''} onclick="toggleChecklistItem('${activeType}', ${index})">
            <label for="chk-${activeType}-${index}">${task}</label>
        `;
        container.appendChild(item);
    });

    updateChecklistProgressBar(activeType);
}

function toggleChecklistItem(type, index) {
    checklistProgress[type][index] = !checklistProgress[type][index];
    localStorage.setItem("al_checklist", JSON.stringify(checklistProgress));
    renderChecklist();
}

function updateChecklistProgressBar(type) {
    const states = checklistProgress[type];
    const total = states.length;
    const completed = states.filter(val => val === true).length;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

    const fill = document.getElementById("checklistProgressBar");
    const text = document.getElementById("checklistProgressPercentage");
    
    fill.style.width = `${pct}%`;
    text.textContent = `${pct}%`;
}

// --- VOLUNTEER HUB ---
function registerVolunteer() {
    const nameInput = document.getElementById("volunteerName");
    const skillSelect = document.getElementById("volunteerSkill");

    if (!nameInput.value) return;

    const volunteer = {
        name: nameInput.value,
        skill: skillSelect.value
    };

    volunteers.push(volunteer);
    localStorage.setItem("al_volunteers", JSON.stringify(volunteers));

    // Confirmation chat response
    appendChatMessage("bot", `🤝 Network Registry Alert: Welcome ${volunteer.name}! You are registered as an active volunteer for "${volunteer.skill}". Check the matching open tasks below.`);
    nameInput.value = "";
}

function renderVolunteerTasks() {
    const container = document.getElementById("volunteerTaskList");
    container.innerHTML = "";

    volunteerTasks.forEach(task => {
        const card = document.createElement("div");
        card.className = "volunteer-task-card";
        
        const statusLabelClass = task.status === "open" ? "v-status-open" : "v-status-claimed";
        const statusText = task.status === "open" ? "Open" : "Claimed ✓";

        card.innerHTML = `
            <div class="v-task-header">
                <span class="v-task-title">${task.title}</span>
                <span class="v-task-status ${statusLabelClass}">${statusText}</span>
            </div>
            <p class="v-task-desc">${task.description}</p>
            <div class="v-task-footer">
                <span class="v-task-tag">${task.skill}</span>
                ${task.status === "open" 
                    ? `<button class="btn btn-primary" style="font-size:0.75rem; padding:4px 8px;" onclick="claimVolunteerTask(${task.id})">Claim</button>` 
                    : `<span style="font-size:0.75rem; color:var(--text-muted);">Assigned</span>`}
            </div>
        `;
        container.appendChild(card);
    });
}

function claimVolunteerTask(id) {
    const task = volunteerTasks.find(t => t.id === id);
    if (task) {
        task.status = "claimed";
        localStorage.setItem("al_vol_tasks", JSON.stringify(volunteerTasks));
        renderVolunteerTasks();
        
        // Confirmation alert
        appendChatMessage("bot", `👍 Dispatch Notice: You successfully claimed task "${task.title}". Triage coordinates and details have been logged in your local responder dispatch hub.`);
    }
}

// --- SUPPLY DONATION INVENTORY ---
function renderSupplies() {
    const items = ['water', 'food', 'med', 'blanket'];
    items.forEach(item => {
        const config = supplyInventory[item];
        const pct = Math.min(Math.round((config.current / config.target) * 100), 100);
        
        // Status text label update
        let unitText = "L";
        if (item === 'food') unitText = "Pck";
        if (item === 'med') unitText = "Kits";
        if (item === 'blanket') unitText = "Pcs";
        
        document.getElementById(`supply${capitalize(item)}Status`).textContent = `${config.current.toLocaleString()} / ${config.target.toLocaleString()} ${unitText}`;
        
        // Progress bar fill width
        document.getElementById(`supply${capitalize(item)}Progress`).style.width = `${pct}%`;
    });
}

function pledgeSupply(item, amount) {
    supplyInventory[item].current = Math.min(supplyInventory[item].current + amount, supplyInventory[item].target * 1.5);
    localStorage.setItem("al_supplies", JSON.stringify(supplyInventory));
    renderSupplies();

    let unitText = "Liters";
    if (item === 'food') unitText = "Packs";
    if (item === 'med') unitText = "First Aid Kits";
    if (item === 'blanket') unitText = "Blankets";

    prependTickerAlert(`📈 SUPPLY UPDATE: Pledged +${amount} ${unitText} to local shelters! Thank you for your support.`);
}

function capitalize(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
}

// --- EVENT LISTENERS HUB ---
function setupEventListeners() {
    // Language Dropdown
    document.getElementById("langSelector").addEventListener("change", (e) => {
        language = e.target.value;
        localStorage.setItem("al_language", language);
        updateDOMTranslations();
        renderChecklist(); // checklist matches active languages or types
    });

    // Chat suggestions click listeners
    document.getElementById("suggestShelter").addEventListener("click", () => {
        document.getElementById("chatInput").value = "Where are shelters?";
        handleChatSubmit();
    });
    document.getElementById("suggestFlood").addEventListener("click", () => {
        document.getElementById("chatInput").value = "Survive a flood";
        handleChatSubmit();
    });
    document.getElementById("suggestMedical").addEventListener("click", () => {
        document.getElementById("chatInput").value = "Medical emergency help";
        handleChatSubmit();
    });
    document.getElementById("suggestCyclone").addEventListener("click", () => {
        document.getElementById("chatInput").value = "Cyclone safety kit";
        handleChatSubmit();
    });

    // Send Chat message click / enter
    document.getElementById("btnSendChat").addEventListener("click", handleChatSubmit);
    document.getElementById("chatInput").addEventListener("keypress", (e) => {
        if (e.key === 'Enter') handleChatSubmit();
    });

    // Incident submit form listener
    document.getElementById("incidentForm").addEventListener("submit", submitIncident);

    // Coordinate autofill helper
    document.getElementById("btnAutofillLoc").addEventListener("click", () => {
        // Generate coordinates close to DEFAULT_COORDINATES with small offset
        const lat = (DEFAULT_COORDINATES[0] + (Math.random() - 0.5) * 0.02).toFixed(6);
        const lng = (DEFAULT_COORDINATES[1] + (Math.random() - 0.5) * 0.02).toFixed(6);
        document.getElementById("incidentLocation").value = `${lat}, ${lng}`;
    });

    // Family Member form listener
    document.getElementById("addFamilyForm").addEventListener("submit", addFamilyMember);

    // Checklist Select Dropdown listener
    document.getElementById("disasterTypeSelect").addEventListener("change", renderChecklist);

    // Volunteer submit form listener
    document.getElementById("volunteerForm").addEventListener("submit", registerVolunteer);

    // Supply Donation Pledge actions
    document.getElementById("btnPledgeWater").addEventListener("click", () => pledgeSupply('water', 50));
    document.getElementById("btnPledgeFood").addEventListener("click", () => pledgeSupply('food', 20));
    document.getElementById("btnPledgeMed").addEventListener("click", () => pledgeSupply('med', 5));
    document.getElementById("btnPledgeBlanket").addEventListener("click", () => pledgeSupply('blanket', 10));
}
