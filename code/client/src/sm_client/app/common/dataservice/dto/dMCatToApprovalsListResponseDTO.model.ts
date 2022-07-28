import { BaseDTO } from '../dto/baseDTO.model';
import { DmCatToAprovals } from '../domain/dmCatToAprovals.model';
export interface DMCatToApprovalsListResponseDTO extends BaseDTO {
    dmCatToAprovalsList?: DmCatToAprovals[];
}