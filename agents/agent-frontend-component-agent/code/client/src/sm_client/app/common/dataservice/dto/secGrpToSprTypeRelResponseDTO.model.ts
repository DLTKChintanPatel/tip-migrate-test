import { BaseDTO } from '../dto/baseDTO.model';
import { SecGrpToSprTypeRelDTO } from '../dto/secGrpToSprTypeRelDTO.model';
export interface SecGrpToSprTypeRelResponseDTO extends BaseDTO {
    securityGrpToSprTypeRelList?: SecGrpToSprTypeRelDTO[];
}