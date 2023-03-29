import { BaseDTO } from '../dto/baseDTO.model';
export interface GtMasterUsageRequestDTO extends BaseDTO {
    gtUsageSn?: number;
    moduleSn?: number;
    module?: string;
    toolNum?: string;
    receiverNum?: string;
    partNumber?: string;
    dateUsed?: string;
    loginid?: string;
    critCode?: string;
    businessUnit?: string;
    workOrder?: string;
    operation?: string;
    stepOrder?: number;
    project?: string;
    factoryCode?: string;
    locateCode?: string;
    workCenter?: string;
    deptNumber?: string;
    contract?: string;
    programCode?: string;
    stepOrderSub?: number;
    isNew?: boolean;
}