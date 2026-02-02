import { isNullOrEmpty } from "./objectUtils";

export function fillUpFromToDatesIfNull(record: any, fromField: string, toField: string): void {
    if (isNullOrEmpty(record[toField])) {
        record[toField] = new Date();
        record[toField] = !isNullOrEmpty(record[fromField]) && record[fromField] > record[toField] ? record[fromField] : record[toField];
    }
    if (isNullOrEmpty(record[fromField])) {
        record[fromField] = new Date();
        record[fromField] = !isNullOrEmpty(record[toField]) && record[toField] < record[fromField] ? record[toField] : record[fromField];
    }
}

/**
 * Focuses an element using direct DOM access with an optional timeout.
 * @param elementId The ID of the element to focus (without '#')
 * @param timeoutMs Optional timeout in milliseconds (default: 100). Use 0 for instant synchronous focus.
 */
export function focusElementById(elementId: string, timeoutMs: number = 100): void {
    if (timeoutMs === 0) {
        const element = document.getElementById(elementId);
        if (element) {
            if (document.activeElement !== element) {
                element.focus();
            }
        }
    } else {
        setTimeout(() => {
            const element = document.getElementById(elementId);
            if (element) {
                element.focus();
            }
        }, timeoutMs);
    }
}