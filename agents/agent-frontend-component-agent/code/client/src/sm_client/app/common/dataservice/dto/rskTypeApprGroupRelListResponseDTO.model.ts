import { BaseDTO } from '../dto/baseDTO.model';
import { RskTypeApprGroupRelDTO } from '../dto/rskTypeApprGroupRelDTO.model';
export interface RskTypeApprGroupRelListResponseDTO extends BaseDTO {
    rskTypeApprGroupRelList?: RskTypeApprGroupRelDTO[];
}