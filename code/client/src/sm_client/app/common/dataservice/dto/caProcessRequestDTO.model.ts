import { CaBaseDTO } from '../dto/caBaseDTO.model';
export interface CaProcessRequestDTO extends CaBaseDTO {
    nextState?: string;
    currentState?: string;
    caType?: string;
    locateCode?: string;
    enableApprovalByLocateCode?: boolean;
    isCreateApprovalGroup?: boolean;
    groupId?: string;
    caWhoResp?: string;
    approvalStatus?: string;
    caApprPk?: number;
    isInternalUser?: boolean;
    asmntOrder?: number;
    revision?: string;
    isInsert?: boolean;
    reassignTo?: string;
    apprRejectReason?: string;
    apprRejectComment?: string;
}