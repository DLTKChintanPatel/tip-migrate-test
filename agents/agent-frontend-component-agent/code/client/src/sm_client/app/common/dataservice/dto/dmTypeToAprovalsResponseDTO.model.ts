import { BaseDTO } from '../dto/baseDTO.model';
import { DmTypeToAprovals } from '../domain/dmTypeToAprovals.model';
export interface DmTypeToAprovalsResponseDTO extends BaseDTO {
    dmTypeToAprovalsList?: DmTypeToAprovals[];
}