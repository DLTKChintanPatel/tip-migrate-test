import { BaseDTO } from '../dto/baseDTO.model';
import { CaTypeCauseCdRelDTO } from '../dto/caTypeCauseCdRelDTO.model';
export interface CaTypeCauseCdRelUpdateSaveResponseDTO extends BaseDTO {
    caTypeCauseCdRelRecord?: CaTypeCauseCdRelDTO;
}