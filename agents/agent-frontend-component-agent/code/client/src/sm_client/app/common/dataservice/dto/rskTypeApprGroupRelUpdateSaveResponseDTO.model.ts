import { BaseDTO } from '../dto/baseDTO.model';
import { RskTypeApprGroupRelDTO } from '../dto/rskTypeApprGroupRelDTO.model';
export interface RskTypeApprGroupRelUpdateSaveResponseDTO extends BaseDTO {
    rskTypeApprGroupRelRecord?: RskTypeApprGroupRelDTO;
}