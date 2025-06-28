import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface UpdateGWorkOrdersPickListRequestDTO extends BaseRequestDTO {
    sendEmailNotification?: boolean;
    upperLevelWorkOrderPartNumber?: string;
    totalRequiredQuantity?: number;
    issuedQuantity?: number;
    workOrder?: string;
    project?: string;
    lowerLevelPartNumber?: string;
    partNumber?: string;
    partDesc?: string;
    hostLastImportdate?: Date;
    hostMrpType?: string;
    hostOrganization?: string;
    locatorId?: string;
    planningGroup?: string;
    projectId?: number;
    taskId?: number;
    lotNumber?: string;
    warehouse?: string;
    llComponentBomConfigId?: string;
    serialnum?: string;
}