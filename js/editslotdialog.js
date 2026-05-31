import { getSlot, loadModuleList } from "./api.js";
import { updateTimeTable } from "./timetable.js";
import { removeBooking, setBookingNotes, getBooking } from "./bookings.js";

/**
 * Fügt den Buttons im Dialog ihre Funktion zum Klick hinzu
 * 
 * @returns {undefined}
 */
export function initEditDialog() {
    const dialog = document.getElementById("edit_slot_popup");
    document.getElementById("edit_submit").addEventListener("click", async function () {
        saveBooking(dialog);
    });

    document.getElementById("edit_drop").addEventListener("click", async function () {
        dropBooking(dialog);
    });

    document.getElementById("edit_cancel").addEventListener("click", function () {
        dialog.close();
    });
}

/**
 * Speichert alle Änderungen an Notizen des geöffneten gebuchten Termins
 * Schließt anschließend den Dialog
 * 
 * @param {HTMLDialogElement} dialog 
 * @returns {undefined}
 */
async function saveBooking(dialog) {
    const data = await loadModuleList();
    const module = data[dialog.dataset.module];
    const slot = getSlot(module, dialog.dataset.slot);
    const notes = dialog.querySelector("textarea");
    const booking = setBookingNotes(slot, module, notes.value);
    dialog.close();
}


/**
 * Löscht einen gebuchten Termin und entfernt ihn aus dem Stundenplan
 * Schließt anschließend den Dialog
 * 
 * @param {HTMLDialogElement} dialog 
 * @returns {undefined}
 */
async function dropBooking(dialog) {
    const data = await loadModuleList();
    const module = data[dialog.dataset.module];
    const slot = getSlot(module, dialog.dataset.slot);
    removeBooking(slot, module);
    updateTimeTable();
    dialog.close();
}

/**
 * Öffnet den Dialog zum bearbeiten eines gebuchten Termins
 * 
 * @param {int} moduleIndex die Id eines Moduls
 * @param {int} slotId die Id eines Termins
 * @returns {undefined}
 */
export async function openEditDialog(moduleIndex, slotId) {
    const dialog = document.getElementById("edit_slot_popup");
    const form = dialog.querySelector("form");
    form.innerHTML = "";

    const data = await loadModuleList();
    const module = data[moduleIndex];
    const slot = getSlot(module, slotId);
    const booking = getBooking(slot, module);

    const h3 = document.createElement("h3");
    h3.textContent = module.name + "-" + slot.typ;

    const pTime = document.createElement("p");
    pTime.textContent = document.querySelector("#block" + slot.block + " th").textContent;

    const notesLabel = document.createElement("label");
    notesLabel.textContent = "Notizen: ";

    const notesField = document.createElement("textarea");
    notesField.id = "notes_field";
    notesField.value = booking.notes;

    form.appendChild(h3);
    form.appendChild(pTime);
    form.appendChild(notesLabel);
    form.appendChild(notesField);

    dialog.dataset.module = moduleIndex;
    dialog.dataset.slot = slotId;
    dialog.showModal();
}