import { BaseDTO } from '../dto/baseDTO.model';
import { CmTypeApprGroupRelDTO } from '../dto/cmTypeApprGroupRelDTO.model';
export interface CmTypeApprGroupRelUpdateSaveResponseDTO extends BaseDTO {
    cmTypeApprGroupRelRecord?: CmTypeApprGroupRelDTO;
}