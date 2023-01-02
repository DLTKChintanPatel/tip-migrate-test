import { BaseDTO } from '../dto/baseDTO.model';
import { CaTypeApprGroupRelDTO } from '../dto/caTypeApprGroupRelDTO.model';
export interface CaTypeApprGroupRelUpdateSaveResponseDTO extends BaseDTO {
    caTypeApprGroupRelRecord?: CaTypeApprGroupRelDTO;
}