import { BaseDTO } from '../dto/baseDTO.model';
import { FmeTypeApprGroupRelDTO } from '../dto/fmeTypeApprGroupRelDTO.model';
export interface FmeTypeApprGroupRelListResponseDTO extends BaseDTO {
    fmeTypeApprGroupRelList?: FmeTypeApprGroupRelDTO[];
}