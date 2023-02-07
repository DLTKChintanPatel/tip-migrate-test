import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface IpSpecificCriteriaRequestDTO extends BaseRequestDTO {
    critCode?: string;
    operationCode?: string;
    skillLevel?: string;
    accountability?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    partNumber?: string;
    partRevision?: string;
    defectLocation?: string;
    refrenceLocation?: string;
    customer?: string;
    revisedBy?: string;
    revisionRequired?: string;
    critStatus?: string;
    approvedBy?: string;
    completedBy?: string;
    dateRevised?: string;
    dateApproved?: string;
    dateCompleted?: string;
    processCode?: string;
    activeDeactive?: string;
    prvntIfPriorCritIncmp?: string;
    approved?: string;
    completed?: string;
    machineDataDeviceId?: string;
}