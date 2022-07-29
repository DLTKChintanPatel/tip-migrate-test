import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { DmCatToAprovals } from '../domain/dmCatToAprovals.model';
export interface DMCatToApprovalsUpdateRequestDTO extends BaseRequestDTO {
    dmCatToAprovals?: DmCatToAprovals;
    isNew?: boolean;
}