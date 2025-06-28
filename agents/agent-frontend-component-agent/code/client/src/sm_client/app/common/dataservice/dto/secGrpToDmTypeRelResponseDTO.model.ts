import { BaseDTO } from '../dto/baseDTO.model';
import { SecGrpToDmTypeRelDTO } from '../dto/secGrpToDmTypeRelDTO.model';
export interface SecGrpToDmTypeRelResponseDTO extends BaseDTO {
    securityGrpToDmTypeRelList?: SecGrpToDmTypeRelDTO[];
}