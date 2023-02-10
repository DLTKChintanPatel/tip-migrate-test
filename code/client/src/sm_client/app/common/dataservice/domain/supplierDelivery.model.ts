
export interface SupplierDelivery {
    businessUnit?: string;
    receiverNum?: string;
    srReceiverId?: number;
    supplier?: string;
    siteCode?: string;
    partNumber?: string;
    poNumber?: string;
    lineNumber?: number;
    dateRec?: string;
    dueDate?: string;
    dateCompleted?: string;
    scheduleDate?: string;
    dateOrgPromised?: string;
    qtyAccepted?: number;
    qtyRejected?: number;
    lotQty?: number;
    srLotQty?: number;
    ratingFactor?: number;
    daysEarly?: number;
    daysLate?: number;
    qtyEarly?: number;
    qtyLate?: number;
    lotEarly?: number;
    lotLate?: number;
    srCategory?: string;
    srCategoryRev?: number;
    status?: string;
}