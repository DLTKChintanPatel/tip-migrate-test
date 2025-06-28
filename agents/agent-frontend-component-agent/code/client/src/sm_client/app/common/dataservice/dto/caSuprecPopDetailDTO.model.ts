
export interface CaSuprecPopDetailDTO {
    caSuprecPopDetailPk?: number;
    popupId?: number;
    casn?: number;
    canumber?: string;
    caLetter?: string;
    caLetterOrd?: number;
    businessUnit?: string;
    revision?: number | string;
    whoModified?: string;
    dateModified?: string;
    supplier?: string;
    siteCode?: string;
    referenceDocument?: string;
    dateAdded?: string;
    documentType?: string;
    description?: string;
    enteredBy?: string;
    laborHours?: number;
    laborRate?: number;
    laborCost?: number;
    otherCost?: number;
    materialCost?: number;
    totalCost?: number;
    recoveryStatus?: string;
    processedBy?: string;
    dateProcessed?: string;
    itemMtsn?: number;
    itemAttachmentGrp?: number;
    recoveredAmount?: number;
    enteredByName?: string;
}