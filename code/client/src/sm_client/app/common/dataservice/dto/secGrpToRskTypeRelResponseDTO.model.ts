import { BaseDTO } from '../dto/baseDTO.model';
import { SecGrpToRskTypeRelDTO } from '../dto/secGrpToRskTypeRelDTO.model';
export interface SecGrpToRskTypeRelResponseDTO extends BaseDTO {
    securityGrpToRskTypeRelList?: SecGrpToRskTypeRelDTO[];
}