import { BaseDTO } from '../dto/baseDTO.model';
import { SecGrpToNcTypeRelDTO } from '../dto/secGrpToNcTypeRelDTO.model';
export interface SecGrpToNcTypeRelResponseDTO extends BaseDTO {
    securityGrpToNcTypeRelList?: SecGrpToNcTypeRelDTO[];
}