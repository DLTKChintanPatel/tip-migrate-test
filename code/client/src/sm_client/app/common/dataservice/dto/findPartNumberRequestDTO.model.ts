export interface FindPartNumberRequestDTO {
    businessUnit?: string;
    partNumber?: string;
    partGroup?: string;
    partDesc?: string;
    commodityCode?: string;
    routeCode?: string;
    altMfgPart?: string;
    isTypeAhead?: boolean;
    itemMake?: string;
    itemBuy?: string;
    inspRequired?: string;
    riPlanningRequired?: string;
    itemType?: string;
    partFamily?: string;
    serialNumberUniqueness?: string;
    traceBySerialNumber?: string;
    intervalControlledItem?: string;
    availableForMtbf?: string;
    supplierSiteCodeMap?: Map<string, Set<string>>;
}