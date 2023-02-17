import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CmTypeApprGroupRelDTO } from '../dto/cmTypeApprGroupRelDTO.model';
export interface CmTypeApprGroupRelUpdateSaveRequestDTO extends BaseRequestDTO {
    cmTypeApprGroupRelRecord?: CmTypeApprGroupRelDTO;
}