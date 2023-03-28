import { BaseDTO } from '../dto/baseDTO.model';
import { SecGrpToCmTypeRelDTO } from '../dto/secGrpToCmTypeRelDTO.model';
export interface SecGrpToCmTypeRelResponseDTO extends BaseDTO {
    securityGrpToCmTypeRelList?: SecGrpToCmTypeRelDTO[];
}