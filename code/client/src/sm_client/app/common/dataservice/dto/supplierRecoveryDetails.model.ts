
export interface SupplierRecoveryDetails {
    canumber?: string;
    businessUnit?: string;
    supplier?: string;
    siteCode?: string;
    referenceDocument?: string;
    dateAdded?: string;
    documentType?: string;
    description?: string;
    enteredBy?: string;
    enteredByName?: string;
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
}