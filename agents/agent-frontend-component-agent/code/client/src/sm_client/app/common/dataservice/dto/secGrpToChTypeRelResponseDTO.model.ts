import { BaseDTO } from '../dto/baseDTO.model';
import { SecGrpToChTypeRelDTO } from '../dto/secGrpToChTypeRelDTO.model';
export interface SecGrpToChTypeRelResponseDTO extends BaseDTO {
    securityGrpToChTypeRelList?: SecGrpToChTypeRelDTO[];
}