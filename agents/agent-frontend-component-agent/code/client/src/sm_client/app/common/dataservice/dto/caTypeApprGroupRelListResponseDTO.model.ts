import { BaseDTO } from '../dto/baseDTO.model';
import { CaTypeApprGroupRelDTO } from '../dto/caTypeApprGroupRelDTO.model';
export interface CaTypeApprGroupRelListResponseDTO extends BaseDTO {
    caTypeApprGroupRelList?: CaTypeApprGroupRelDTO[];
}