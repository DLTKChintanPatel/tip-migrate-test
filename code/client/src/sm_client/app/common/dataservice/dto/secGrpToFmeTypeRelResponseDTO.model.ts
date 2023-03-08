import { BaseDTO } from '../dto/baseDTO.model';
import { SecGrpToFmeTypeRelDTO } from '../dto/secGrpToFmeTypeRelDTO.model';
export interface SecGrpToFmeTypeRelResponseDTO extends BaseDTO {
    securityGrpToFmeTypeRelList?: SecGrpToFmeTypeRelDTO[];
}