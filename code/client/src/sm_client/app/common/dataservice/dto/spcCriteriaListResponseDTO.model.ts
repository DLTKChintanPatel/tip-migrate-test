import { BaseDTO } from '../dto/baseDTO.model';
import { SpcCriteriaDTO } from '../dto/spcCriteriaDTO.model';
export interface SpcCriteriaListResponseDTO extends BaseDTO {
    spcCriteriaList?: SpcCriteriaDTO[];
}