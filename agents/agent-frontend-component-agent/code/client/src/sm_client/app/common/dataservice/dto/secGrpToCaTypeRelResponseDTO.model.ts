import { BaseDTO } from '../dto/baseDTO.model';
import { SecGrpToCaTypeRelDTO } from '../dto/secGrpToCaTypeRelDTO.model';
export interface SecGrpToCaTypeRelResponseDTO extends BaseDTO {
    securityGrpToCaTypeRelList?: SecGrpToCaTypeRelDTO[];
}