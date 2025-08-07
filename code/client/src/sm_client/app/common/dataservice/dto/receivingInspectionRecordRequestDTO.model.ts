import { BaseDTO } from "./baseDTO.model";

export interface ReceivingInspectionRecordRequestDTO extends BaseDTO {
    risn?: number;
    businessUnit?: string;
    reportOption?: string;
    measurements?: string;
    includeDetailedMeasurement?: boolean;
    includeInspectionCriteria?: boolean;
    includePurchasingDetail?: boolean;
    includeToolNumbersList?: boolean;
    includeImageOnHeader?: boolean;
    printRelatedAttachments?: boolean;
    printBarcodeForEachSN?: boolean;
    showSqlQueryOnReport?: boolean;
    printOnlyCriteria?: boolean;
    risnList?: number[];
}