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

const INTERACTIVE_TAGS = new Set(['INPUT', 'BUTTON', 'SELECT', 'TEXTAREA', 'A']);

/**
 * Polls document.activeElement every 3 seconds and redirects focus to the barcode input
 * when focus lands on a non-interactive element and no modal is blocking.
 * @param barCodeId The ID of the main barcode input element (e.g. 'barCodeInput')
 * @returns A cleanup function — call it in ngOnDestroy to stop the interval.
 */
export function trackFocus(barCodeId: string): () => void {
    const intervalId = setInterval(() => {
        const el = document.activeElement as HTMLElement;
        const selection = window.getSelection()?.toString() ?? '';
        if (!document.hasFocus() || !window.location.href.includes('/app/shopfloorexecution') || selection.length > 0) return;
        const isInteractive = (INTERACTIVE_TAGS.has(el?.tagName) && el?.getAttribute('role') !== 'tab') || el?.isContentEditable;
        const openModal = getOpenModal();
        if (!isInteractive || openModal) {
            if (openModal) {
                if (el?.id === barCodeId) { el.blur(); }
                if (!isInteractive) {
                    const modalBarcodeEl = openModal.querySelector('input[id^="barCodeInput"]') as HTMLElement | null;
                    if (modalBarcodeEl) {
                        focusElementById(modalBarcodeEl.id, 0);
                    }
                }
            } else if (isElementInViewport(barCodeId)) {
                focusElementById(barCodeId, 0);
            }
        }
    }, 3000);
    return () => clearInterval(intervalId);
}

/**
 * Returns the currently open Bootstrap/ngx-bootstrap modal element, or null if none.
 * Covers: .modal.in (Bootstrap 3), .modal.show (ngx-bootstrap).
 * Excludes modal-backdrop.
 */
function getOpenModal(): Element | null {
    return document.querySelector('[class^="modal"].in:not(.modal-backdrop), [class^="modal"].show:not(.modal-backdrop)');
}

/**
 * Returns true if the element with the given id is visible within the viewport and not covered.
 * @param elementId The ID of the element to check (without '#')
 */
export function isElementInViewport(elementId: string): boolean {
    const element = document.getElementById(elementId);
    if (!element) return false;
    const rect = element.getBoundingClientRect();
    if (rect.height === 0) return false;
    if (rect.top < 0) return false;
    if (rect.bottom > window.innerHeight) return false;
    const topElement = document.elementFromPoint(rect.left + rect.width / 2, rect.bottom - 1);
    return !!topElement && element.contains(topElement);
}

/**
 * Focuses an element by id with an optional delay.
 * @param elementId The ID of the element to focus (without '#')
 * @param timeoutMs Optional delay in milliseconds (default: 100). Use 0 for synchronous focus.
 */
export function focusElementById(elementId: string, timeoutMs: number = 100): void {
    if (timeoutMs === 0) {
        const element = document.getElementById(elementId);
        if (element && document.activeElement !== element) {
            element.focus();
        }
    } else {
        setTimeout(() => {
            const element = document.getElementById(elementId);
            if (element && document.activeElement !== element) {
                element.focus();
            }
        }, timeoutMs);
    }
}