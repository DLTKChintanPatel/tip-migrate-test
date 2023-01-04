import { BaseDTO } from '../dto/baseDTO.model';
import { DmCatToAprovals } from '../domain/dmCatToAprovals.model';
export interface DMCatToApprovalsUpdateResponseDTO extends BaseDTO {
    dmCatToAprovals?: DmCatToAprovals;
}