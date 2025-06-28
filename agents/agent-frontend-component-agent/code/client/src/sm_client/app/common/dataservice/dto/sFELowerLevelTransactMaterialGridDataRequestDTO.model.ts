import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SFELowerLevelTransactMaterialGridDataRequestDTO extends BaseRequestDTO {
    projectId?: number;
    taskId?: number;
    planningGroup?: string;
    warehouse?: string;
    partNumber?: string;
    hostOrganization?: string;
    llComponentBomConfigId?: string;
    workOrder?: string;
    transactionId?: number;
    serialNum?: number;
    matlAllocProjectValidate?: string;
    serialnum?: string;
    llCustCode?: string;
    checkCustomerCode?: boolean;
    excludedLocationCodeList?: string[];
}