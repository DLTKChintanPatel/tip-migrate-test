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