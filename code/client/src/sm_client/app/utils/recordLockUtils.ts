import { dateToFrmtDateDetailed, frmtDateToDate } from "./dateUtils";
import { isNullOrEmpty } from "./objectUtils";
function getVariMessage(vari, key) {
    return vari[0][key] ? vari[0][key]: key;
}
export function generateRecordLockInfoMessage(vari, recordLockInfoObj) {
    let message = !isNullOrEmpty(recordLockInfoObj.recordLockMessage) ? getVariMessage(vari, recordLockInfoObj.recordLockMessage) : this.vari[0].RECORD_LOCK_INFO_MESSAGE;
    message = message.replace('%1%', recordLockInfoObj.lockedBy);
    message = message.replace('%2%', recordLockInfoObj.lockedByName);
    message = message.replace('%3%', dateToFrmtDateDetailed(frmtDateToDate(recordLockInfoObj.dateLocked)));

    return message;
}