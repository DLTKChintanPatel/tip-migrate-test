import { BaseDTO } from '../dto/baseDTO.model';
import { CmTypeApprGroupRelDTO } from '../dto/cmTypeApprGroupRelDTO.model';
export interface CmTypeApprGroupRelListResponseDTO extends BaseDTO {
    cmTypeApprGroupRelList?: CmTypeApprGroupRelDTO[];
}