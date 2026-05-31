import { loadModuleList, setClassForSlotType } from "./api.js";
import { clearSlot, updateTimeTable } from "./timetable.js";
import { addBooking, removeBooking } from "./bookings.js";

/**
 * Setzt die Funktionen der Buttons im Dialog
 * 
 * @returns {undefined}
 */
export function initDoubledSlotDialog() {
    const doubleDialog = document.getElementById("doubled_slot_popup");
    document.getElementById("doubled_overwrite").addEventListener("click", function () {
        writeDoubledSlot(doubleDialog, true);
    });

    document.getElementById("doubled_add").addEventListener("click", function () {
        writeDoubledSlot(doubleDialog, false)
    });

    document.getElementById("doubled_cancel").addEventListener("click", function () {
        doubleDialog.close();
    });
}

/**
 * Öffnet einen Dialog in dem man einen Termin überschreiben oder hinzufügen kann 
 * 
 * @param {JSON} slot Ein Termin JSON-Objekt aus den Daten der API 
 * @param {JSON} module Ein Modul JSON-Objekt aus den Daten der API
 * @returns {undefined}
 */
export function openDoubledSlotDialog(slot, module) {
    const doubledDiaglog = document.getElementById("doubled_slot_popup");
    doubledDiaglog.dataset.module = module.id - 1;
    let i = 0;
    for (const s of module.termine) {
        if (s.id == slot.id) break;
        i++;
    }
    doubledDiaglog.dataset.slot = i;
    doubledDiaglog.showModal();
}


/**
 * Fügt entweder einen Termin ein, gegebenenfalls wird vorher der Block gelöscht
 * 
 * @param {HTMLDialogElement} doubleDialog 
 * @param {boolean} overwrite ob alte Termine gelöscht werden sollen
 * @returns {undefined}
 */
async function writeDoubledSlot(doubleDialog, overwrite) {
    const data = await loadModuleList();
    const moduleId = doubleDialog.dataset.module;
    const slotId = doubleDialog.dataset.slot;
    const module = data[moduleId];
    const slot = module.termine[slotId];
    if (overwrite) await clearSlot(slot);
    addBooking(slot, module);
    updateTimeTable();
    doubleDialog.close();
}