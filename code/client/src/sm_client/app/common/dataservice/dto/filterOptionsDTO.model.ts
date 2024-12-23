
export interface FilterOptionsDTO {
    fieldName?: string;
    stringValues?: string[];
    numberValues?: number[];
    dateValues?: Date[] | string[];
    filterType?: string;
    filterDataType?: string;
}