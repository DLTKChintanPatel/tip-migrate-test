import { BaseDTO } from '../dto/baseDTO.model';
import { CaTypeCategoryCdRelDTO } from '../dto/caTypeCategoryCdRelDTO.model';
export interface CaTypeCategoryCdRelUpdateSaveResponseDTO extends BaseDTO {
    caTypeCategoryCdRelRecord?: CaTypeCategoryCdRelDTO;
}