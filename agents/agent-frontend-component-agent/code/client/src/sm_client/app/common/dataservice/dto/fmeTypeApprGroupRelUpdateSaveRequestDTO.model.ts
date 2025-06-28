import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { FmeTypeApprGroupRelDTO } from '../dto/fmeTypeApprGroupRelDTO.model';
export interface FmeTypeApprGroupRelUpdateSaveRequestDTO extends BaseRequestDTO {
    fmeTypeApprGroupRelRecord?: FmeTypeApprGroupRelDTO;
}