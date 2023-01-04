import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface FindFormCorrectiveActionRequestDTO extends BaseRequestDTO {
    caNumber?: string;
    partNumber?: string;
    receiverNumber?: string;
    workOrder?: string;
    supplier?: string;
    summary?: string;
    commodityCode?: string;
    factoryCode?: string;
    locationCode?: string;
    customer?: string;
    dateCreated?: string;
    dateClosed?: string;
    dateModified?: string;
    project?: string;
    programCode?: string;
    partCriticalityCode?: string;
    productGroup?: string;
    ncTypeToLimitTo?: string;
}