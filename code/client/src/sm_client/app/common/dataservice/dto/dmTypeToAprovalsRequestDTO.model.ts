import { DmTypeToAprovals } from '../domain/dmTypeToAprovals.model';
export interface DmTypeToAprovalsRequestDTO {
    dmTypeCode?: string;
    businessUnit?: string;
    dmTypeToAprovalsList?: DmTypeToAprovals[];
}