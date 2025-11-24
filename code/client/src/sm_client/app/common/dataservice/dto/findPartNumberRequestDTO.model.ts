import { PaginatedGridQueryType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";

export interface FindPartNumberRequestDTO extends PaginatedGridQueryType {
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
    supplierSiteCodeMap?: { [key: string]: string[] };
    customerNumber?: string; // Added for customer-based part number filtering
}