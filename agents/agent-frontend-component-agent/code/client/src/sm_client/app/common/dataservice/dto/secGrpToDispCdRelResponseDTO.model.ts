import { BaseDTO } from '../dto/baseDTO.model';
import { SecGrpToDispCdRelDTO } from '../dto/secGrpToDispCdRelDTO.model';
export interface SecGrpToDispCdRelResponseDTO extends BaseDTO {
    securityGrpToDispCdRelList?: SecGrpToDispCdRelDTO[];
}