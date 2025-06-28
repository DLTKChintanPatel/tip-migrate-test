import { BaseDTO } from '../dto/baseDTO.model';
export interface GtTstStationRequestDTO extends BaseDTO {
    gtTstStationPk?: number;
    gtMasterPk?: number;
    toolNum?: string;
    subToolNum?: string;
    businessUnit?: string;
    location?: string;
    toolNumDesc?: string;
    gtStatusCode?: string;
    manufacturerSn?: string;
    partNumber?: string;
    calDueDate?: string;
    whoModified?: string;
    gtype?: string;
    stockRoom?: string;
    locationCode?: string;
    custodian?: string;
    owningOrganization?: string;
    owningDepartment?: string;
    owningContract?: string;
    locationCmnts?: string;
    modelNum?: string;
    rangeNum?: string;
    isNew?: boolean;
    isDeleted?: boolean;
}