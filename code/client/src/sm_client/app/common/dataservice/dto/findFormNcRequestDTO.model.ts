import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface FindFormNCRequestDTO extends BaseRequestDTO {
    ncNumber?: string;
    partNumber?: string;
    receiverNumber?: string;
    workOrder?: string;
    supplier?: string;
    summary?: string;
    commodityCode?: string;
    factoryCode?: string;
    locationCode?: string;
    customer?: string;
    processCode?: string;
    workCenter?: string;
    dateCreated?: string;
    dateCreatedFrom?: string;
    dateCreatedTo?: string;
    dateClosed?: string;
    dateClosedFrom?: string;
    dateClosedTo?: string;
    dateModified?: string;
    dateModifiedFrom?: string;
    dateModifiedTo?: string;
    project?: string;
    programCode?: string;
    partCriticalityCode?: string;
    productGroup?: string;
    serialNumber?: string;
    workCenterDesc?: string;
    showLimitedRecord?: boolean;
    ncStatus?: string;
}