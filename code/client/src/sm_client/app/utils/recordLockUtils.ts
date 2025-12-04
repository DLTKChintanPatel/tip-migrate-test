import { dateToFrmtDateDetailed, frmtDateToDate } from "./dateUtils";
import { isNullOrEmpty } from "./objectUtils";
export type RecordLockInfo = { recordLockMessage?: string; lockedBy?: string; lockedByName?: string; dateLocked?: string|Date; }
function getVariMessage(vari: any, key: string): string {
    return vari[0][key] ? vari[0][key]: key;
}
export function generateRecordLockInfoMessage<T extends RecordLockInfo>(vari: any, recordLockInfoObj: T): string {
    let message = !isNullOrEmpty(recordLockInfoObj.recordLockMessage) ? getVariMessage(vari, recordLockInfoObj.recordLockMessage) : vari[0].RECORD_LOCK_INFO_MESSAGE;
    message = message.replace('%1%', recordLockInfoObj.lockedBy);
    message = message.replace('%2%', recordLockInfoObj.lockedByName);
    message = message.replace('%3%', dateToFrmtDateDetailed(frmtDateToDate(recordLockInfoObj.dateLocked)));

    return message;
}

export function createRecordLockSubscriptionTopic(moduleName: string, uniqueIdentifier: number, busienssUnit: string): string {
    return moduleName + uniqueIdentifier + busienssUnit;
}