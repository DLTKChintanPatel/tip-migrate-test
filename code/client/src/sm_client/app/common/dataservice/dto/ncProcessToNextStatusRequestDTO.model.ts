import { NcBaseDTO } from '../dto/ncBaseDTO.model';
export interface NcProcessToNextStatusRequestDTO extends NcBaseDTO {
    nextState?: string;
    currentState?: string;
    isCreateApprovalGroup?: boolean;
    locateCode?: string;
    enableApprovalByLocateCode?: boolean;
    groupId?: string;
    approvalStatus?: string;
    asmntOrder?: number;
    ncType?: string;
    ncWhoResp?: string;
    ncApprPk?: number;
    isInternalUser?: boolean;
    revision?: string;
    markNoNaAppr?: string;
    userAcceptedAllWarnings?: boolean;
    apprGroup?: string;
    fromInterface?: boolean;
    autoClose?: boolean;
    massProcessing?: boolean;
    whoRespChangedFromMassReassModal?: boolean;
    actionHistText?: string;
    onlyValidating?: boolean;
    alreadyCheckedPopupData?: boolean;
    apprRejectReason?: string;
    apprRejectComment?: string;
}