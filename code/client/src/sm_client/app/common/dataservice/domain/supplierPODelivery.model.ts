
export interface SupplierPODelivery {
    supplier?: string;
    businessUnit?: string;
    poNumber?: string;
    releaseNum?: number;
    poLine?: number;
    shipmentNum?: number;
    siteCode?: string;
    dateMrpPromised?: string;
    scheduleDate?: string;
    dateOrgPromised?: string;
    qtyOrdered?: number;
    qtyReceived?: number;
    daysEarly?: number;
    daysLate?: number;
    qtyEarly?: number;
    qtyLate?: number;
    qtyOutstanding?: number;
    partialCredit?: number;
}