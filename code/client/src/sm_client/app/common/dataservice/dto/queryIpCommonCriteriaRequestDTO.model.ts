import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface QueryIpCommonCriteriaRequestDTO extends BaseRequestDTO {
    critCode?: string;
    skillLevel?: string;
    accountabilityType?: string;
    defectLocation?: string;
    referenceLocation?: string;
    critDate?: string;
    whoModified?: string;
    critStatus?: string;
    approvedBy?: string;
    completedBy?: string;
    dateApproved?: string;
    dateCompleted?: string;
    requireRevision?: boolean;
    critDesc?: string;
    classification?: string;
    prvntIfPriorCritIncmp?: string;
    approved?: string;
    completed?: string;
    machineDataDeviceId?: string;
    getInactiveRecord?: string;
}