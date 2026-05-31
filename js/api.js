/**
 * Fragt mit einer HTTP-Request die Modul Daten an.
 * 
 * 
 * @returns {JSON} Ein Array aus Modul JSON-Objekten
 */
export async function loadModuleList() {
    const url = "/api/kurse";
    console.log("GET FROM " + url);
    try {
        const response = await fetch(url);
        if (response.ok) return await response.json();
        else throw new Error("HTTP-Error Status: " + response.status);
    } catch (error) {
        console.error("Fehler beim laden der Moduldaten", error);
    }
}

/**
 * Setzt die Klasse eines DIV-Elements auf Basis von einem Termin
 * 
 * @param {JSON} slot Ein Termin JSON-Objekt aus den Daten der API 
 * @param {HTMLDivElement} div 
 */
export function setClassForSlotType(slot, div) {
    div.classList.remove("vorlesung");
    div.classList.remove("uebung");
    div.classList.remove("tutorium");

    switch (slot.typ) {
        case "Vorlesung":
            div.classList.add("vorlesung");
            break;
        case "Übung":
            div.classList.add("uebung");
            break;
        case "Tutorium":
            div.classList.add("tutorium");
            break;
        default:
            break;
    }
}

export function getSlot(module, slotId) {
    for(const s of module.termine) 
        if(s.id == slotId) return s; 
}

export function getDate(week, day) {
    const dayOfYear = (week - 1) * 7 + day;
    const date = new Date(2025, 11, 29); //Montag in Kalenderwoche 1
    date.setDate(date.getDate() + dayOfYear);
    return date;
}

export function changeWeek(delta) {
    const raw = localStorage.getItem("week");
    let json = {week: 1};
    if(raw) json = JSON.parse(raw);
    json.week = json.week + delta;
    if(json.week > 52) json.week = 52;
    else if(json.week <= 1) json.week = 1;
    localStorage.setItem("week", JSON.stringify(json));
}

export function getWeek() {
    const raw = localStorage.getItem("week");
    if(!raw) return 0;
    return JSON.parse(raw).week;
}