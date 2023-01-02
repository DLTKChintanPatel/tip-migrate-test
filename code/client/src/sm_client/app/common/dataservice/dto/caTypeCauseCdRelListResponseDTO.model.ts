import { BaseDTO } from '../dto/baseDTO.model';
import { CaTypeCauseCdRelDTO } from '../dto/caTypeCauseCdRelDTO.model';
export interface CaTypeCauseCdRelListResponseDTO extends BaseDTO {
    caTypeCauseCdRelList?: CaTypeCauseCdRelDTO[];
}