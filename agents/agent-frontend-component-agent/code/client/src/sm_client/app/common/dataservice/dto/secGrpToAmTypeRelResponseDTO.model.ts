import { BaseDTO } from '../dto/baseDTO.model';
import { SecGrpToAmTypeRelDTO } from '../dto/secGrpToAmTypeRelDTO.model';
export interface SecGrpToAmTypeRelResponseDTO extends BaseDTO {
    securityGrpToAmTypeRelList?: SecGrpToAmTypeRelDTO[];
}