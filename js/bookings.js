/**
 * Lädt die gebuchten Termine aus dem Local Storage temporär
 * 
 * @returns {json} ein Array von {module, slot}
 */
export function getBookingsJSON() {
    const jsonS = localStorage.getItem("bookings");
    if (jsonS == null) return [];
    return JSON.parse(jsonS);
}

/**
 * Setzt die gebuchten Termine im Localstorage
 * 
 * @param {JSON} bookingList 
 * @returns {undefined}
 */
export function setBookingsJSON(bookingList) {
    localStorage.setItem("bookings", JSON.stringify(bookingList));
}

/**
 * Gibt einen gebuchten Termin zurück
 * 
 * @param {JSON} slot Ein Termin JSON-Objekt aus den Daten der API 
 * @param {JSON} module Ein Modul JSON-Objekt aus den Daten der API
 * @returns {JSON} der gebuchte Termin {module, slot, notes}
 */
export function getBooking(slot, module) {
    const json = getBookingsJSON();
    for (const b of json)
        if (b.slot == slot.id && b.module == module.id - 1) return b;
    return []
}

/**
 * Lädt die Bookings aus dem Localstorage
 * Schaut ob es schon ein Booking gibt für den ausgewählten Termin
 * Wenn Nein fügt er dies in den LocalStorage hinzu
 * 
 * @param {JSON} slot Ein Termin JSON-Objekt aus den Daten der API 
 * @param {JSON} module Ein Modul JSON-Objekt aus den Daten der API
 * @returns {undefined}
 */
export async function addBooking(slot, module) {
    let json = getBookingsJSON();

    for (const b of json) {
        if (b.slot == slot.id && b.module == module.id - 1) return;
    }

    json.push(createBookingEntry(slot, module));
    setBookingsJSON(json);
}

/**
 * Erstellt aus den JSON-Objekten für Modul und Termin ein passendes
 * Booking Objekt
 * 
 * @param {JSON} slot Ein Termin JSON-Objekt aus den Daten der API 
 * @param {JSON} module Ein Modul JSON-Objekt aus den Daten der API
 * @returns {JSON} das Booking Objekt {module, slot, notes}
 */
function createBookingEntry(slot, module) {
    return {
        module: module.id - 1,
        slot: slot.id,
        notes: ""
    };
}

/**
 * Entfernt ein Element aus den Bookings
 * 
 * @param {JSON} slot Ein Termin JSON-Objekt aus den Daten der API 
 * @param {JSON} module Ein Modul JSON-Objekt aus den Daten der API
 * @returns {undefined}
 */
export async function removeBooking(slot, module) {
    let json = getBookingsJSON();
    if (!json) return;

    let i = -1;
    for (const booking of json) {
        i++;
        if (booking.slot == slot.id && booking.module == module.id - 1) break;
    }

    json.splice(i, 1);
    setBookingsJSON(json);
}

/**
 * Setzt die Notizen zu einem gebuchten Termin
 * 
 * @param {JSON} slot Ein Termin JSON-Objekt aus den Daten der API 
 * @param {JSON} module Ein Modul JSON-Objekt aus den Daten der API
 * @param {string} notes Die Nachricht
 * @return {undefined}
 */
export function setBookingNotes(slot, module, notes) {
    const json = getBookingsJSON();
    let i = 0;
    for (const booking of json) {
        if (booking.slot == slot.id && booking.module == module.id - 1) {
            json.splice(i, 1);
            booking.notes = notes;
            json.push(booking);
            break;
        }
        i++;
    }
    setBookingsJSON(json);
}
