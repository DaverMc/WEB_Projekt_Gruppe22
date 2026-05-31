import { fillModuleList } from "./moduleplan.js"
import { initSlotDialog } from "./slotdialog.js";
import { initDoubledSlotDialog } from "./doubledslotdialog.js";
import { initTimeTable } from "./timetable.js";
import { initEditDialog } from "./editslotdialog.js";

document.addEventListener("DOMContentLoaded", function () {
    fillModuleList();

    initSlotDialog();

    initDoubledSlotDialog();

    initEditDialog();

    initTimeTable();
});