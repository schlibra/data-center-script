import { monkeyWindow } from "vite-plugin-monkey/dist/client";

export function getData(key, defaultValue = null) {
    return monkeyWindow.GM_getValue(key, defaultValue)
}
export function setData(key, value) {
    monkeyWindow.GM_setValue(key, value)
}