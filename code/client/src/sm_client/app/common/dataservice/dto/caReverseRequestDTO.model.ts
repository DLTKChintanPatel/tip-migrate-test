import { CaBaseDTO } from '../dto/caBaseDTO.model';
export interface CaReverseRequestDTO extends CaBaseDTO {
    newCaStatus?: string;
    comments?: string;
    currentState?: string,
    caType?: string;
    enableApprovalByLocateCode?: boolean;
    locateCode?: string;
    isInternalUser?: boolean;
    isCreateApprovalGroup?: boolean;
    caWhoResp?: string;
    groupId?: string;
    
}