
export interface PurchasingDetailListRequestDTO {
    poNumber?: string;
    poLine?: number;
    partNumber?: string;
    altPartNumber?: string;
    mfgPartNumber?: string;
    supplierPartNumber?: string;
    supplier?: string[];
    siteCode?: string;
    partFamily?: string;
    partCriticalityCode?: string;
    commodityCode?: string;
    partGroup?: string;
    routeCode?: string;
    dateScheduled?: string;
    dateOriginallyPromised?: string;
    dateProcessed?: string;
    poLineStatus?: string;
    inspRequired?: string;
    planningStatus?: string;
    purchaseType?: string;
    contractHeader?: string;
    contractLineItem?: number;
    priorityRating?: string;
    transactionStatus?: string;
    rStatus?: string;
    businessUnit?: string;
    masterBusinessUnit?: string;
    loginId?: string;
    releaseNumber?: number;
    shipmentNumber?: number;
    dateMrpNeeded?: string;
    internalUser?: boolean;
    supplierSiteCodeMap?: Map<string, Set<string > >; //TODO
    manageSupplierBySiteCode?: boolean;
}
