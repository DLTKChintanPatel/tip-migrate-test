import { dateToFrmtDateDetailed, frmtDateToDate } from "./dateUtils";
import { isNullOrEmpty } from "./objectUtils";
export type RecordLockInfo = { recordLockMessage?: string; lockedBy?: string; lockedByName?: string; dateLocked?: string|Date; }
function getVariMessage(lang: any, key: string): string {
    return lang[key] ? lang[key]: key;
}
export function generateRecordLockInfoMessage<T extends RecordLockInfo>(lang: any, recordLockInfoObj: T): string {
    let message = !isNullOrEmpty(recordLockInfoObj.recordLockMessage) ? getVariMessage(lang, recordLockInfoObj.recordLockMessage) : lang.RECORD_LOCK_INFO_MESSAGE;
    message = message.replace('%1%', recordLockInfoObj.lockedBy);
    message = message.replace('%2%', recordLockInfoObj.lockedByName);
    message = message.replace('%3%', dateToFrmtDateDetailed(frmtDateToDate(recordLockInfoObj.dateLocked)));

    return message;
}

export function createRecordLockSubscriptionTopic(moduleName: string, uniqueIdentifier: number, busienssUnit: string): string {
    return moduleName + uniqueIdentifier + busienssUnit;
}