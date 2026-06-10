import { ChBaseDTO } from '../dto/chBaseDTO.model';
export interface ChProcessToNextStatusRequestDTO extends ChBaseDTO {
    nextState?: string;
    currentState?: string;
    isCreateApprovalGroup?: boolean;
    groupId?: string;
    approvalStatus?: string;
    asmntOrder?: number;
    chWhoResp?: string;
    chApprPk?: number;
    isInternalUser?: boolean;
    revision?: string;
    markNoNaAppr?: string;
    userAcceptedAllWarnings?: boolean;
    apprGroup?: string;
    apprRejectReason?: string;
    apprRejectComment?: string;
}