import { BaseDTO } from '../dto/baseDTO.model';
import { SecGrpToApprDTO } from '../dto/secGrpToApprDTO.model';
export interface SecGrpToApprRelListResponseDTO extends BaseDTO {
    securityGrpToApprRelList?: SecGrpToApprDTO[];
}