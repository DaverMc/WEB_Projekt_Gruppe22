import { loadModuleList, setClassForSlotType } from "./api.js";
import { openDoubledSlotDialog } from "./doubledslotdialog.js";
import { updateTimeTable } from "./timetable.js";
import { addBooking } from "./bookings.js";

/**
 * Setzt die Funktionen der Knöpfge im Dialog
 * 
 * @returns {undefined}
 */
export function initSlotDialog() {
    const dialog = document.getElementById("slot_popup");
    const slotSubmit = document.getElementById("slot_submit");
    slotSubmit.addEventListener("click", function () {
        bookSlots();
        dialog.close();
    });

    const slotCancel = document.getElementById("slot_cancel");
    slotCancel.addEventListener("click", function () {
        dialog.close();
    });
}

/**
 * Bucht alle ausgewählten Termine
 * 
 * @returns {undefined}
 */
async function bookSlots() {
    const data = await loadModuleList();
    for (const element of document.querySelectorAll("#slot_popup .module_slot")) {
        const module = data[element.dataset.module];
        const slot = module.termine[element.dataset.id];

        const checkbox = element.querySelector("input[type='checkbox']");
        if (!checkbox) continue;
        if (!checkbox.checked) continue;

        const tableData = document.querySelector("#block" + slot.block + " ." + slot.tag.toLowerCase());
        const existingH4 = tableData.querySelector("h4");
        const newHeader = module.name + "-" + slot.typ;

        if (existingH4 && existingH4.textContent != "") {
            openDoubledSlotDialog(slot, module);
        } else {
            addBooking(slot, module);
            updateTimeTable();
        }
    }
}

/**
 * Öffnet den Dialog zum auswählen von Terminen von einem Modul
 * 
 * @param {JSON} module Ein Modul JSON-Objekt aus den Daten der API
 * @returns {undefined}
 */
export async function openModuleDialog(module) {
    const slots = document.getElementById("module_slots");
    slots.innerHTML = "";

    let i = 0;
    for (const slot of module.termine) {
        slots.appendChild(createSlotElement(module, slot, i));
        i++;
    }

    const dialog = document.getElementById("slot_popup");
    dialog.showModal()
}


/**
 * Erstellt in <li> welches einen Termin darstellt
 *  
 * @param {JSON} slot Ein Termin JSON-Objekt aus den Daten der API 
 * @param {JSON} module Ein Modul JSON-Objekt aus den Daten der API
 * @param {int} i 
 * @returns {HTMLLIElement}
 */
function createSlotElement(module, slot, i) {
    const li = document.createElement("li");
    li.classList.add("module_slot");
    li.dataset.id = i;
    li.dataset.module = module.id - 1;

    const h4 = document.createElement("h4");
    h4.textContent = slot.typ;
    setClassForSlotType(slot, h4);

    const pDay = document.createElement("p");
    pDay.textContent = "Tag: " + slot.tag;

    const pBlock = document.createElement("p");
    pBlock.textContent = "Uhrzeit: " + getTimeByBlockId(slot.block)

    const pRoom = document.createElement("p");
    pRoom.textContent = "Raum: " + slot.raum;

    const pIteration = document.createElement("p");
    pIteration.textContent = slot.wiederholung;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    if (slot.typ == "Vorlesung") checkbox.checked = true;

    li.appendChild(h4);
    li.appendChild(pDay);
    li.appendChild(pBlock);
    li.appendChild(pRoom);
    li.appendChild(pIteration);
    li.appendChild(checkbox);

    return li;
}

/**
 * Gibt die Uhrzeit zurück in der der Block liegt
 * 
 * @param {int} block 
 * @returns {string} Die Uhrzeit im Format "HH:MM - HH:MM"
 */
function getTimeByBlockId(block) {
    const tr = document.querySelector("#block" + block);
    const th = tr.querySelector("th");
    return th.textContent;
}
