import { BaseDTO } from '../dto/baseDTO.model';
import { SecGrpToApqTypeRelDTO } from '../dto/secGrpToApqTypeRelDTO.model';
export interface SecGrpToApqTypeRelResponseDTO extends BaseDTO {
    securityGrpToApqTypeRelList?: SecGrpToApqTypeRelDTO[];
}