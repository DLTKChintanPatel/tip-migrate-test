import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface DmApprRequestDTO extends BaseRequestDTO {
    dmApprPk?: number;
    dmsn?: number;
    presp?: string;
    docRev?: string;
    asmntOrder?: number;
    approvedBy?: string;
    datetimeAppr?: string;
    approvalStatus?: string;
    businessUnit?: string;
    isNew?: boolean;
    groupId?: string;
    byPassPntControl?: boolean;
    reassignTo?: string;
    apprRejectReason?: string;
    apprRejectComment?: string;
}