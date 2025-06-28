
export interface SupplierRIQuality {
    businessUnit?: string;
    receiverNum?: string;
    supplier?: string;
    siteCode?: string;
    partNumber?: string;
    poNumber?: string;
    lineNumber?: number;
    dateRec?: string;
    dateCompleted?: string;
    dueDate?: string;
    qtyAccepted?: number;
    qtyRejected?: number;
    qtyScrap?: number;
    lotQty?: number;
    receiverOpportunityCount?: number;
    defectQty?: number;
}