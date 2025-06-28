import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RskTypeApprGroupRelDTO } from '../dto/rskTypeApprGroupRelDTO.model';
export interface RskTypeApprGroupRelUpdateSaveRequestDTO extends BaseRequestDTO {
    rskTypeApprGroupRelRecord?: RskTypeApprGroupRelDTO;
}