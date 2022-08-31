import { BaseDTO } from '../dto/baseDTO.model';
import { CaTypeCategoryCdRelDTO } from '../dto/caTypeCategoryCdRelDTO.model';
export interface CaTypeCategoryCdRelListResponseDTO extends BaseDTO {
    caTypeCategoryCdRelList?: CaTypeCategoryCdRelDTO[];
}