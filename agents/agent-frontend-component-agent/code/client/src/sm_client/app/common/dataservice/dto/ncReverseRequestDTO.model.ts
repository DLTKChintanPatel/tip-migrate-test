import { NcBaseDTO } from '../dto/ncBaseDTO.model';
export interface NcReverseRequestDTO extends NcBaseDTO {
    newNcStatus?: string;
    comments?: string;
    operationCode?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    clearNcWorkflow?: boolean;
    forceReassignTo?: string;
    enableApprovalByLocateCode: boolean,
    locateCode?: string,
    groupId?:         string,
    isInternalUser?:  boolean,
    isCreateApprovalGroup?:   boolean,
    ncWhoResp?:   string,
    massReversing?: boolean,
}