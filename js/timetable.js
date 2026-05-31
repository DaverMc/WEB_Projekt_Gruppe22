import { loadModuleList, setClassForSlotType, getSlot, getDate, changeWeek, getWeek } from "./api.js";
import { removeBooking, addBooking, getBookingsJSON } from "./bookings.js";
import { openEditDialog } from "./editslotdialog.js";

/**
 * 1. Schritt Setzt die Woche auf 0 also die erste Woche eines Jahres
 * 2. Schritt Lädt aus dem Local Storage die gebuchten Termine und zeichnet diese in den Stundenplan
 * 3. Schritt fügt den Buttons zum einstellen der Kalenderwoche hinzu
 * 4. Schritt fügt jedem <td> die Klickfunktion hinzu dass gebuchte Termine bearbeitet werden können
 * 
 * @returns {undefined}
 */
export async function initTimeTable() {
    changeWeek(0);
    updateTimeTable();

    document.getElementById("prev_week_button").addEventListener("click", async function () {
        changeWeek(-1);
        updateTimeTable();
    });


    document.getElementById("next_week_button").addEventListener("click", async function () {
        changeWeek(1);
        updateTimeTable();
    });

    for (const td of document.querySelectorAll("#timetable td")) {
        td.addEventListener("click", event => {
            const div = td.querySelector("div");
            if (!div) return;
            const moduleId = div.dataset.module;
            const slotId = div.dataset.slot;
            openEditDialog(moduleId, slotId);
        });
    }
}

/**
 * 1. Schritt Lädt die gebuchten Termine aus dem local storage
 * 2. Schritt Lädt die Module Daten von der API
 * 3. Schritt Setzt einmal alle <td> Elemente innerhalb des timetables zurück
 * 4. Schritt Für jedes Booking wird ein neues div-Element eingefügt
 * 5. Schritt Setzt das Datum dejedes Wochentags
 * 
 * @returns {undefined}
 */
export async function updateTimeTable() {
    const json = getBookingsJSON();
    if (!json) return;
    const moduleList = await loadModuleList();

    const table = document.getElementById("timetable");
    for (const td of table.querySelectorAll("td")) {
        td.innerHTML = "";
    }

    for (const booking of json) {
        const moduleID = booking.module;
        const slotId = booking.slot;
        const module = moduleList[moduleID];
        let slot = getSlot(module, slotId);

        if (slot.wiederholung == "zweiwöchentlich" && getWeek() % 2 != 0) continue;
        createSlotElement(slot, module);
    }

    const heading = document.getElementById("timetable_heading");
    heading.textContent = "Stundenplan - KW-" + getWeek();

    setDayDates(getWeek());
}

/**
 * Setzt in jeder Spalte für den Wochentag das passende Datum
 * 
 * @param {int} week die Kalenderwoche 
 * @returns {undefined}
 */
function setDayDates(week) {
    let i = 0;
    for (const th of document.querySelectorAll("thead tr th")) {
        let day = th.textContent;
        const oI = day.indexOf(" ");
        if (oI != -1) day = day.substring(0, oI);
        const date = getDate(week, i);
        th.textContent = day + " " + date.toLocaleDateString("de-DE");
        i++;
    }
}

/**
 * Erstellt ein div-Element für einen bestimmten Termin eines Moduls
 * 
 * @param {JSON} slot Ein Termin JSON-Objekt aus den Daten der API 
 * @param {JSON} module Ein Modul JSON-Objekt aus den Daten der API
 * @returns {undefined}
 */
function createSlotElement(slot, module) {
    const tableData = document.querySelector("#block" + slot.block + " ." + slot.tag.toLowerCase());
    const div = document.createElement("div");
    div.dataset.module = module.id - 1;
    div.dataset.slot = slot.id;
    setClassForSlotType(slot, div);

    const h4 = document.createElement("h4");
    h4.textContent = module.name + "-" + slot.typ;

    const roomP = document.createElement("p");
    roomP.textContent = slot.raum;

    const profP = document.createElement("p");
    profP.textContent = module.dozent;

    div.appendChild(h4);
    div.appendChild(roomP);
    div.appendChild(profP);

    tableData.appendChild(div);
}

/**
 * Löscht einen kompletten Slot auf Basis eines gebuchten Termins
 * 
 * @param {JSON} slot Ein Termin JSON-Objekt aus den Daten der API
 * @returns {undefined}
 */
export async function clearSlot(slot) {
    const tableData = document.querySelector("#block" + slot.block + " ." + slot.tag.toLowerCase());
    const moduleList = await loadModuleList();

    for (const div of tableData.querySelectorAll("div")) {
        const module = moduleList[div.dataset.module];
        const foundSlot = getSlot(module, div.dataset.slot);
        removeBooking(foundSlot, module);
    }

    tableData.innerHTML = "";
}





