
export interface SFETraceabilityMissingDTO {
    ulSerialNumber?: string;
    llComponentPartNumber?: string;
    missingSerialNumber?: boolean;
    missingLotCode?: boolean;
    missingDateCode?: boolean;
    missingHeatCode?: boolean;
    missingInventoryNumber?: boolean;
}