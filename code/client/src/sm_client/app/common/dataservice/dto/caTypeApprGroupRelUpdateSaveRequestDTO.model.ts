import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CaTypeApprGroupRelDTO } from '../dto/caTypeApprGroupRelDTO.model';
export interface CaTypeApprGroupRelUpdateSaveRequestDTO extends BaseRequestDTO {
    caTypeApprGroupRelRecord?: CaTypeApprGroupRelDTO;
    isNew?: boolean;
}