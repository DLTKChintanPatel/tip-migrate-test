import { BaseDTO } from '../dto/baseDTO.model';
import { FmeTypeApprGroupRelDTO } from '../dto/fmeTypeApprGroupRelDTO.model';
export interface FmeTypeApprGroupRelUpdateSaveResponseDTO extends BaseDTO {
    fmeTypeApprGroupRelRecord?: FmeTypeApprGroupRelDTO;
}